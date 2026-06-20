# SETUP-WORDPRESS.md — Headless WordPress (CMS) for Grow My Solar Company

WordPress is used **headless** (content only). The site is rendered by Next.js and
fetches content over the **WP REST API** (`/wp-json/...`). The frontend maps REST
responses to its component shapes, so once the content below exists the site lights
up automatically. Until then it runs on built-in **seed data**.

> The custom post types, custom fields, the **GMSC** editing UI, the REST endpoints,
> and CORS all ship in the **`gmsc-headless` mu-plugin**
> (`wp-content/mu-plugins/gmsc-headless.php`). There is **nothing to install from
> the plugin directory** — no ACF, no WPGraphQL. (The mu-plugin also exposes the same
> data over GraphQL in parallel, but the frontend no longer uses it.)

---

## 0. Hosting prerequisites

- WordPress on your host (cPanel or Studio locally), e.g. `https://cms.growmysolarcompany.com`
  or `http://localhost:8881`.
- PHP 8.0+, HTTPS in production (Vercel must reach it over HTTPS).
- Permalinks set to **Post name** (Settings → Permalinks) so `?slug=` lookups resolve.
- The `gmsc-headless` mu-plugin present in `wp-content/mu-plugins/` (it auto-activates).

---

## 1. Where content is edited — the **GMSC** hub

Everything editable lives under the **GMSC** top-level admin menu:

```
GMSC
├── Dashboard          overview + links to every area
├── Home Page          page content (homeFields meta on the Home page)
├── About Page         page content (aboutFields)
├── Services Page      page content (servicesFields)
├── Services (manage)  the `service` CPT — the 8 service cards
├── FAQs (manage)      the `faq` CPT
├── Blog Posts         native Posts
├── Blog Categories    native Categories
└── Site Settings      global header/footer/contact (option-backed)
```

Blog uses **native Posts + Categories**. Create these categories (names exact):
`Lead Generation`, `SEO`, `Paid Ads`, `Conversion`, `Industry`.

Services & FAQs are ordered by **menu_order** (the "Order" field) — the frontend
requests `?orderby=menu_order&order=asc`.

---

## 2. Field reference

These field **names** are the keys the REST API exposes (identical to what the GMSC
editors save). You don't create them — the mu-plugin defines them — but here's what
each area contains.

### Service (`service` CPT → REST field `serviceFields`)
Post **title** = the short name (e.g. "SEO"); post **slug** = the `/services#slug`
anchor (`solar-seo`, `paid-ads`, `website-design`, `landing-pages`, `lead-nurture`,
`content-marketing`, `social-media`, `reputation`).

`icon` (one of `search,target,layout,file,mail,edit,share,star`), `shortDescription`,
`headline`, `body` (paragraphs split by a blank line), `included[]` (`item`),
`bestFor`, `ctaLabel`, `ctaHref`, `order`.

### FAQ (`faq` CPT → `faqFields`)
Post **title** = the question. Fields: `answer`, `scope` (`home` | `services` | `all`).

### Posts & Authors
- Post → `postFields.readingTime` (optional; auto-estimated if blank). Plus native
  **featured image** (alt text), **excerpt**, **date**, **category**.
- Author (User) → `authorFields.role`. Plus native name, bio, avatar.

### Site Settings (option → REST route `/gmsc/v1/site-settings`)
`brandName, tagline, regions, logoLight, logoDark, logoMark, headerCtaLabel,
headerCtaHref, primaryNav[]{label,href}, footerColumns[]{title,links[]{label,href}},
contactEmail, contactPhone, contactLocation, contactHours,
socialLinks[]{platform,href}, copyright, legalLinks[]{label,href}`.

### Page content (Pages `home` / `about` / `services` → `homeFields` / `aboutFields` / `servicesFields`)
Edited under GMSC › Home/About/Services Page. The Home page must be the **static
front page** (Settings → Reading). Field keys:

