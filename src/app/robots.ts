import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/env";

/**
 * SEO-tool crawlers that read every page but send no visitors. Each page they
 * render costs database downloads, so they are asked to stay away. Search engines
 * (Google, Bing, DuckDuckGo…), link previews and AI assistants are still welcome.
 * Bots that ignore this are handled by the Vercel Firewall.
 */
const UNWANTED_CRAWLERS = [
  "AhrefsBot",
  "SemrushBot",
  "SERankingBacklinksBot",
  "serpstatbot",
  "MJ12bot",
  "DotBot",
  "BLEXBot",
  "DataForSeoBot",
  "KeenableBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: UNWANTED_CRAWLERS, disallow: "/" },
      { userAgent: "*", allow: "/", disallow: "/api/" },
    ],
    sitemap: new URL("/sitemap.xml", siteUrl()).toString(),
  };
}
