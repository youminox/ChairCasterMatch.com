import type { Metadata } from "next";
import Link from "next/link";
import { SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Founder & Publisher",
  description:
    "Official ownership dossier, editorial standards, and entrepreneurial background of CARLOS EDEN LINGAN BORJA (Charlie Lingan), owner of ChairCasterMatch.com.",
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
  openGraph: {
    title: `Carlos Eden Lingan Borja (Charlie Lingan) | ${SITE_NAME}`,
    description:
      "Ownership and E-E-A-T transparency for ChairCasterMatch.com: office chair caster stem verification, business trajectory, and direct editorial contact.",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    type: "profile",
  },
};

const BUSINESS_BRANDS = [
  {
    name: "You Minox",
    domainRole: "Digital Commerce & Brand Architecture",
    note: "Commercial brand platform focused on dependable product specifications, clear customer communication, and long-term digital credibility.",
  },
  {
    name: "Venzzio",
    domainRole: "Consumer Retail & Merchandising",
    note: "Established consumer brand experience rooted in practical product quality, honest positioning, and reliable fulfillment standards.",
  },
  {
    name: "Proflimsa",
    domainRole: "Industrial & Maintenance Supply",
    note: "Operational venture built on material durability standards, structured supply management, and measurable real-world performance.",
  },
];

