/** @type {import('next').NextConfig} */

// Derive the WordPress media host (protocol/hostname/port) from the REST base URL
// (NEXT_PUBLIC_WORDPRESS_API_URL, e.g. http://localhost:8881/wp-json or
// https://cms.example.com/wp-json) so next/image can load WP-hosted uploads in
// any environment without hardcoding localhost.
const wpApi = process.env.NEXT_PUBLIC_WORDPRESS_API_URL;
let wp;
try {
  if (wpApi) {
    const u = new URL(wpApi);
    wp = {
      protocol: u.protocol === "http:" ? "http" : "https",
      hostname: u.hostname,
      port: u.port, // "" for default ports
    };
  }
} catch {
  wp = undefined;
}

const remotePatterns = [
  // seed/placeholder imagery
  { protocol: "https", hostname: "images.unsplash.com" },
];

if (wp) {
  // WP featured images + media live under /wp-content/uploads
  remotePatterns.push({
    protocol: wp.protocol,
    hostname: wp.hostname,
    ...(wp.port ? { port: wp.port } : {}),
    pathname: "/wp-content/uploads/**",
  });
}

// Optional extra hosts (CDN / separate media domain) as a comma-separated env.
const extraHosts = (process.env.NEXT_PUBLIC_IMAGE_HOSTNAMES ?? "")
  .split(",")
  .map((h) => h.trim())
  .filter(Boolean);
for (const hostname of extraHosts) {
  remotePatterns.push({ protocol: "https", hostname, pathname: "/wp-content/uploads/**" });
}

const nextConfig = {
  reactStrictMode: true,
  images: { remotePatterns },
};

export default nextConfig;
