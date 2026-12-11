"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE_NAME } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

const NAV_LINKS = [
  { href: "/#finder", label: "Caster Finder" },
  { href: "/#featured-reviews", label: "Photo Comparisons" },
  { href: "/category/chair-brand-model-casters/", label: "By Chair Brand" },
  { href: "/category/ikea-10mm-stem-casters/", label: "IKEA 10 mm" },
  { href: "/category/hardwood-lvp-laminate-casters/", label: "Hardwood & LVP" },
  { href: "/category/seat-height-low-profile-glides/", label: "Seat Height" },
  { href: "/guides/", label: "All Guides" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#091926]/95 text-white backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 text-white no-underline">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#f59e0b] via-[#0284c7] to-[#10b981] font-mono text-xs font-extrabold text-[#091926] shadow-sm">
            CM
          </span>
          <div>
            <div className="font-display text-base font-extrabold leading-none tracking-tight">
              {SITE_NAME}<span className="text-[#fbbf24]">.com</span>
            </div>
            <div className="text-[10px] font-medium text-slate-300">
              Stem Fit · Floor Protection · Seat Height
            </div>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-semibold text-slate-200 transition hover:text-[#fbbf24]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openChat()}
            data-magnetic
            className="hidden rounded-full border border-[#38bdf8]/40 bg-[#0284c7]/20 px-3.5 py-1.5 text-xs font-bold text-[#bae6fd] transition hover:bg-[#0284c7] hover:text-white sm:inline-flex"
          >
            Ask Caster AI
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white lg:hidden"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0b1f30] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2.5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-100 hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openChat();
              }}
              className="mt-1 rounded-lg bg-[#0284c7] px-3 py-2 text-left text-sm font-bold text-white"
            >
              Open Live Caster Compatibility Chat
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
