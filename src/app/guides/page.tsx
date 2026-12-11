import type { Metadata } from "next";
import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CHAIR_CASTER_CATALOG } from "@/lib/amazon";
import { getAllArticleIndex, getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "All Chair Caster Guides & Floor Comparisons Directory",
  description:
    "Browse all 10 ChairCasterMatch.com topical hubs covering 1,000 commercial caster comparisons and 1,500 stem measurement, floor protection, and seat-height guides.",
  alternates: { canonical: `${SITE_URL}/guides/` },
};

export default function GuidesDirectoryPage() {
  const all = getAllArticleIndex();
  const transCount = all.filter((a) => a.type === "transactional").length;
  const infoCount = all.filter((a) => a.type === "informational").length;

  return (
    <div className="wrap py-12">
      <header className="rounded-3xl border border-[#cbd5e1] bg-[#091926] p-8 text-white">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#fde68a]">
          {SITE_DOMAIN} Complete Directory
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
          All Office Chair Caster Comparisons &amp; Measurement Guides
        </h1>
        <p className="mt-3 max-w-3xl text-sm text-slate-300">
          Every guide is organized into 10 dedicated technical silos with zero duplicate search
          intents and direct static pagination (maximum 3 clicks from the homepage).
        </p>
        <div className="mt-4 flex flex-wrap gap-4 font-mono text-xs text-[#6ee7b7]">
          <span>Published Total: {all.length}</span>
          <span>·</span>
          <span>Buying Comparisons: {transCount}</span>
          <span>·</span>
          <span>Measurement &amp; Fit Guides: {infoCount}</span>
        </div>
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {CLUSTERS.map((c) => {
          const items = getArticlesByCluster(c.id);
          const featured = items.slice(0, 6);
          return (
            <section key={c.id} className="rounded-2xl border border-[#cbd5e1] bg-white p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0284c7]">
                    {c.eyebrow}
                  </span>
                  <h2 className="mt-1 font-display text-xl font-extrabold text-[#091926]">
                    <Link href={`/category/${c.id}/`} className="hover:text-[#0284c7]">
                      {c.shortName}
                    </Link>
                  </h2>
                </div>
                <Link
                  href={`/category/${c.id}/`}
                  className="shrink-0 rounded-full bg-[#f1f5f9] px-3 py-1 font-mono text-xs font-bold text-[#091926] hover:bg-[#0284c7] hover:text-white"
                >
                  {items.length} guides →
                </Link>
              </div>
              <p className="mt-2 text-xs text-[#475569]">{c.description}</p>
              {featured.length > 0 && (
                <ul className="mt-4 space-y-1.5 border-t border-[#e2e8f0] pt-3 text-xs">
                  {featured.map((a) => (
                    <li key={a.slug}>
                      <Link href={`/${a.slug}/`} className="font-semibold text-[#0369a1] hover:underline">
                        {a.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>

      <AmazonProductCard
        product={CHAIR_CASTER_CATALOG.COMPARISON_VALUE_PACK}
        contextHeading="Top-Rated Universal Replacement Caster Sets"
      />
    </div>
  );
}
