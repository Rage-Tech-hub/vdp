import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // The lead desk is private; keep crawlers out of it.
        disallow: ["/admin"],
      },
    ],
    sitemap: "https://vdp.ng/sitemap.xml",
    host: "https://vdp.ng",
  };
}
