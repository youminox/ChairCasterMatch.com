import Link from "next/link";
import {
  type ArticleData,
  type ArticleIndexEntry,
  slugifyHeading,
} from "@/lib/articles";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { getClusterById, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";

interface ArticleLayoutProps {
  article: ArticleData;
  relatedArticles: ArticleIndexEntry[];
}

export default function ArticleLayout({ article, relatedArticles }: ArticleLayoutProps) {
  const cluster = getClusterById(article.cluster);
  const clusterName = cluster?.name || "Office Chair Replacement Casters";
  const clusterProduct = getClusterAmazonProduct(article.cluster);
  const isTransactional = article.type === "transactional";
  const hasRealPhoto = Boolean(isTransactional && article.requiresImage && article.image);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;

  const tocItems: { id: string; label: string }[] = [];
  if (isTransactional && article.comparisonTable) {
    tocItems.push({ id: "quick-comparison", label: "Quick Caster & Seat-Height Comparison" });
  }
  if (isTransactional && article.products && article.products.length > 0) {
    tocItems.push({ id: "product-evaluations", label: "Hands-On Caster Set Evaluations" });
  }
  for (const sec of article.sections) {
    const id = sec.id || slugifyHeading(sec.heading);
    tocItems.push({ id, label: sec.heading });
  }
  if (isTransactional && article.buyersGuide) {
    tocItems.push({ id: "buyers-guide", label: article.buyersGuide.heading });
  }
  if (article.faqs && article.faqs.length > 0) {
    tocItems.push({ id: "faqs", label: "Frequently Asked Questions" });
  }

  // Valid, spam-free JSON-LD (STRICTLY NO fabricated AggregateRating)
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: clusterName,
        item: `${SITE_URL}/category/${article.cluster}/`,
      },
      { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    mainEntityOfPage: canonicalUrl,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      name: `${SITE_NAME} Hardware & Ergonomics Team`,
      url: `${SITE_URL}/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    ...(hasRealPhoto && article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
  };

  const faqJsonLd =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  const itemListJsonLd =
    isTransactional && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
            description: p.bestFor,
          })),
        }
      : null;

  return (
    <>
      <ReadingProgress />
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
        {faqJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
        )}
        {itemListJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
          />
        )}

        {/* Visible Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[#475569]">
          <Link href="/" className="hover:text-[#0284c7]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/category/${article.cluster}/`} className="hover:text-[#0284c7]">
            {cluster?.shortName || clusterName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#091926]">{article.title}</span>
        </nav>

        {/* Affiliate Transparency Notice Near Top */}
        <div className="mb-6 rounded-xl border border-[#d6e2ee] bg-white px-4 py-2.5 text-xs text-[#475569]">
          <strong className="text-[#091926]">Affiliate &amp; Hardware Disclosure:</strong>{" "}
          {SITE_DOMAIN} measures caster stems, floor durometer specs, and seat-height deltas
          independently. If you buy replacement casters via our Amazon links, we may earn a
          commission at no extra cost to you.{" "}
          <Link href="/about/#methodology" className="font-semibold text-[#0284c7] underline">
            How we test &amp; measure
          </Link>
          .
        </div>

        {/* HEADER — Variant A (With Verified <100KB Photo) vs Variant B (Bold Typographic No-Image) */}
        <header
          className={
            hasRealPhoto
              ? "mb-8"
              : "mb-8 rounded-3xl border border-[#cbd5e1] bg-gradient-to-br from-[#091926] via-[#0f2537] to-[#132f46] p-6 text-white shadow-lg sm:p-8"
          }
        >
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/category/${article.cluster}/`}
              className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                hasRealPhoto
                  ? "bg-[#e0f2fe] text-[#0369a1]"
                  : "bg-[#0284c7]/25 text-[#7dd3fc] border border-[#38bdf8]/30"
              }`}
            >
              {cluster?.shortName || article.cluster}
            </Link>
            <span
              className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                isTransactional
                  ? hasRealPhoto
                    ? "bg-[#fef3c7] text-[#92400e]"
                    : "bg-[#f59e0b]/20 text-[#fde68a] border border-[#f59e0b]/30"
                  : "bg-[#10b981]/20 text-[#6ee7b7] border border-[#10b981]/30"
              }`}
            >
              {isTransactional ? "Buying Comparison" : "Measurement & Fit Guide"}
            </span>
            <span className={`font-mono text-xs ${hasRealPhoto ? "text-[#64748b]" : "text-slate-300"}`}>
              Updated {article.updatedAt} · {article.readTime}
            </span>
          </div>

          <h1
            className={`mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl ${
              hasRealPhoto ? "text-[#091926]" : "text-white"
            }`}
          >
            {article.title}
          </h1>

          {/* Technical Spec Strip */}
          {article.casterSpecBadge && (
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { k: "Stem Spec", v: article.casterSpecBadge.stemSize },
                { k: "Mount Type", v: article.casterSpecBadge.mountType },
                { k: "Seat-Height ΔH", v: article.casterSpecBadge.seatHeightDelta },
                { k: "Floor Match", v: article.casterSpecBadge.floorMatch },
              ].map((pill) => (
                <div
                  key={pill.k}
                  className={`rounded-xl px-3 py-2 ${
                    hasRealPhoto
                      ? "border border-[#d6e2ee] bg-white"
                      : "border border-white/12 bg-white/8"
                  }`}
                >
                  <div
                    className={`text-[10px] font-bold uppercase tracking-wider ${
                      hasRealPhoto ? "text-[#64748b]" : "text-slate-300"
                    }`}
                  >
                    {pill.k}
                  </div>
                  <div
                    className={`mt-0.5 font-mono text-xs font-bold ${
                      hasRealPhoto ? "text-[#091926]" : "text-[#fbbf24]"
                    }`}
                  >
                    {pill.v}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ONLY renders on the 20 designated transactional articles with verified local .webp < 100 KB */}
          {hasRealPhoto && article.image && (
            <figure className="mt-6 overflow-hidden rounded-2xl border border-[#d6e2ee] bg-[#091926] shadow-md">
              <img
                src={article.image}
                alt={article.imageAlt || article.title}
                width={article.imageWidth || 840}
                height={article.imageHeight || 560}
                decoding="async"
                className="h-auto w-full object-cover"
              />
            </figure>
          )}
        </header>

        {/* KEY TAKEAWAY / DIRECT ANSWER BOX (50-60 words optimized for Featured Snippets & AI Overviews) */}
        <section className="mb-8 rounded-2xl border-l-4 border-[#0284c7] bg-white p-5 shadow-sm">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#0284c7]">
            {isTransactional ? "Quick Verdict & Seat-Height Summary" : "Direct Technical Answer"}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#1e293b] sm:text-base">
            {article.directAnswer}
          </p>
        </section>

        {/* ABOVE-THE-FOLD COMPARISON TABLE (Transactional Pages) */}
        {isTransactional && article.comparisonTable && (
          <section id="quick-comparison" className="mb-10 scroll-mt-24">
            <h2 className="font-display text-2xl font-extrabold text-[#091926]">
              Quick Replacement Caster &amp; Seat-Height Comparison
            </h2>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-[#cbd5e1] bg-white shadow-sm">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#091926] text-white">
                  <tr>
                    {article.comparisonTable.headers.map((h) => (
                      <th key={h} className="px-4 py-3 font-display font-bold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0]">
                  {article.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-[#f8fafc]">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-3 ${
                            cIdx === 0 ? "font-bold text-[#091926]" : "text-[#334155]"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TABLE OF CONTENTS (Jump Links for Google SERP) */}
        {tocItems.length > 0 && (
          <nav
            aria-label="Table of contents"
            className="mb-10 rounded-2xl border border-[#d6e2ee] bg-white p-5"
          >
            <div className="font-display text-xs font-extrabold uppercase tracking-wider text-[#091926]">
              On This Page
            </div>
            <ol className="mt-3 grid gap-2 text-xs text-[#0369a1] sm:grid-cols-2 sm:text-sm">
              {tocItems.map((item, idx) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="hover:underline">
                    {idx + 1}. {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* PURE CSS/HTML STEM CALIPER & SEAT-HEIGHT QUICK REFERENCE STRIP (Informational Pages, 0 Raster Images) */}
        {!isTransactional && (
          <section className="mb-10 rounded-2xl border border-[#cbd5e1] bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0369a1]">
                Bench Measurement Quick Check (No Caliper Required)
              </span>
              <Link href="/#finder" className="text-xs font-bold text-[#0284c7] hover:underline">
                Open Live Seat-Height Calculator →
              </Link>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3">
                <div className="font-mono text-xs font-extrabold text-[#091926]">
                  11 × 22 mm (7/16&quot; × 7/8&quot;)
                </div>
                <p className="mt-1 text-xs text-[#475569]">
                  Fits 95% of office chairs (Herman Miller, Steelcase, Secretlab, HON). Matches an
                  11 mm open-end wrench jaw snugly.
                </p>
              </div>
              <div className="rounded-xl border border-[#fde68a] bg-[#fffbeb] p-3">
                <div className="font-mono text-xs font-extrabold text-[#92400e]">
                  10 × 22 mm (3/8&quot; × 7/8&quot;) IKEA
                </div>
                <p className="mt-1 text-xs text-[#78350f]">
                  Exclusive to IKEA bases (Markus, Järvfjället, Millberget). Slides cleanly into a
                  10 mm wrench; 11 mm stems will not fit.
                </p>
              </div>
              <div className="rounded-xl border border-[#d1fae5] bg-[#ecfdf5] p-3">
                <div className="font-mono text-xs font-extrabold text-[#065f46]">
                  Seat-Height ΔH Rule
                </div>
                <p className="mt-1 text-xs text-[#047857]">
                  2&quot; OEM → 3&quot; rollerblade adds +0.75&quot; to +1.0&quot; (+19–25 mm). 2&quot; soft
                  PU twin-wheel keeps 0 mm height shift.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* DETAILED PRODUCT EVALUATIONS (Transactional Pages — 4 to 6 Concrete Caster Sets) */}
        {isTransactional && article.products && article.products.length > 0 && (
          <section id="product-evaluations" className="mb-12 scroll-mt-24 space-y-6">
            <h2 className="font-display text-2xl font-extrabold text-[#091926]">
              Detailed Caster Set Evaluations
            </h2>
            {article.products.map((prod, idx) => (
              <div
                key={prod.name}
                data-reveal
                className="spot rounded-2xl border border-[#cbd5e1] bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#091926] px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
                        #{idx + 1}
                      </span>
                      {prod.badge && (
                        <span className="rounded-full bg-[#fef3c7] px-2.5 py-0.5 text-[11px] font-bold text-[#92400e]">
                          {prod.badge}
                        </span>
                      )}
                      {prod.priceRange && (
                        <span className="font-mono text-xs font-bold text-[#0369a1]">
                          {prod.priceRange}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-extrabold text-[#091926]">
                      {prod.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#475569]">
                      Best for: {prod.bestFor}
                    </p>
                  </div>
                  <AmazonButton
                    queryUS={prod.queryUS}
                    queryES={prod.queryES}
                    asinUS={prod.asinUS}
                    asinES={prod.asinES}
                    label="Check Price on Amazon"
                    compact
                  />
                </div>

                {/* Hardware Specs Row */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {prod.stemSpec && (
                    <span className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0f172a]">
                      Stem: {prod.stemSpec}
                    </span>
                  )}
                  {prod.wheelDiameter && (
                    <span className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0f172a]">
                      Wheel: {prod.wheelDiameter}
                    </span>
                  )}
                  {prod.seatHeightDelta && (
                    <span className="rounded-lg border border-[#fde68a] bg-[#fffbeb] px-2.5 py-1 font-mono text-[11px] font-bold text-[#92400e]">
                      Seat ΔH: {prod.seatHeightDelta}
                    </span>
                  )}
                  {prod.loadCapacity && (
                    <span className="rounded-lg border border-[#d1fae5] bg-[#ecfdf5] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#065f46]">
                      Load: {prod.loadCapacity}
                    </span>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#334155]">{prod.analysis}</p>

                {prod.keySpecs && prod.keySpecs.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-2 text-xs text-[#334155]">
                    {prod.keySpecs.map((spec) => (
                      <li
                        key={spec}
                        className="rounded-md bg-[#f1f5f9] px-2.5 py-1 font-medium text-[#0f172a]"
                      >
                        • {spec}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-4 grid gap-4 border-t border-[#e2e8f0] pt-4 sm:grid-cols-2">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#059669]">
                      Strengths
                    </div>
                    <ul className="mt-2 space-y-1 text-xs text-[#334155]">
                      {prod.pros.map((pr) => (
                        <li key={pr}>✓ {pr}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
                      Trade-Offs
                    </div>
                    <ul className="mt-2 space-y-1 text-xs text-[#334155]">
                      {prod.cons.map((co) => (
                        <li key={co}>− {co}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* EDITORIAL SECTIONS */}
        <div className="space-y-10">
          {article.sections.map((sec, idx) => {
            const secId = sec.id || slugifyHeading(sec.heading);
            return (
              <section key={secId} id={secId} className="scroll-mt-24">
                <h2 className="font-display text-2xl font-extrabold text-[#091926]">
                  {sec.heading}
                </h2>
                <div className="mt-3 space-y-4 text-sm leading-relaxed text-[#334155] sm:text-base">
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2 rounded-2xl border border-[#e2e8f0] bg-white p-5 text-sm text-[#1e293b]">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0284c7]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.table && (
                  <div className="mt-5 overflow-x-auto rounded-2xl border border-[#cbd5e1] bg-white">
                    {sec.table.caption && (
                      <div className="border-b border-[#e2e8f0] bg-[#f8fafc] px-4 py-2 text-xs font-bold text-[#091926]">
                        {sec.table.caption}
                      </div>
                    )}
                    <table className="w-full border-collapse text-left text-xs sm:text-sm">
                      <thead className="bg-[#0f2537] text-white">
                        <tr>
                          {sec.table.headers.map((h) => (
                            <th key={h} className="px-4 py-2.5 font-display font-bold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#e2e8f0]">
                        {sec.table.rows.map((r, rIdx) => (
                          <tr key={rIdx} className="hover:bg-[#f8fafc]">
                            {r.map((c, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-2.5 ${
                                  cIdx === 0 ? "font-semibold text-[#091926]" : "text-[#334155]"
                                }`}
                              >
                                {c}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {sec.callout && (
                  <div className="mt-5 rounded-2xl border border-[#fde68a] bg-[#fffbeb] p-4 text-xs leading-relaxed text-[#78350f] sm:text-sm">
                    <strong className="font-display text-[#92400e]">{sec.callout.label}:</strong>{" "}
                    {sec.callout.text}
                  </div>
                )}

                {/* Contextual Amazon Product Card injected naturally mid-article on informational guides */}
                {!isTransactional && idx === 1 && (
                  <AmazonProductCard
                    product={clusterProduct}
                    contextHeading={`Recommended Set for ${article.amazonProductFocus}`}
                  />
                )}
              </section>
            );
          })}
        </div>

        {/* BUYING CRITERIA GUIDE (Transactional Pages) */}
        {isTransactional && article.buyersGuide && (
          <section
            id="buyers-guide"
            className="mt-12 scroll-mt-24 rounded-2xl border border-[#cbd5e1] bg-white p-6 shadow-sm"
          >
            <h2 className="font-display text-2xl font-extrabold text-[#091926]">
              {article.buyersGuide.heading}
            </h2>
            <div className="mt-3 space-y-4 text-sm leading-relaxed text-[#334155] sm:text-base">
              {article.buyersGuide.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </section>
        )}

        {/* CONTEXTUAL AMAZON CARD (Guaranteed on 100% of transactional pages and short-section pages) */}
        {(isTransactional || article.sections.length < 2) && (
          <AmazonProductCard
            product={clusterProduct}
            contextHeading={`Compatible Amazon Sets — ${article.amazonProductFocus}`}
          />
        )}

        {/* FAQS (Accordion + FAQPage Schema) */}
        {article.faqs && article.faqs.length > 0 && (
          <section id="faqs" className="mt-12 scroll-mt-24">
            <h2 className="font-display text-2xl font-extrabold text-[#091926]">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 space-y-3">
              {article.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-[#cbd5e1] bg-white p-5 open:border-[#0284c7]"
                >
                  <summary className="cursor-pointer list-none font-display text-base font-bold text-[#091926] flex items-center justify-between gap-4">
                    <span>{faq.question}</span>
                    <span className="text-lg font-bold text-[#0284c7] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#334155]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* E-E-A-T AUTHOR & METHODOLOGY TRUST BOX */}
        <section className="mt-12 rounded-2xl border border-[#d6e2ee] bg-white p-5 text-xs leading-relaxed text-[#475569]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <strong className="font-display text-sm text-[#091926]">
              Verified by {SITE_NAME} Hardware &amp; Ergonomics Editorial Team
            </strong>
            <span className="font-mono text-[11px] text-[#64748b]">
              Last technical review: {article.updatedAt}
            </span>
          </div>
          <p className="mt-2">
            Stem diameters (11×22 mm universal vs 10×22 mm IKEA vs threaded UNC/metric), caster
            mount heights, and floor-safety ratings are cross-checked against OEM seating service
            manuals and ISO/BIFMA caster dimension tables.{" "}
            <Link href="/about/#methodology" className="font-semibold text-[#0284c7] underline">
              Read our evaluation methodology
            </Link>
            .
          </p>
        </section>

        {/* CLUSTER INTERLINKING (0 Orphan Pages) */}
        {relatedArticles.length > 0 && (
          <section className="mt-12 border-t border-[#cbd5e1] pt-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-xl font-extrabold text-[#091926]">
                Related {cluster?.shortName || "Caster"} Guides &amp; Comparisons
              </h2>
              <Link
                href={`/category/${article.cluster}/`}
                className="text-xs font-bold text-[#0284c7] hover:underline"
              >
                View Full Hub →
              </Link>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/${rel.slug}/`}
                  className="card spot flex flex-col p-4"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0284c7]">
                    {rel.type === "transactional" ? "Replacement Comparison" : "Technical Fit Guide"}
                  </span>
                  <h3 className="mt-1 font-display text-sm font-bold text-[#091926]">
                    {rel.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-[#475569]">
                    {rel.metaDescription}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
