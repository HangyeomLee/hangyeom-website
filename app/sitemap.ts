import type { MetadataRoute } from "next";
import { getAllPostsSafe } from "@/lib/blog";
import { caseStudies, siteUrl } from "@/lib/content";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/blog", "/blog/books", "/resume"].map((p) => ({ url: `${siteUrl}${p}` }));
  const cases = caseStudies.map((c) => ({ url: `${siteUrl}/projects/${c.slug}` }));
  const posts = (await getAllPostsSafe()).map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, lastModified: p.updatedAt }));
  return [...pages, ...cases, ...posts];
}
