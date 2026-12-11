"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps {
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  label?: string;
  className?: string;
  compact?: boolean;
}

export default function AmazonButton({
  queryUS,
  queryES,
  asinUS,
  asinES,
  label = "Check Price on Amazon",
  className = "",
  compact = false,
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl({ queryUS, queryES, asinUS, asinES }, region);

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored"
      data-magnetic
      className={`btn btn-amazon shine ${compact ? "px-3.5 py-2 text-xs" : "text-sm"} ${className}`}
    >
      <span>{label}</span>
      <span className="rounded bg-[#091926]/12 px-1.5 py-0.5 font-mono text-[10px] font-bold">
        {region === "ES" ? "ES" : "US"}
      </span>
    </a>
  );
}