- **homeFields:** `metaTitle, metaDescription, heroEyebrow, heroTitle, heroBody,
  heroPrimaryCtaLabel, heroPrimaryCtaHref, heroSecondaryCtaLabel, heroSecondaryCtaHref,
  heroTrustLine, trustBar[]{item}, servicesEyebrow, servicesTitle, servicesIntro,
  servicesCtaLabel, servicesCtaHref, whyEyebrow, whyTitle, whyIntro, whyCtaLabel,
  whyCtaHref, whyBlocks[]{icon,title,body}, resultsEyebrow, resultsTitle, resultsIntro,
  resultsAudiences[]{title,body}, resultsCtaLabel, resultsCtaHref, blogEyebrow,
  blogTitle, blogIntro, blogCtaLabel, blogCtaHref, featuredPostSlugs[]{slug},
  finalCtaTitle, finalCtaBody, finalCtaLabel, finalCtaHref, faqEyebrow, faqTitle,
  faqIntro, faqCtaLabel, faqCtaHref`
- **aboutFields:** `metaTitle, metaDescription, heroEyebrow, heroTitle, heroBody,
  storyEyebrow, storyTitle, storyLead, storyProblems[]{item}, storyBody,
  storyPrinciples[]{item}, storyClosing, believeEyebrow, believeTitle,
  believeValues[]{title,body}, whoEyebrow, whoTitle, whoIntro, whoItems[]{item},
  whoFootnote, approachEyebrow, approachTitle, approachBody, numbersEyebrow,
  numbersTitle, numbersStats[]{prefix,value,suffix,label}, ctaTitle, ctaBody, ctaLabel,
  ctaHref`
- **servicesFields:** `metaTitle, metaDescription, heroEyebrow, heroTitle, heroBody,
  heroCtaLabel, heroCtaHref, introEyebrow, introTitle, introBody, processEyebrow,
  processTitle, processSteps[]{step,title,body}, whyEyebrow, whyTitle,
  whyBlocks[]{icon,title,body}, finalCtaTitle, finalCtaBody, finalCtaLabel, finalCtaHref,
  finalCtaSupporting`

> Every field is optional to the frontend: any blank field falls back to the seed
> default, so the site never renders an empty section. The service cards / FAQ items
> on these pages come from the CPTs, not the page fields (which are just the
> surrounding headings/microcopy).

---

## 3. REST endpoints the frontend uses

Base = `https://YOUR-WP-DOMAIN/wp-json`

| Content | Endpoint |
|---|---|
| Site settings (header/footer/contact) | `GET /gmsc/v1/site-settings` |
| Services (ordered) | `GET /wp/v2/services?orderby=menu_order&order=asc&per_page=100` |
| FAQs (ordered) | `GET /wp/v2/faqs?orderby=menu_order&order=asc&per_page=100` |
| Home / About / Services page content | `GET /wp/v2/pages?slug=home` (→ `homeFields`), `?slug=about`, `?slug=services` |
| Posts (list + cards) | `GET /wp/v2/posts?_embed&per_page=100` |
| Single post | `GET /wp/v2/posts?slug=<slug>&_embed` |
| Categories | `GET /wp/v2/categories?hide_empty=false&per_page=100` |

`_embed` pulls the featured image, author (incl. `authorFields.role`), and category
terms in one request. The custom field groups (`serviceFields`, `homeFields`, …)
appear as top-level keys on their objects.

---

## 4. CORS

The mu-plugin sets CORS headers for the configured origins
(`growmysolarcompany.com`, `*.vercel.app`, `localhost:3000`). Note the frontend
fetches REST **server-side** (build / ISR), which doesn't require CORS at all — CORS
only matters if you later query REST from the browser.

---

## 5. Quick verification (curl)

```bash
BASE=https://YOUR-WP-DOMAIN/wp-json
curl -s "$BASE/gmsc/v1/site-settings" | head -c 400
curl -s "$BASE/wp/v2/services?orderby=menu_order&order=asc&per_page=2"
curl -s "$BASE/wp/v2/faqs?per_page=2"
curl -s "$BASE/wp/v2/pages?slug=home"      # look for the homeFields key
curl -s "$BASE/wp/v2/posts?per_page=2&_embed"
```

If those return data, point the frontend at the base URL — see **DEPLOY.md**.
