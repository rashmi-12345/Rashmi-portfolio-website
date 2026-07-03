import type { MetadataRoute } from "next";
import { posts, services, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const staticPages = ["", "/about", "/services", "/blog", "/contact"].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date()
  }));
  const servicePages = services.map((service) => ({ url: `${base}/services/${service.slug}`, lastModified: new Date() }));
  const blogPages = posts.map((post) => ({ url: `${base}/blog/${post.slug}`, lastModified: new Date(post.date) }));
  return [...staticPages, ...servicePages, ...blogPages];
}
