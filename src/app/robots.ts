import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Back office and private shopping steps stay out of search
        disallow: [
          "/admin",
          "/checkout",
          "/wholesale/checkout",
          "/order-complete",
          "/track-order/",
        ],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
