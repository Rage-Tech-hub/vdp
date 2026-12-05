import type { MetadataRoute } from "next";
import { OFFERS } from "@/data/vdp";
import { ARTICLES } from "@/data/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://vdp.ng";
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "weekly"),
    page("/offers", 0.9, "weekly"),
    page("/about", 0.6, "monthly"),
    page("/news", 0.7, "weekly"),
    page("/contact", 0.6, "monthly"),
    page("/privacy", 0.2, "yearly"),
    ...OFFERS.map((o) => page(`/offers/${o.id}`, 0.8, "weekly")),
    ...ARTICLES.map((a) => page(`/news/${a.slug}`, 0.5, "monthly")),
  ];
}
