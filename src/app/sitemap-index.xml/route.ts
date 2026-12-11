import { NextResponse } from "next/server";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const SUB_SITEMAPS = [
  "core",
  "transactional-1",
  "transactional-2",
  "informational-1",
  "informational-2",
  "informational-3",
];

export function GET() {
  const now = new Date().toISOString();
  const entries = SUB_SITEMAPS.map(
    (id) =>
      `  <sitemap>\n    <loc>${SITE_URL}/sitemaps/${id}.xml</loc>\n    <lastmod>${now}</lastmod>\n  </sitemap>`
  ).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</sitemapindex>\n`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
