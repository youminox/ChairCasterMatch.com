import { NextResponse } from "next/server";
import { getAllArticleIndex, getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const SITEMAP_IDS = [
  "core.xml",
  "transactional-1.xml",
  "transactional-2.xml",
  "informational-1.xml",
  "informational-2.xml",
  "informational-3.xml",
];

export function generateStaticParams() {
  return SITEMAP_IDS.map((id) => ({ id }));
}

function buildUrlSet(urls: { loc: string; lastmod: string; priority: string }[]): string {
  const body = urls
    .map(
      (u) =>
        `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const today = new Date().toISOString().slice(0, 10);
  const all = getAllArticleIndex();
  const trans = all.filter((a) => a.type === "transactional");
  const info = all.filter((a) => a.type === "informational");

  let urls: { loc: string; lastmod: string; priority: string }[] = [];

  if (id === "core.xml") {
    const corePaths = [
      "/",
      "/guides/",
      "/about/",
      "/carlos-eden-lingan-borja/",
      "/contact/",
      "/affiliate-disclosure/",
      "/privacy-policy/",
      "/terms-of-service/",
    ];
    for (const p of corePaths) {
      urls.push({ loc: `${SITE_URL}${p}`, lastmod: today, priority: p === "/" ? "1.0" : "0.7" });
    }
    for (const c of CLUSTERS) {
      urls.push({ loc: `${SITE_URL}/category/${c.id}/`, lastmod: today, priority: "0.85" });
      const count = getArticlesByCluster(c.id).length;
      const pages = Math.max(1, Math.ceil(count / ITEMS_PER_HUB_PAGE));
      for (let p = 2; p <= pages; p++) {
        urls.push({
          loc: `${SITE_URL}/category/${c.id}/page/${p}/`,
          lastmod: today,
          priority: "0.65",
        });
      }
    }
  } else if (id === "transactional-1.xml") {
    urls = trans.slice(0, 500).map((a) => ({
      loc: `${SITE_URL}/${a.slug}/`,
      lastmod: a.updatedAt || today,
      priority: a.requiresImage ? "0.9" : "0.8",
    }));
  } else if (id === "transactional-2.xml") {
    urls = trans.slice(500).map((a) => ({
      loc: `${SITE_URL}/${a.slug}/`,
      lastmod: a.updatedAt || today,
      priority: "0.8",
    }));
  } else if (id === "informational-1.xml") {
    urls = info.slice(0, 500).map((a) => ({
      loc: `${SITE_URL}/${a.slug}/`,
      lastmod: a.updatedAt || today,
      priority: "0.75",
    }));
  } else if (id === "informational-2.xml") {
    urls = info.slice(500, 1000).map((a) => ({
      loc: `${SITE_URL}/${a.slug}/`,
      lastmod: a.updatedAt || today,
      priority: "0.75",
    }));
  } else if (id === "informational-3.xml") {
    urls = info.slice(1000).map((a) => ({
      loc: `${SITE_URL}/${a.slug}/`,
      lastmod: a.updatedAt || today,
      priority: "0.75",
    }));
  } else {
    return new NextResponse("Not Found", { status: 404 });
  }

  return new NextResponse(buildUrlSet(urls), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