export default function OwnerProfilePage() {
  const profileJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `Carlos Eden Lingan Borja — Legal Owner & Editorial Director of ${SITE_DOMAIN}`,
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    inLanguage: "en-US",
    mainEntity: {
      "@type": "Person",
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: "Founder, Legal Owner & Editorial Director",
      worksFor: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  };

  return (
    <div className="wrap py-10 sm:py-14 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#475569]">
        <Link href="/" className="font-medium hover:text-[#0284c7] hover:underline">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-[#091926]">Carlos Eden Lingan Borja</span>
      </nav>

      {/* Layout Variant 2: Split Editorial Header + Industrial Spec Plate */}
      <section className="grid gap-8 lg:grid-cols-[1.25fr_0.95fr] lg:items-stretch">
        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="eyebrow">Official Ownership &amp; E-E-A-T Identification</span>
            <h1 className="font-display text-3xl font-extrabold text-[#091926] sm:text-5xl">
              CARLOS EDEN LINGAN BORJA{" "}
              <span className="block text-[#0284c7] sm:inline">(Charlie Lingan)</span>
            </h1>
            <p className="text-sm leading-relaxed text-[#334155] sm:text-base">
              <strong className="text-[#091926]">{SITE_DOMAIN}</strong> is legally owned, founded,
              and editorially directed by{" "}
              <strong className="text-[#091926]">
                CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
              </strong>
              . Publishing clear legal ownership and direct accountability ensures full transparency
              for readers, advertisers, and retail partners under{" "}
              <strong className="text-[#091926]">Google AdSense</strong> publisher guidelines, the{" "}
              <strong className="text-[#091926]">Amazon Associates Operating Agreement</strong>, and
              Google&apos;s <strong className="text-[#091926]">E-E-A-T</strong> framework.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a href="mailto:info@charlielingan.com" className="btn btn-primary text-xs sm:text-sm">
              Email info@charlielingan.com
            </a>
            <Link href="/#finder" className="btn btn-ghost text-xs sm:text-sm">
              Launch Caster Fit Finder
            </Link>
            <Link href="/about/" className="btn btn-ghost text-xs sm:text-sm">
              Testing Methodology
            </Link>
          </div>
        </div>

        <aside className="rounded-2xl border border-[#1e3a52] bg-[#091926] p-6 sm:p-7 text-slate-200 shadow-lg flex flex-col justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#fbbf24]">
              PUBLISHER SPEC PLATE // VERIFIED
            </p>
            <dl className="mt-5 space-y-3.5 text-sm">
              <div className="border-b border-white/10 pb-3">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Legal Owner &amp; Founder
                </dt>
                <dd className="mt-1 font-display font-bold text-white">
                  CARLOS EDEN LINGAN BORJA
                </dd>
              </div>
              <div className="border-b border-white/10 pb-3">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Public Name &amp; Editorial Lead
                </dt>
                <dd className="mt-1 font-display font-bold text-white">Charlie Lingan</dd>
              </div>
              <div className="border-b border-white/10 pb-3">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Specialty Focus
                </dt>
                <dd className="mt-1 text-xs leading-relaxed text-slate-300">
                  Office chair caster anchorage, 11×22 mm / 10×22 mm / threaded stem compatibility,
                  floor protection &amp; exact seat-height delta math.
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Direct Official Email
                </dt>
                <dd className="mt-1">
                  <a
                    href="mailto:info@charlielingan.com"
                    className="font-mono text-xs text-[#38bdf8] underline underline-offset-4 hover:text-white"
                  >
                    info@charlielingan.com
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <p className="mt-6 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 font-mono text-[11px] text-slate-400">
            STATUS: INDEPENDENT REFERENCE · NO PAID RANKINGS
          </p>
        </aside>
      </section>

      {/* Asymmetric Two-Column Core: Trajectory + Niche Mission */}
      <section className="grid gap-8 lg:grid-cols-[0.95fr_1.15fr]">
        {/* Business Trajectory Credentials */}
        <div className="card p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <span className="eyebrow">Entrepreneurial Background</span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#091926]">
              Business Trajectory &amp; Operational Brands
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              Charlie Lingan brings real-world experience as a digital entrepreneur and operator
              behind established commercial brands. That hands-on perspective—spanning sourcing,
              material specs, and customer expectations—drives the no-nonsense hardware verification
              standards used across {SITE_DOMAIN}.
            </p>

            <div className="mt-6 space-y-4">
              {BUSINESS_BRANDS.map((brand) => (
                <div
                  key={brand.name}
                  className="rounded-xl border border-[#d6e2ee] bg-[#f5f7fa] p-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-extrabold text-[#091926]">
                      {brand.name}
                    </h3>
                    <span className="font-mono text-[11px] font-semibold text-[#0284c7]">
                      {brand.domainRole}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">{brand.note}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-[#475569]">
            You Minox, Venzzio, and Proflimsa are referenced exclusively as verified business
            trajectory credentials supporting the publisher&apos;s commercial and operational track
            record.
          </p>
        </div>

        {/* Niche Purpose & Editorial Standards */}
        <div className="space-y-6">
          <div className="card p-6 sm:p-8 space-y-4">
            <span className="eyebrow">Engineering Purpose</span>
            <h2 className="font-display text-2xl font-extrabold text-[#091926]">
              Why {SITE_NAME} Exists for Office Chair Owners
            </h2>
            <p className="text-sm leading-relaxed text-[#334155]">
              Replacing worn office chair wheels should take five minutes, yet online listings
              constantly leave buyers stuck with wheels that wobble in an IKEA socket, refuse to
              thread into a vintage wood base, or unexpectedly raise a chair by a full inch so
              armrests collide with the desk.
            </p>
            <p className="text-sm leading-relaxed text-[#334155]">
              {SITE_DOMAIN} was built to eliminate that trial-and-error waste. Every compatibility
              chart and interactive finder separates universal 11×22 mm grip-ring stems from
              IKEA&apos;s 10×22 mm bores, UNC/metric threaded rods, and 4-bolt top plates; matches
              75A–85A polyurethane and soft TPE treads to hardwood, LVP, tile grout, or high-pile
              carpet; and calculates the exact seat-height delta before you order—saving readers
              time, return shipping hassle, and scratched flooring.
            </p>
          </div>

          <div className="card p-6 sm:p-8 space-y-4">
            <span className="eyebrow">Independence &amp; Official Portfolio</span>
            <h2 className="font-display text-2xl font-extrabold text-[#091926]">
              Editorial Accountability &amp; Author Profile
            </h2>
            <p className="text-sm leading-relaxed text-[#334155]">
              Hardware guides and measurement specs on {SITE_DOMAIN} are published independently,
              supported transparently through Google AdSense advertising and qualifying Amazon
              Associates purchases as detailed in our{" "}
              <Link
                href="/affiliate-disclosure/"
                className="font-semibold text-[#0284c7] underline underline-offset-2"
              >
                Affiliate Disclosure
              </Link>{" "}
              and{" "}
              <Link
                href="/contact/"
                className="font-semibold text-[#0284c7] underline underline-offset-2"
              >
                Legal Notice
              </Link>
              . No caster brand can purchase placement or override mismatch warnings.
            </p>
            <p className="text-sm leading-relaxed text-[#334155]">
              Visitors interested in the publisher&apos;s broader digital portfolio, entrepreneurial
              background, and editorial standards across specialized consumer tools can{" "}
              <a
                href="https://charlielingan.com"
                className="font-semibold text-[#0284c7] underline decoration-[#0284c7]/70 underline-offset-4 hover:text-[#0369a1]"
              >
                learn more about Charlie Lingan
              </a>{" "}
              on his personal hub.
            </p>
          </div>
        </div>
      </section>

      {/* Direct Official Contact Strip */}
      <section className="rounded-2xl border border-[#cbd5e1] bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl space-y-2">
            <span className="eyebrow">Direct Official Contact</span>
            <h2 className="font-display text-2xl font-extrabold text-[#091926]">
              Chair Model Corrections, Reader Questions &amp; Commercial Inquiries
            </h2>
            <p className="text-sm leading-relaxed text-[#475569]">
              If your chair manufacturer revised its five-star base socket, you want a specific stem
              measurement double-checked, or you have an editorial, legal, or commercial inquiry
              regarding {SITE_DOMAIN}, write directly to{" "}
              <a
                href="mailto:info@charlielingan.com"
                className="font-semibold text-[#0284c7] underline underline-offset-2"
              >
                info@charlielingan.com
              </a>
              .
            </p>
          </div>
          <div className="shrink-0">
            <a href="mailto:info@charlielingan.com" className="btn btn-amazon text-sm">
              Contact info@charlielingan.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
