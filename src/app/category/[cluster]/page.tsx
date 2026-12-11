import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, ITEMS_PER_HUB_PAGE, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId } = await params;
  const cluster = getClusterById(clusterId);
  if (!cluster) return {};

  const canonical = `${SITE_URL}/category/${cluster.id}/`;
  return {
    title: `${cluster.shortName}: Replacement Casters & Stem Guides`,
    description: cluster.description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: SITE_DOMAIN,
      title: cluster.name,
      description: cluster.description,
    },
  };
}

export default async function CategoryHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster: clusterId } = await params;
  const cluster = getClusterById(clusterId);
  if (!cluster) notFound();

  const all = getArticlesByCluster(cluster.id);
  const sorted = [
    ...all.filter((a) => a.type === "transactional" && a.requiresImage),
    ...all.filter((a) => a.type === "transactional" && !a.requiresImage),
    ...all.filter((a) => a.type === "informational"),
  ];

  const totalPages = Math.max(1, Math.ceil(sorted.length / ITEMS_PER_HUB_PAGE));
  const pageItems = sorted.slice(0, ITEMS_PER_HUB_PAGE);
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);
  const product = getClusterAmazonProduct(cluster.id);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: cluster.name,
        item: `${SITE_URL}/category/${cluster.id}/`,
      },
    ],
  };

  return (
    <div className="wrap py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-[#475569]">
        <Link href="/" className="hover:text-[#0284c7]">
          Home
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#091926]">{cluster.shortName}</span>
      </nav>

      <header className="rounded-3xl border border-[#cbd5e1] bg-[#091926] p-7 text-white sm:p-9">
        <span className="inline-block rounded-full bg-[#0284c7]/25 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#7dd3fc]">
          {cluster.eyebrow}
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">{cluster.name}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300">
          {cluster.description}
        </p>
        <div className="mt-5 flex flex-wrap gap-3 text-xs font-mono text-[#fde68a]">
          <span>Published Guides: {sorted.length}</span>
          <span>·</span>
          <span>Hub Pages: {totalPages}</span>
          <span>·</span>
          <Link href="/#finder" className="text-[#38bdf8] underline">
            Launch Live Stem &amp; Seat-Height Finder
          </Link>
        </div>
      </header>

      <AmazonProductCard
        product={product}
        contextHeading={`Top Verified Replacement Set for ${cluster.shortName}`}
      />

      {/* Full Static Numbered Pagination Bar (Guarantees Max 3 Clicks from Home for 100% of URLs) */}
      {totalPages > 1 && (
        <nav
          aria-label="Category hub pages"
          className="mb-6 flex flex-wrap items-center gap-2 rounded-2xl border border-[#d6e2ee] bg-white p-4"
        >
          <span className="mr-2 text-xs font-bold uppercase tracking-wider text-[#475569]">
            Pages:
          </span>
          {pageNumbers.map((p) =>
            p === 1 ? (
              <span
                key={p}
                aria-current="page"
                className="rounded-lg bg-[#091926] px-3 py-1.5 font-mono text-xs font-bold text-white"
              >
                1
              </span>
            ) : (
              <Link
                key={p}
                href={`/category/${cluster.id}/page/${p}/`}
                className="rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-3 py-1.5 font-mono text-xs font-bold text-[#091926] hover:border-[#0284c7] hover:text-[#0284c7]"
              >
                {p}
              </Link>
            )
          )}
        </nav>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {pageItems.map((art) => (
          <Link
            key={art.slug}
            href={`/${art.slug}/`}
            className="card spot group flex flex-col overflow-hidden"
          >
            {art.type === "transactional" && art.requiresImage && art.image ? (
              <div className="aspect-[3/2] w-full overflow-hidden bg-[#091926]">
                <img
                  src={art.image}
                  alt={art.imageAlt || art.title}
                  width={art.imageWidth || 840}
                  height={art.imageHeight || 560}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ) : null}
            <div className="flex flex-1 flex-col p-5">
              <span
                className={`text-[10px] font-bold uppercase tracking-wider ${
                  art.type === "transactional" ? "text-[#d97706]" : "text-[#059669]"
                }`}
              >
                {art.type === "transactional" ? "Buying Comparison" : "Measurement & Fit Guide"} ·{" "}
                {art.readTime}
              </span>
              <h2 className="mt-1.5 font-display text-base font-bold leading-snug text-[#091926] group-hover:text-[#0284c7]">
                {art.title}
              </h2>
              <p className="mt-2 flex-1 line-clamp-2 text-xs leading-relaxed text-[#475569]">
                {art.metaDescription}
              </p>
              <span className="mt-3 text-xs font-bold text-[#0284c7]">Open article →</span>
            </div>
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <nav
          aria-label="Category hub pagination bottom"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {pageNumbers.map((p) =>
            p === 1 ? (
              <span
                key={p}
                aria-current="page"
                className="rounded-lg bg-[#091926] px-3.5 py-2 font-mono text-xs font-bold text-white"
              >
                1
              </span>
            ) : (
              <Link
                key={p}
                href={`/category/${cluster.id}/page/${p}/`}
                className="rounded-lg border border-[#cbd5e1] bg-white px-3.5 py-2 font-mono text-xs font-bold text-[#091926] hover:border-[#0284c7] hover:text-[#0284c7]"
              >
                {p}
              </Link>
            )
          )}
        </nav>
      )}
    </div>
  );
}
