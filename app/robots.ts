import type { MetadataRoute } from "next";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hangyeom-website.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // /admin is not listed: listing it advertises the login page. Admin pages
      // carry a noindex robots meta instead, which crawlers can only see if allowed in.
      disallow: ["/api"],
    },
    sitemap: `${BASE}/sitemap.xml`,
  };
}
