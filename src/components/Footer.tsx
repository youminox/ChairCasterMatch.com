import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[#1e3a52] bg-[#091926] text-slate-300">
      <div className="wrap py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="font-display text-lg font-extrabold text-white">
              {SITE_NAME}<span className="text-[#fbbf24]">.com</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-300">
              Independent office chair replacement caster reference: verified stem measurements
              (11x22 mm universal, 10x22 mm IKEA, threaded UNC/metric), floor-safe polyurethane
              comparisons, and exact seat-height delta calculators.
            </p>
            <p className="mt-3 text-[11px] text-slate-400">
              Editorial &amp; Legal Contact:{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#38bdf8] hover:underline">
                {LEGAL_OWNER.email}
              </a>
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Core Caster Silos
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.slice(0, 5).map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}/`} className="hover:text-[#fbbf24]">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Height, Duty &amp; Surfaces
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.slice(5).map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}/`} className="hover:text-[#fbbf24]">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Trust, Methodology &amp; Legal
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/about/" className="hover:text-[#fbbf24]">
                  About Us &amp; Testing Methodology
                </Link>
              </li>
              <li>
                <Link href="/guides/" className="hover:text-[#fbbf24]">
                  Full 2,500-Guide Directory
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure/" className="hover:text-[#fbbf24]">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="hover:text-[#fbbf24]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="hover:text-[#fbbf24]">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-[#fbbf24]">
                  Legal Notice &amp; Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-[11px] leading-relaxed text-slate-400">
          <p>
            <strong>Amazon Associates Disclosure:</strong> {SITE_DOMAIN} is a participant in the
            Amazon Services LLC Associates Program and Amazon EU Associates Programme, affiliate
            advertising programs designed to provide a means for sites to earn advertising fees by
            advertising and linking to Amazon.com and Amazon.es.
          </p>
          <p className="mt-2 text-slate-300">
            © {new Date().getFullYear()} {SITE_DOMAIN} · This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-white underline decoration-[#fbbf24]/80 underline-offset-4 transition-colors hover:text-[#fbbf24]"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            . All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
