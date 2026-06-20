# DEPLOY.md — Vercel + WordPress (headless, WP REST API)

How the Next.js frontend deploys on Vercel and talks to the WordPress CMS over the
**WP REST API** (`/wp-json`). Pairs with **SETUP-WORDPRESS.md** (the CMS side).

---

## 1. Environment variables (Vercel → Project → Settings → Environment Variables)

| Variable | Example | Notes |
|---|---|---|
| `NEXT_PUBLIC_WORDPRESS_API_URL` | `https://cms.growmysolarcompany.com/wp-json` | The WP REST **base** (`/wp-json`). **If unset, the site builds on seed data** — handy for the first deploy. |
| `WP_PREVIEW_SECRET` | `a-long-random-string` | Gates `/api/preview` and `/api/revalidate`. Must match the value in the WP snippets below. |
| `WP_AUTH_TOKEN` | *(optional)* | WordPress **Application Password** (Basic auth) for draft preview — `base64("user:app password")`. |
| `NEXT_PUBLIC_IMAGE_HOSTNAMES` | *(optional)* | Extra image hosts (CDN / media domain), comma-separated. |

Set them for **Production**, **Preview**, and **Development** as appropriate, then
redeploy. Locally, copy `.env.example` → `.env.local`.

> The REST base must be **publicly reachable over HTTPS**. Vercel's build/ISR servers
> fetch it server-to-server; if it's behind Basic Auth / IP allow-listing / a firewall,
> the build can't read content and falls back to seed data. Keep `/wp-json` public
> (it's read-only) or whitelist Vercel.

---

## 2. Image domains

`next.config.mjs` derives the WP media host (protocol + hostname + **port**) from
`NEXT_PUBLIC_WORDPRESS_API_URL` and allows `next/image` to load `'/wp-content/uploads/**'`
from it — so it works for both `https://cms.example.com/wp-json` (prod) and
`http://localhost:8881/wp-json` (local Studio) without hardcoding. `images.unsplash.com`
(seed imagery) and any `NEXT_PUBLIC_IMAGE_HOSTNAMES` (CDN, `/wp-content/uploads/**`) are
also allowed. WP featured images flow through `next/image` with alt text from `_embed`.

---

## 3. How ISR / revalidation behaves

Each page sets `export const revalidate = 60` (per-page tunable). Behavior:

- Pages are pre-rendered at build and served as static HTML.
- After the window (60s), the **next** request triggers a background re-fetch from the
  REST API; the updated page is served from then on (stale-while-revalidate).
- Collection loaders use their own windows (services/posts 120s; site settings & slugs
  300s) — tune in `lib/data.ts`.
- `generateStaticParams` pre-builds every blog post (`/blog/[slug]`) and uses the
  service slugs; new posts/services appear after a revalidate, a redeploy, or instantly
  via on-demand revalidation (below).

If the REST API is unreachable at fetch time, the loader logs the error server-side and
**falls back to seed data** — the build/render never crashes on missing content.

---

## 4. On-demand revalidation (instant updates on WP save)

The route `app/api/revalidate/route.ts` is included and secret-gated:

```
POST https://growmysolarcompany.com/api/revalidate?secret=WP_PREVIEW_SECRET
Body (optional): { "paths": ["/", "/blog/the-updated-post"], "tag": "posts" }
```

`path`/`paths`/`tag` may be sent in the body or as query params; with none, the common
marketing routes are revalidated. **Hand this snippet to the backend** to add to the
`gmsc-headless` mu-plugin (or `functions.php`) — it pings the route whenever GMSC
content is saved:

```php
add_action( 'save_post', function ( $post_id, $post ) {
    if ( wp_is_post_revision( $post_id ) || wp_is_post_autosave( $post_id ) ) return;
    if ( ! in_array( $post->post_type, [ 'post', 'service', 'faq', 'page' ], true ) ) return;
    if ( $post->post_status !== 'publish' ) return;

    $paths = [ '/', '/about', '/services', '/blog' ];
    if ( $post->post_type === 'post' )    $paths[] = '/blog/' . $post->post_name;
    if ( $post->post_type === 'service' ) $paths[] = '/services'; // anchors live on /services

    wp_remote_post(
        'https://growmysolarcompany.com/api/revalidate?secret=' . rawurlencode( GMSC_REVALIDATE_SECRET ),
        [
            'method'   => 'POST',
            'timeout'  => 5,
            'blocking' => false,
            'headers'  => [ 'Content-Type' => 'application/json' ],
            'body'     => wp_json_encode( [ 'paths' => $paths ] ),
        ]
    );
}, 10, 2 );
```

Define `GMSC_REVALIDATE_SECRET` (e.g. in `wp-config.php`) to the **same value** as the
Vercel `WP_PREVIEW_SECRET` — don't invent a new secret. Site Settings (the option) and
the page editors save via `save_post`/option updates too; trigger `/api/revalidate` with
`{"paths":["/"]}` from the GMSC Site Settings save if you want global changes instant.

---

## 5. Draft preview (Application Passwords)

Flow: WordPress "Preview" link → `/api/preview` (validates the secret, enables Next
`draftMode`, redirects) → the page re-fetches the draft via REST with
`?status=draft&context=edit` and `cache: no-store`. Exit via `/api/exit-preview`.

Preview link format:

```
https://growmysolarcompany.com/api/preview?secret=WP_PREVIEW_SECRET&uri=/blog/my-draft-post
```

Point WordPress's preview button at it (mu-plugin):

```php
add_filter( 'preview_post_link', function ( $link, $post ) {
    $secret = GMSC_REVALIDATE_SECRET; // same as Vercel WP_PREVIEW_SECRET
    $front  = 'https://growmysolarcompany.com';
    $uri    = $post->post_type === 'post' ? '/blog/' . $post->post_name : '/' . $post->post_name;
    return "{$front}/api/preview?secret={$secret}&uri=" . rawurlencode( $uri );
}, 10, 2 );
```

> Fetching **draft/edit-context** content over REST requires authentication. Use a
> WordPress **Application Password** (Users → Profile → Application Passwords), then set
> `WP_AUTH_TOKEN` on Vercel to `base64("wp_username:application password")` — the
> frontend sends it as `Authorization: Basic …` only in preview mode. Without it,
> preview still works but shows the last *published* version. Reading `draftMode()` makes
> a request dynamic, so preview renders on-demand (expected) while normal traffic stays
> static/ISR.

---

## 6. First-deploy checklist

1. Deploy to Vercel **without** `NEXT_PUBLIC_WORDPRESS_API_URL` → site runs on seed data.
2. Stand up WordPress per **SETUP-WORDPRESS.md**; verify the REST sample curls.
3. Add `NEXT_PUBLIC_WORDPRESS_API_URL` (the `/wp-json` base) + `WP_PREVIEW_SECRET` on Vercel; redeploy.
4. Add the WP `save_post` revalidation hook and the `preview_post_link` filter; define `GMSC_REVALIDATE_SECRET`.
5. (Optional) create an Application Password and set `WP_AUTH_TOKEN` for draft preview.
6. Publish content in GMSC; confirm pages update within the revalidate window (or instantly via the save hook).

---

## 7. Local development

```bash
cp .env.example .env.local
# Leave NEXT_PUBLIC_WORDPRESS_API_URL blank for seed data, or set it to the REST base:
#   NEXT_PUBLIC_WORDPRESS_API_URL=http://localhost:8881/wp-json
npm install
npm run dev
```

The contact form posts to `/api/contact` (validates + logs; wire to email/CRM where the
`TODO` is marked). It is intentionally **not** part of the WP REST integration.
