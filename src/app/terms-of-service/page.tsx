import type { Metadata } from "next";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CHAIR_CASTER_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Terms of Service — ${SITE_DOMAIN}`,
  description: `Terms of service, hardware measurement disclaimers, and intellectual property terms for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <span className="eyebrow">Website Terms</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#091926]">Terms of Service</h1>
      <p className="mt-2 font-mono text-xs text-[#64748b]">Last Updated: December 10, 2026</p>

      <div className="mt-6 space-y-6 rounded-2xl border border-[#cbd5e1] bg-white p-6 text-sm leading-relaxed text-[#334155]">
        <section>
          <h2 className="font-display text-lg font-extrabold text-[#091926]">1. Operator</h2>
          <p className="mt-2">
            <strong>{SITE_DOMAIN}</strong> ({SITE_URL}) is owned and operated by{" "}
            <strong>{LEGAL_OWNER.name}</strong>, domiciled in <strong>{LEGAL_OWNER.location}</strong>{" "}
            (contact:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
              {LEGAL_OWNER.email}
            </a>
            ). By accessing or using this website, you agree to these Terms of Service.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-extrabold text-[#091926]">
            2. Technical Verification Disclaimer
          </h2>
          <p className="mt-2">
            All stem measurements, chair compatibility charts, floor-safety notes, and seat-height
            delta estimates on {SITE_DOMAIN} are provided for informational purposes. Chair
            manufacturers occasionally change five-star base suppliers across production years.
            Always remove and physically measure one existing caster stem before installing
            replacement hardware, and ensure every caster stem clicks or threads fully home before
            sitting.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-extrabold text-[#091926]">
            3. Third-Party Retailers &amp; Pricing
          </h2>
          <p className="mt-2">
            {SITE_DOMAIN} does not sell casters directly. Product availability, pricing, shipping,
            and warranties are governed solely by third-party merchants such as Amazon.com and
            Amazon.es.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-extrabold text-[#091926]">
            4. Intellectual Property
          </h2>
          <p className="mt-2">
            Original text, interactive calculators, tables, and visual assets published on{" "}
            {SITE_DOMAIN} belong to {LEGAL_OWNER.name}. Manufacturer names (such as Herman Miller,
            Steelcase, IKEA, Secretlab, Haworth, Humanscale, and HON) remain trademarks of their
            respective owners and are referenced strictly for factual hardware compatibility.
          </p>
        </section>
      </div>

      <AmazonProductCard
        product={CHAIR_CASTER_CATALOG.UNIVERSAL_11MM_HARDWOOD_PU}
        contextHeading="Verified Universal 11×22 mm Caster Sets"
      />
    </div>
  );
}
