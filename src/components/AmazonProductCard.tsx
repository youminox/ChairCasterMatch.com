"use client";

import { useEffect, useState } from "react";
import {
  AMAZON_TAG_ES,
  AMAZON_TAG_US,
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonProductCardProps {
  product: AmazonProductRecommendation;
  contextHeading?: string;
}

export default function AmazonProductCard({
  product,
  contextHeading = "Verified Replacement Caster Match",
}: AmazonProductCardProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const url = buildAmazonUrl(product, region);

  return (
    <aside className="spot my-8 rounded-2xl border border-[#cbd5e1] bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2e8f0] pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#fef3c7] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#92400e]">
            {product.badge}
          </span>
          <span className="text-xs font-semibold text-[#475569]">{contextHeading}</span>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-[#d6e2ee] bg-[#f8fafc] p-0.5 text-[11px] font-bold">
          <button
            type="button"
            onClick={() => setRegion("US")}
            className={`rounded-full px-2.5 py-0.5 transition ${
              region === "US" ? "bg-[#091926] text-white" : "text-[#475569] hover:text-[#091926]"
            }`}
          >
            Amazon US
          </button>
          <button
            type="button"
            onClick={() => setRegion("ES")}
            className={`rounded-full px-2.5 py-0.5 transition ${
              region === "ES" ? "bg-[#091926] text-white" : "text-[#475569] hover:text-[#091926]"
            }`}
          >
            Amazon ES
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h3 className="font-display text-lg font-extrabold text-[#091926] sm:text-xl">
            {product.title}
          </h3>
          <p className="mt-1.5 text-sm text-[#475569]">{product.subtitle}</p>
          <ul className="mt-3 space-y-1.5 text-xs text-[#334155] sm:text-sm">
            {product.features.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10b981]" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-stretch gap-2 md:min-w-[215px]">
          {product.estimatedPrice && (
            <div className="rounded-xl bg-[#f8fafc] px-3 py-2 text-center border border-[#e2e8f0]">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748b]">
                Typical Set of 5 Range
              </div>
              <div className="font-mono text-base font-extrabold text-[#091926]">
                {product.estimatedPrice}
              </div>
            </div>
          )}
          <a
            href={url}
            target="_blank"
            rel="nofollow sponsored"
            data-magnetic
            className="btn btn-amazon shine w-full text-sm"
          >
            {product.ctaLabel} →
          </a>
          <p className="text-center text-[10px] text-[#64748b]">
            Affiliate link ({region === "ES" ? `amazon.es · ${AMAZON_TAG_ES}` : `amazon.com · ${AMAZON_TAG_US}`})
          </p>
        </div>
      </div>
    </aside>
  );
}
