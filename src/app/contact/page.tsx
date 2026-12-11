import type { Metadata } from "next";
import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CHAIR_CASTER_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Legal Notice & Contact — ${SITE_DOMAIN}`,
  description: `Official publisher identification, legal notice, and contact information for ${SITE_DOMAIN}, owned by ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <span className="eyebrow">Legal Notice &amp; Support</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#091926] sm:text-4xl">
        Legal Notice &amp; Contact
      </h1>

      <section className="mt-6 rounded-2xl border border-[#cbd5e1] bg-white p-6 text-sm leading-relaxed text-[#334155]">
        <h2 className="font-display text-xl font-extrabold text-[#091926]">
          Website Ownership &amp; Identification
        </h2>
        <ul className="mt-3 space-y-2">
          <li>
            <strong>Website:</strong> {SITE_DOMAIN} ({SITE_URL})
          </li>
          <li>
            <strong>Owner / Publisher:</strong> {LEGAL_OWNER.name}
          </li>
          <li>
            <strong>Domicile:</strong> {LEGAL_OWNER.location}
          </li>
          <li>
            <strong>Official Contact Email:</strong>{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
              {LEGAL_OWNER.email}
            </a>
          </li>
        </ul>
      </section>

      <section className="mt-6 rounded-2xl border border-[#cbd5e1] bg-white p-6 text-sm leading-relaxed text-[#334155]">
        <h2 className="font-display text-xl font-extrabold text-[#091926]">
          How to Get Fast Caster Fit Help
        </h2>
        <p className="mt-2">
          For instant compatibility lookups—including checking whether your chair uses an 11×22 mm
          universal stem, a 10×22 mm IKEA stem, or a threaded rod—use our{" "}
          <Link href="/#finder" className="font-semibold text-[#0284c7] underline">
            Chair Caster Finder
          </Link>{" "}
          or open the live Caster AI chat widget at the bottom-right corner of any page.
        </p>
        <p className="mt-3">
          To report a chair model specification update, broken link, privacy request, or legal
          inquiry, email{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>{" "}
          with the subject line <code>[ChairCasterMatch.com]</code>.
        </p>
      </section>

      <AmazonProductCard
        product={CHAIR_CASTER_CATALOG.COMPARISON_VALUE_PACK}
        contextHeading="Most Popular Universal Replacement Casters"
      />
    </div>
  );
}
