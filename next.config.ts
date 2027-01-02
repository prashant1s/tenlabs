import type { NextConfig } from "next";

const development = process.env.NODE_ENV === "development";
const analytics = Boolean(process.env.NEXT_PUBLIC_GA_ID);
const googleTag = analytics ? " https://www.googletagmanager.com" : "";
const googleAnalytics = analytics
  ? " https://*.google-analytics.com https://*.analytics.google.com"
  : "";

// Static App Router pages contain inline bootstrap scripts and image styles.
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'none'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "frame-src 'none'",
  "form-action 'self'",
  "script-src-attr 'none'",
  `script-src 'self' 'unsafe-inline'${development ? " 'unsafe-eval'" : ""}${googleTag}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${googleTag}${googleAnalytics}`,
  `connect-src 'self'${development ? " ws: wss:" : ""}${googleTag}${googleAnalytics}`,
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: contentSecurityPolicy },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), usb=()" },
        { key: "Strict-Transport-Security", value: "max-age=31536000" },
      ],
    }];
  },
  // Pins the workspace root to this directory. Without it, Next/Turbopack
  // walks up and finds the package-lock.json at C:\Users\prash (an unrelated
  // ancestor repo) and infers that as the root instead.
  turbopack: {
    root: __dirname,
  },
  images: {
    localPatterns: [
      { pathname: "/study-desk.webp", search: "" },
      { pathname: "/campus-desk.webp", search: "" },
      { pathname: "/professor-notes/*.png", search: "" },
      { pathname: "/companies/*.png", search: "" },
      { pathname: "/companies/capgemini-2027/*.webp", search: "" },
    ],
  },
};

export default nextConfig;
