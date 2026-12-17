import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Audit-backed Report-Only CSP applied centrally via `/:path*`.
// Switch the header key to "Content-Security-Policy" once browser reports confirm zero regressions.
const contentSecurityPolicy = [
  "default-src 'self'",
  [
    "script-src",
    "'self'",
    "'unsafe-inline'",
    ...(isDev ? ["'unsafe-eval'"] : []),
    "https://www.googletagmanager.com",
    "https://www.google-analytics.com",
    "https://analytics-api.ritzmediaworld.com",
  ].join(" "),
  "style-src 'self' 'unsafe-inline'",
  [
    "img-src",
    "'self'",
    "blob:",
    "data:",
    "https://ritzmediaworld.com",
    "https://www.ritzmediaworld.com",
    "https://rmw.ritzmediaworld.in",
    "https://images.unsplash.com",
    "https://otherassets.blob.core.windows.net",
    "https://contenaissance.blob.core.windows.net",
    "https://www.googletagmanager.com",
    "https://www.google-analytics.com",
    "https://*.google-analytics.com",
  ].join(" "),
  "font-src 'self' data:",
  [
    "media-src",
    "'self'",
    "blob:",
    "https://otherassets.blob.core.windows.net",
    "https://contenaissance.blob.core.windows.net",
  ].join(" "),
  [
    "connect-src",
    "'self'",
    "https://analytics-api.ritzmediaworld.com",
    "https://www.googletagmanager.com",
    "https://www.google-analytics.com",
    "https://*.google-analytics.com",
    "https://analytics.google.com",
    "https://*.analytics.google.com",
  ].join(" "),
  [
    "frame-src",
    "'self'",
    "https://www.youtube-nocookie.com",
    "https://www.youtube.com",
    "https://www.google.com",
    "https://maps.google.com",
  ].join(" "),
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const nextConfig: NextConfig = {
  // Render title/robots/canonical in <head> for every user agent, not just known bots,
  // so SEO crawlers (Screaming Frog, Sitebulb, etc.) don't flag them as outside <head>.
  htmlLimitedBots: /.*/,
  // experimental.inlineCss is deliberately off. With ~330KB of CSS it put a giant <style>
  // block at the top of <head>, burying <title>, meta description and JSON-LD 330KB deep
  // in the page source, and the CSS was also duplicated in the RSC payload (~1.2MB HTML per
  // page). External stylesheets are cached once and shared across every page instead.
  images: {
    qualities: [75, 95],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      // Blog banners and inline images uploaded through the admin panel.
      { protocol: "https", hostname: "www.ritzmediaworld.com", pathname: "/**" },
      { protocol: "https", hostname: "ritzmediaworld.com", pathname: "/**" },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/about", destination: "/about.html", permanent: true },
      { source: "/contact", destination: "/contact.html", permanent: true },
      { source: "/work", destination: "/portfolio", permanent: true },
      { source: "/tags", destination: "/", permanent: true },
      { source: "/services/seo", destination: "/services/digital-marketing", permanent: true },
      { source: "/component/influencer-marketing", destination: "/portfolio/influencer-marketing-videos", permanent: true },
      ...[
        ["", ""],
        ["/brand-identity", "/brand-identity"],
        ["/logo", "/brand-identity"],
        ["/creatives-and-ai-videos", "/creative"],
        ["/websites-and-landing-pages", "/web-design"],
      ].map(([from, to]) => ({
        source: `/work/portfolio${from}`,
        destination: `/portfolio${to}`,
        permanent: true,
      })),
      {
        source: "/services/:service(contents-marketing|content-marketing)/content-marketing",
        destination: "/services/content-marketing/customized-content-strategy",
        permanent: true,
      },
      { source: "/services/contents-marketing/:sub*", destination: "/services/content-marketing/:sub*", permanent: true },
      ...[
        ["web-development", "web-designing-and-development"],
        ["influencer-marketing", "influencer-marketing-agency-in-india"],
        ["3d-rendering-services", "3d-rendering"],
      ].map(([from, to]) => ({
        source: `/services/${from}/:sub*`,
        destination: `/services/${to}/:sub*`,
        permanent: true,
      })),
    ];
  },
  async rewrites() {
    return [
      { source: "/about.html", destination: "/about" },
      // Ruby chatbot logs chats and enquiries through the old site's backend,
      // so they keep landing in the same admin panel.
      { source: "/api/chatting", destination: "https://rmw.ritzmediaworld.in/api/chatting" },
      {
        source: "/api/system-settings/contact-enquiry",
        destination: "https://rmw.ritzmediaworld.in/api/system-settings/contact-enquiry",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Content-Security-Policy-Report-Only",
            value: contentSecurityPolicy,
          },
        ],
      },
    ];
  }
};

export default nextConfig;
