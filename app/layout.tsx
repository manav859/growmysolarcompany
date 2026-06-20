import type { Metadata, Viewport } from "next";
import { fontBody, fontDisplay } from "./fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { PageTransition } from "@/components/PageTransition";
import { getGlobalOptions } from "@/lib/data";
import { homeMeta } from "@/content/home";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://growmysolarcompany.com"),
  title: {
    default: homeMeta.title,
    template: "%s | Grow My Solar Company",
  },
  description: homeMeta.description,
  openGraph: {
    title: homeMeta.title,
    description: homeMeta.description,
    type: "website",
  },
  // Favicons / app icons (assets live in /public). app/manifest.ts auto-links the manifest.
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#1B4D89",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const options = await getGlobalOptions();
  return (
    <html lang="en" className={`${fontDisplay.variable} ${fontBody.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-card focus:bg-primary-navy focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <Header options={options} />
        <main id="main" className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer options={options} />
      </body>
    </html>
  );
}
