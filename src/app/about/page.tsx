import type { Metadata } from "next";
import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CHAIR_CASTER_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `About ${SITE_DOMAIN} & Hardware Testing Methodology`,
  description:
    "How ChairCasterMatch.com verifies office chair caster stem tolerances (11x22 mm vs 10x22 mm IKEA vs threaded), floor Shore A durometer safety, and exact seat-height changes.",
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <span className="eyebrow">Independent Hardware Reference</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#091926] sm:text-4xl">
        About {SITE_DOMAIN} &amp; How We Evaluate Chair Casters
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-[#334155] sm:text-base">
        A quality office chair frame, tilt mechanism, and gas cylinder often last 8 to 15 years,
        yet stock nylon casters frequently crack, seize with hair, or scratch hardwood and vinyl
        floors within the first two years. {SITE_DOMAIN} exists to help chair owners measure their
        existing caster stem once, protect their exact floor finish, and know beforehand how much
        their seat height will shift after a swap.
      </p>

      <section id="methodology" className="mt-8 rounded-2xl border border-[#cbd5e1] bg-white p-6">
        <h2 className="font-display text-2xl font-extrabold text-[#091926]">
          How We Research, Measure &amp; Evaluate Products
        </h2>
        <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#334155]">
          <li>
            <strong>1. Stem &amp; Socket Tolerance Cross-Checking:</strong> We cross-reference OEM
            chair parts diagrams and physical stem dimensions—distinguishing universal 11×22 mm
            (7/16&quot;×7/8&quot;) grip-ring stems from IKEA&apos;s proprietary 10×22 mm (3/8&quot;×7/8&quot;)
            bores, vintage wood 3/8&quot; grip-neck sockets, UNC imperial threads (3/8&quot;-16,
            5/16&quot;-18), metric M8/M10 threads, and 4-bolt swivel top plates.
          </li>
          <li>
            <strong>2. Floor Tread Durometer &amp; PSI Analysis:</strong> We evaluate tread material
            (78A–85A soft polyurethane, dual-wheel soft TPE, vs 95D hard nylon), contact-patch width,
            and dual-wheel swivel scrub behavior across solid oak, soft pine, engineered wood,
            floating click-lock LVP, plush carpet, and ceramic tile grout joints.
          </li>
          <li>
            <strong>3. Mounting Height &amp; Seat-Height Delta (ΔH) Math:</strong> Every wheel
            comparison reports the practical change in overall mounting height compared against OEM
            50 mm (2.0&quot;), 60 mm (2.36&quot;), and 65 mm (2.5&quot;) wheels so petite users, tall
            users, and tight under-desk keyboard trays avoid ergonomic surprises.
          </li>
          <li>
            <strong>4. Bearing &amp; Yoke Load Safety:</strong> We inspect stamped-steel fork gauge,
            608ZZ/ABEC-7 axle bearings, and dynamic load formulas (recognizing that uneven floors
            often load 3 to 4 wheels rather than all 5 simultaneously).
          </li>
        </ol>
      </section>

      <section className="mt-8 rounded-2xl border border-[#cbd5e1] bg-white p-6 text-sm text-[#334155]">
        <h2 className="font-display text-xl font-extrabold text-[#091926]">
          Publisher &amp; Editorial Ownership
        </h2>
        <p className="mt-2">
          {SITE_DOMAIN} ({SITE_NAME}) is independently owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciled in <strong>{LEGAL_OWNER.location}</strong>.
          For hardware corrections, OEM spec updates, or partnership inquiries, contact{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
        <p className="mt-3">
          See our{" "}
          <Link href="/affiliate-disclosure/" className="font-semibold text-[#0284c7] underline">
            Amazon Affiliate Disclosure
          </Link>{" "}
          and{" "}
          <Link href="/privacy-policy/" className="font-semibold text-[#0284c7] underline">
            Privacy Policy
          </Link>
          .
        </p>
      </section>

      <AmazonProductCard
        product={CHAIR_CASTER_CATALOG.UNIVERSAL_11MM_HARDWOOD_PU}
        contextHeading="Reference 11×22 mm Polyurethane Benchmark Set"
      />
    </div>
  );
}
