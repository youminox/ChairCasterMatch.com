import type { Metadata } from "next";
import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { AMAZON_TAG_ES, AMAZON_TAG_US, CHAIR_CASTER_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Amazon Affiliate Disclosure — ${SITE_DOMAIN}`,
  description: `Official Amazon Associates Operating Agreement disclosure for ${SITE_DOMAIN} (${AMAZON_TAG_US} / ${AMAZON_TAG_ES}).`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <span className="eyebrow">FTC &amp; Amazon Associates Transparency</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#091926]">
        Amazon Affiliate Disclosure
      </h1>

      <div className="mt-6 space-y-5 rounded-2xl border border-[#cbd5e1] bg-white p-6 text-sm leading-relaxed text-[#334155]">
        <p className="rounded-xl border border-[#fde68a] bg-[#fffbeb] p-4 font-semibold text-[#78350f]">
          As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
        </p>

        <p>
          <strong>{SITE_DOMAIN}</strong>, owned and operated by <strong>{LEGAL_OWNER.name}</strong>{" "}
          (domiciled in <strong>{LEGAL_OWNER.location}</strong>, contact{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>
          ), participates in the Amazon Services LLC Associates Program (tracking ID{" "}
          <code>{AMAZON_TAG_US}</code> for Amazon.com) and the Amazon EU Associates Programme
          (tracking ID <code>{AMAZON_TAG_ES}</code> for Amazon.es).
        </p>

        <p>
          When you click a product recommendation button or comparison table link marked for Amazon
          and complete a qualifying purchase, we may earn a small referral commission at zero extra
          cost to you. All outbound affiliate links use{" "}
          <code>rel=&quot;nofollow sponsored&quot;</code> in strict compliance with Google Search
          Essentials and FTC endorsement guidelines.
        </p>

        <p>
          Affiliate commissions never alter our stem compatibility specifications, 10 mm vs 11 mm
          mismatch warnings, or seat-height delta calculations. Learn more on our{" "}
          <Link href="/about/#methodology" className="font-semibold text-[#0284c7] underline">
            Testing &amp; Verification Methodology
          </Link>{" "}
          page.
        </p>
      </div>

      <AmazonProductCard
        product={CHAIR_CASTER_CATALOG.IKEA_10MM_STEM_PU}
        contextHeading="Verified 10×22 mm IKEA Replacement Casters"
      />
    </div>
  );
}
