import type { MetadataRoute } from "next";

// Served at /manifest.webmanifest; Next auto-injects <link rel="manifest"> into <head>.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Grow My Solar Company",
    short_name: "GMSC",
    description:
      "Solar-only marketing agency — exclusive, high-intent solar leads for installers, EPCs, and distributors.",
    start_url: "/",
    display: "standalone",
    theme_color: "#1B4D89",
    background_color: "#ffffff",
    // "any maskable" is a valid space-separated purpose per the manifest spec;
    // Next's type only types a single token, so cast to keep the combined value.
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any maskable" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" },
    ] as unknown as MetadataRoute.Manifest["icons"],
  };
}
