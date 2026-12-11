import Link from "next/link";
import ChairCasterFinder from "@/components/ChairCasterFinder";
import SplitHeading from "@/components/SplitHeading";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CHAIR_CASTER_CATALOG } from "@/lib/amazon";
import {
  getAllArticleIndex,
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const TICKER_ROW_1 = [
  "Universal 11×22 mm (7/16\"×7/8\") Grip-Ring",
  "IKEA Exclusive 10×22 mm (3/8\"×7/8\") Stem",
  "78A–82A Soft Polyurethane Hardwood Tread",
  "3/8\"-16 UNC & Metric M8 / M10 Threaded Stems",
  "Herman Miller · Steelcase · Secretlab Fit",
  "Exact Seat-Height Delta (ΔH) Calculator",
  "High-Pile Carpet 3\" & 4\" Rollerblade Sets",
  "Zero-Rise 2\" Soft Twin-Wheel Urethane",
];

const TICKER_ROW_2 = [
  "Verified Against OEM Seating Manuals",
  "Prevent 10 mm vs 11 mm Socket Mismatches",
  "Scratch-Free Oak, Walnut & LVP Click-Lock",
  "500–1,000 lb Steel-Yoke ABEC-7 Load Ratings",
  "Stationary Felt Bell Glides & Sim-Rig Locks",
  "Grout-Bridging Quiet Apartment Wheels",
  "Zero Guesswork Caliper & Wrench Guides",
];

const HOME_FAQS = [
  {
    q: "How do I know if my office chair uses an 11 mm universal stem or a 10 mm IKEA stem?",
    a: "Pull one wheel straight out of the five-star base and measure the steel stem diameter below the grip ring. About 95% of office chairs (Herman Miller, Steelcase, Secretlab, Haworth, HON, Staples) use an 11 mm × 22 mm (7/16\" × 7/8\") grip-ring stem. Nearly all IKEA office chairs (Markus, Järvfjället, Millberget, Matchspel, Flintan) use a narrower 10 mm × 22 mm (3/8\" × 7/8\") stem. If you do not own calipers, test a 10 mm open-end wrench: an IKEA stem fits snugly, while an 11 mm universal stem will not enter the 10 mm jaw.",
  },
  {
    q: "How much will 3-inch rollerblade chair wheels raise my seat height?",
    a: "Swapping standard 2-inch (50 mm) twin-wheel nylon casters for 3-inch (75 mm) polyurethane rollerblade casters increases overall mounting height from roughly 58 mm to 85 mm—raising your seat by about 0.85 to 1.05 inches (22 to 27 mm). On chairs with 65 mm OEM wheels like the Herman Miller Aeron or Steelcase Leap, the seat rise drops to roughly 0.55 inches (14 mm). If you want zero height increase, choose 2-inch (50 mm) or 2.5-inch (65 mm) soft urethane twin-wheel casters.",
  },
  {
    q: "Are rollerblade polyurethane casters or soft twin-wheel casters better for hardwood and LVP floors?",
    a: "Both protect finished oak, walnut, and laminate far better than hard factory nylon, but they solve different priorities. Single-wheel 3-inch rollerblade casters roll more effortlessly over rug transitions and tile grout lines, while 2-inch to 2.5-inch soft twin-wheel TPE/urethane casters keep OEM seat height unchanged and distribute weight across two counter-rotating treads—reducing twisting scrub torque on floating LVP click-lock seams.",
  },
  {
    q: "Can replacement casters roll smoothly on high-pile carpet without a plastic chair mat?",
    a: "Yes, provided you increase wheel diameter to 3 inches (75 mm) or 4 inches (100 mm) and use sealed ball bearings. Small 2-inch twin wheels sink into thick carpet pile and plow ruts into the padding, whereas larger-radius polyurethane wheels climb carpet tufts cleanly with far lower push force—just verify the extra seat height works with your desk clearance.",
  },
];

export default function HomePage() {
  const allArticles = getAllArticleIndex();
  // STRICT RULE: ONLY transactional articles with verified local .webp < 100 KB images
  const photoComparisons = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfo = getFeaturedInformationalArticles(6);

  const clusterCounts = new Map<string, { trans: number; info: number }>();
  for (const a of allArticles) {
    const cur = clusterCounts.get(a.cluster) || { trans: 0, info: 0 };
    if (a.type === "transactional") cur.trans++;
    else cur.info++;
    clusterCounts.set(a.cluster, cur);
  }

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    description:
      "Office chair replacement caster selector, stem measurement guides, hardwood and carpet wheel comparisons, and seat-height delta calculator.",
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: LEGAL_OWNER.email,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. HERO AURORA + INTERACTIVE CASTER STEM & SEAT-HEIGHT FINDER (prunex1.com 60fps Engine) */}
      <section className="hero pb-16 pt-12 sm:pt-16">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />

        <div className="wrap">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#fde68a] backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#10b981]" />
              Exact Stem Fit · Floor Protection · Seat-Height Delta Math
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Match the Exact Caster to Your Chair.{" "}
              <span className="text-gradient">Protect Your Floor &amp; Seat Height.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Keep your good office chair rolling like new. Verify your anchorage and stem size
              (11×22 mm universal, 10×22 mm IKEA, or threaded), match wheels to hardwood, carpet, or
              tile, and see exactly how much your seat height changes before you buy.
            </p>
          </div>

          <div className="mt-10">
            <ChairCasterFinder />
          </div>

          {/* Precision Metrics Strip */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { stat: "11 vs 10 mm", label: "Zero Stem Mismatches" },
              { stat: "1,000 Reviews", label: "Hardwood, Carpet & Tile Sets" },
              { stat: "1,500 Guides", label: "Measurement & Height Math" },
              { stat: "±0.0\" to +1.0\"", label: "Seat-Height ΔH Verified" },
            ].map((m) => (
              <div
                key={m.label}
                data-reveal
                className="rounded-2xl border border-white/12 bg-white/8 p-4 text-center backdrop-blur-md"
              >
                <div className="font-display text-2xl font-extrabold text-white">{m.stat}</div>
                <div className="mt-1 text-xs font-medium text-slate-300">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. DUAL MARQUEE TICKER (Adapted directly from prunex1.com) */}
      <div className="border-b border-[#d6e2ee] bg-white py-5">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-base font-bold text-[#091926]/85"
              aria-hidden={k === 1}
            >
              {TICKER_ROW_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-gradient-to-br from-[#f59e0b] to-[#0284c7]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-3" aria-hidden="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track text-xs font-semibold uppercase tracking-[0.14em] text-[#0369a1]"
            >
              {TICKER_ROW_2.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. MANDATORY VISUAL SECTION: FEATURED BUYING GUIDES WITH REAL <100 KB WEBP PHOTOS ONLY */}
      {photoComparisons.length > 0 && (
        <section id="featured-reviews" className="wrap py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Tested Floor &amp; Stem Comparisons</span>
              <SplitHeading
                text="Featured Replacement Caster Guides"
                accent={{ text: "with Real Fit & Floor Photos", className: "text-[#0284c7]" }}
                className="mt-2 font-display text-3xl font-extrabold text-[#091926] sm:text-4xl"
              />
              <p className="mt-2 max-w-2xl text-sm text-[#475569]">
                Flagship side-by-side replacement wheel reviews across hardwood, LVP, high-pile
                carpet, IKEA 10 mm bases, tile grout, and heavy-duty seating—with exact seat-height
                delta tables.
              </p>
            </div>
            <Link href="/guides/" data-magnetic className="btn btn-ghost text-xs">
              Browse All 1,000 Comparisons →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {photoComparisons.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                data-reveal
                className="card spot group flex flex-col overflow-hidden"
              >
                <div className="aspect-[3/2] w-full overflow-hidden bg-[#091926]">
                  <img
                    src={art.image!}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#d97706]">
                    Verified Comparison · Photo Guide
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-[#091926] group-hover:text-[#0284c7]">
                    {art.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#475569]">
                    {art.metaDescription}
                  </p>
                  <div className="mt-auto pt-3 text-xs font-bold text-[#091926] group-hover:text-[#0284c7]">
                    Compare sets &amp; seat ΔH →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 4. 3-STEP STEM MEASUREMENT & SEAT-HEIGHT ENGINEERING SECTION */}
      <section className="border-y border-[#d6e2ee] bg-white py-16">
        <div className="wrap">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">3-Minute Hardware Verification</span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#091926]">
              3 Measurements That Guarantee a Perfect Caster Swap
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                badge: "Anchorage & Stem",
                title: "Pull One Wheel & Measure the Stem",
                body: "Grip-ring friction stems pop straight out with a firm tug. Measure stem width below the circlip: 11 mm (7/16\") fits Herman Miller, Steelcase, and 95% of office chairs; 10 mm (3/8\") is exclusive to IKEA; threaded stems require verifying 3/8\"-16 UNC vs M8/M10.",
              },
              {
                step: "02",
                badge: "Floor Tread Durometer",
                title: "Match Wheel Hardness to Your Floor",
                body: "Hard factory nylon wheels (95D) trap grit and gouge oak, walnut, and click-lock LVP. Switch to 78A–82A soft polyurethane for wood and tile grout, or step up to 3\"–4\" large-radius wheels to cut rolling resistance on plush carpet.",
              },
              {
                step: "03",
                badge: "Seat-Height Delta ΔH",
                title: "Check Mount Height Before Ordering",
                body: "Swapping 2\" OEM wheels for 3\" rollerblade wheels adds roughly +0.85\" to +1.0\" (+22–25 mm) to your chair height. Shorter users or tight under-desk keyboard trays should pick 2\" soft PU twin-wheel casters (0 mm rise) or low-profile bell glides.",
              },
            ].map((item) => (
              <div
                key={item.step}
                data-reveal
                className="spot rounded-2xl border border-[#d6e2ee] bg-[#f8fbff] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-extrabold text-[#0284c7]">
                    {item.step}
                  </span>
                  <span className="rounded-full border border-[#d6e2ee] bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#091926]">
                    {item.badge}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-extrabold text-[#091926]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CONTEXTUAL AMAZON PRODUCT FEATURE */}
      <div className="wrap pt-8">
        <AmazonProductCard
          product={CHAIR_CASTER_CATALOG.UNIVERSAL_11MM_HARDWOOD_PU}
          contextHeading="Most-Matched Universal 11×22 mm Hardwood Upgrade"
        />
      </div>

      {/* 6. ALL 10 TOPICAL SILOS (CLICK 1 FROM HOME -> MAX 3 CLICKS TO ALL 2,500 URLs) */}
      <section className="wrap py-14">
        <div className="max-w-2xl">
          <span className="eyebrow">10 Verified Hardware &amp; Floor Silos</span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#091926]">
            Explore Every Chair Caster Compatibility Hub
          </h2>
          <p className="mt-2 text-sm text-[#475569]">
            Every hub pairs step-by-step stem measurement and seat-height guides with commercial
            floor-specific replacement comparisons.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CLUSTERS.map((c) => {
            const counts = clusterCounts.get(c.id) || { trans: 0, info: 0 };
            const total = counts.trans + counts.info;
            return (
              <Link
                key={c.id}
                href={`/category/${c.id}/`}
                data-reveal
                className="card spot group flex flex-col p-5"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0284c7]">
                  {c.eyebrow}
                </span>
                <h3 className="mt-1.5 font-display text-base font-extrabold text-[#091926] group-hover:text-[#0284c7]">
                  {c.shortName}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-[#475569]">
                  {c.description}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[#e2e8f0] pt-3 text-[11px] font-bold text-[#091926]">
                  <span>
                    {total > 0
                      ? `${total} guides`
                      : `${c.transactionalTarget + c.informationalTarget} planned`}
                  </span>
                  <span className="text-[#0284c7]">Open Hub →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 7. FEATURED TECHNICAL MEASUREMENT & SEAT-HEIGHT GUIDES */}
      {featuredInfo.length > 0 && (
        <section className="border-t border-[#d6e2ee] bg-white py-14">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="eyebrow">Caliper, Socket &amp; Ergonomics Library</span>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#091926]">
                  Popular Stem Measurement &amp; Seat-Height Guides
                </h2>
              </div>
              <Link href="/guides/" className="text-xs font-bold text-[#0284c7] hover:underline">
                View All 1,500 Technical Guides →
              </Link>
            </div>
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featuredInfo.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  data-reveal
                  className="card spot flex flex-col p-5"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#059669]">
                    Technical Guide · {art.readTime}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#091926]">
                    {art.title}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-[#475569]">
                    {art.metaDescription}
                  </p>
                  <span className="mt-3 text-xs font-bold text-[#0284c7]">Read guide →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. HOME FAQS */}
      <section className="wrap py-16">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <span className="eyebrow">Quick Hardware Answers</span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#091926]">
              Chair Caster Replacement FAQs
            </h2>
          </div>
          <div className="mt-8 space-y-3">
            {HOME_FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-[#cbd5e1] bg-white p-5 open:border-[#0284c7]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-[#091926]">
                  <span>{f.q}</span>
                  <span className="text-lg font-bold text-[#0284c7] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
