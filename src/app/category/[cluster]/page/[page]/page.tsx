import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { cluster: string; page: string }[] = [];
  for (const c of CLUSTERS) {
    const count = getArticlesByCluster(c.id).length;
    const totalPages = Math.max(1, Math.ceil(count / ITEMS_PER_HUB_PAGE));
    for (let p = 2; p <= totalPages; p++) {
      params.push({ cluster: c.id, page: String(p) });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId, page } = await params;
  const cluster = getClusterById(clusterId);
  if (!cluster) return {};
  const canonical = `${SITE_URL}/category/${cluster.id}/page/${page}/`;
  return {
    title: `${cluster.shortName} Guides — Page ${page}`,
    description: `${cluster.description} (Archive page ${page}).`,
    alternates: { canonical },
  };
}

export default async function CategoryHubPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster: clusterId, page: pageParam } = await params;
  const cluster = getClusterById(clusterId);
  if (!cluster) notFound();

  const pageNum = Number(pageParam);
  const all = getArticlesByCluster(cluster.id);
  const sorted = [
    ...all.filter((a) => a.type === "transactional" && a.requiresImage),
    ...all.filter((a) => a.type === "transactional" && !a.requiresImage),
    ...all.filter((a) => a.type === "informational"),
  ];

  const totalPages = Math.max(1, Math.ceil(sorted.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isInteger(pageNum) || pageNum < 2 || pageNum > totalPages) notFound();

  const start = (pageNum - 1) * ITEMS_PER_HUB_PAGE;
  const pageItems = sorted.slice(start, start + ITEMS_PER_HUB_PAGE);
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);
  const product = getClusterAmazonProduct(cluster.id);

  return (
    <div className="wrap py-10">
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-[#475569]">
        <Link href="/" className="hover:text-[#0284c7]">
          Home
        </Link>
        <span>/</span>
        <Link href={`/category/${cluster.id}/`} className="hover:text-[#0284c7]">
          {cluster.shortName}
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#091926]">Page {pageNum}</span>
      </nav>

      <header className="mb-6 rounded-2xl border border-[#cbd5e1] bg-[#091926] p-6 text-white">
        <span className="font-mono text-xs font-bold text-[#fde68a]">
          {cluster.eyebrow} · Page {pageNum} of {totalPages}
        </span>
        <h1 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
          {cluster.name} — Page {pageNum}
        </h1>
      </header>

      <nav
        aria-label="Category hub pagination"
        className="mb-6 flex flex-wrap items-center gap-2 rounded-2xl border border-[#d6e2ee] bg-white p-4"
      >
        <span className="mr-2 text-xs font-bold uppercase tracking-wider text-[#475569]">
          Pages:
        </span>
        {pageNumbers.map((p) =>
          p === pageNum ? (
            <span
              key={p}
              aria-current="page"
              className="rounded-lg bg-[#091926] px-3 py-1.5 font-mono text-xs font-bold text-white"
            >
              {p}
            </span>
          ) : (
            <Link
              key={p}
              href={p === 1 ? `/category/${cluster.id}/` : `/category/${cluster.id}/page/${p}/`}
              className="rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-3 py-1.5 font-mono text-xs font-bold text-[#091926] hover:border-[#0284c7] hover:text-[#0284c7]"
            >
              {p}
            </Link>
          )
        )}
      </nav>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {pageItems.map((art) => (
          <Link key={art.slug} href={`/${art.slug}/`} className="card spot flex flex-col p-5">
            <span
              className={`text-[10px] font-bold uppercase tracking-wider ${
                art.type === "transactional" ? "text-[#d97706]" : "text-[#059669]"
              }`}
            >
              {art.type === "transactional" ? "Buying Comparison" : "Measurement & Fit Guide"} ·{" "}
              {art.readTime}
            </span>
            <h2 className="mt-1.5 font-display text-base font-bold leading-snug text-[#091926]">
              {art.title}
            </h2>
            <p className="mt-2 flex-1 line-clamp-2 text-xs leading-relaxed text-[#475569]">
              {art.metaDescription}
            </p>
            <span className="mt-3 text-xs font-bold text-[#0284c7]">Open article →</span>
          </Link>
        ))}
      </div>

      <AmazonProductCard
        product={product}
        contextHeading={`Compatible Replacement Casters for ${cluster.shortName}`}
      />
    </div>
  );
}
