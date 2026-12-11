import type { Metadata } from "next";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CHAIR_CASTER_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy — ${SITE_DOMAIN}`,
  description: `Privacy policy explaining data handling, cookies, Google AdSense, Amazon Associates links, and AI chat logs on ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <span className="eyebrow">Legal Compliance</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#091926]">Privacy Policy</h1>
      <p className="mt-2 font-mono text-xs text-[#64748b]">Last Updated: December 10, 2026</p>

      <div className="mt-6 space-y-6 rounded-2xl border border-[#cbd5e1] bg-white p-6 text-sm leading-relaxed text-[#334155]">
        <section>
          <h2 className="font-display text-lg font-extrabold text-[#091926]">1. Data Controller</h2>
          <p className="mt-2">
            This website, <strong>{SITE_DOMAIN}</strong> ({SITE_URL}), is owned and operated by{" "}
            <strong>{LEGAL_OWNER.name}</strong>, domiciled in <strong>{LEGAL_OWNER.location}</strong>,
            contact email{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-extrabold text-[#091926]">
            2. Information Collected
          </h2>
          <p className="mt-2">
            We do not require user accounts or store payment data. When you interact with our
            embedded Caster Fit AI chat widget, your submitted question, an anonymous browser
            session identifier, and the current page URL are stored in our secure Supabase backend
            solely to answer your compatibility question and improve hardware guidance. Do not submit
            sensitive personal or financial information into the chat.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-extrabold text-[#091926]">
            3. Amazon Affiliates &amp; Browser Store Detection
          </h2>
          <p className="mt-2">
            {SITE_DOMAIN} uses lightweight client-side timezone and browser locale checks exclusively
            to link visitors to the appropriate Amazon storefront (Amazon.com or Amazon.es). This
            check runs locally in your browser without storing precise GPS coordinates. When you
            click an Amazon affiliate link, Amazon may set cookies according to its own Privacy
            Notice.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-extrabold text-[#091926]">
            4. Google AdSense &amp; Third-Party Cookies
          </h2>
          <p className="mt-2">
            We use Google AdSense Auto Ads to support free publication of our measurement guides.
            Google and its partners may use cookies to serve ads based on your prior visits to this
            or other websites. You may opt out of personalized advertising at Google Ads Settings.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-extrabold text-[#091926]">
            5. Your Rights &amp; Contact
          </h2>
          <p className="mt-2">
            You may request access to or deletion of any chat session associated with your anonymous
            visitor ID or contact us with privacy questions at{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </section>
      </div>

      <AmazonProductCard
        product={CHAIR_CASTER_CATALOG.SOFT_TWIN_WHEEL_LVP}
        contextHeading="Floor-Safe Office Chair Replacement Wheels"
      />
    </div>
  );
}
