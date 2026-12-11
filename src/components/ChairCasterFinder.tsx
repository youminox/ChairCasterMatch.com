"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CHAIR_MODELS,
  REPLACEMENT_WHEEL_OPTIONS,
} from "@/lib/chair-models";
import {
  AMAZON_TAG_ES,
  AMAZON_TAG_US,
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { openChat } from "@/lib/chat-constants";

type FloorSurface = "hardwood" | "lvp" | "high-carpet" | "low-carpet" | "tile" | "mat";
type ManualStemOption =
  | "11x22-grip-ring"
  | "10x22-ikea"
  | "3-8-wood-socket"
  | "3-8-16-threaded"
  | "m8-m10-threaded"
  | "top-plate";

const FLOOR_LABELS: Record<FloorSurface, { label: string; treadTip: string }> = {
  hardwood: {
    label: "Solid Hardwood / Oak / Walnut",
    treadTip: "Use 78A–82A soft polyurethane rollerblade or soft twin-wheel TPE to prevent finish scuffing.",
  },
  lvp: {
    label: "LVP / Engineered Wood / Laminate",
    treadTip: "Soft urethane dual-wheel or wide 3\" PU lowers point-load PSI across floating click-lock seams.",
  },
  "high-carpet": {
    label: "High-Pile Plush Carpet / Rug",
    treadTip: "Choose 3\" or 4\" large-radius polyurethane wheels to cut rolling resistance without a chair mat.",
  },
  "low-carpet": {
    label: "Low-Pile Commercial Carpet",
    treadTip: "2.5\"–3\" precision ball-bearing PU wheels glide smoothly and resist lint buildup.",
  },
  tile: {
    label: "Ceramic Tile / Wide Grout / Concrete",
    treadTip: "Cushioned 3\" soft polyurethane bridges grout lines quietly (12–18 dB quieter than hard nylon).",
  },
  mat: {
    label: "Tempered Glass / Polycarbonate Mat",
    treadTip: "Soft 80A urethane prevents cracking thin PVC mats and glides silently over tempered glass.",
  },
};

const MANUAL_STEMS: Record<
  ManualStemOption,
  {
    label: string;
    anchorage: string;
    spec: string;
    warning: string;
    queryUS: string;
    queryES: string;
    guideSlug: string;
  }
> = {
  "11x22-grip-ring": {
    label: "11 × 22 mm (7/16\" × 7/8\") Universal Grip-Ring",
    anchorage: "Friction Circlip Grip-Ring Stem",
    spec: "11 mm diameter × 22 mm length (fits 95% of non-IKEA office chairs)",
    warning: "Verify with an 11 mm wrench or 7/16\" drill gauge—will NOT fit 10 mm IKEA bases.",
    queryUS: "11x22mm universal polyurethane office chair caster wheels set of 5",
    queryES: "ruedas silla oficina vastago 11mm poliuretano pack 5",
    guideSlug: "best-universal-11mm-grip-ring-office-chair-casters",
  },
  "10x22-ikea": {
    label: "10 × 22 mm (3/8\" × 7/8\") IKEA Proprietary Grip-Ring",
    anchorage: "IKEA 10 mm Friction Grip-Ring Stem",
    spec: "10 mm diameter × 22 mm length (Markus, Järvfjället, Millberget, Matchspel)",
    warning: "NEVER buy standard 11 mm stems for IKEA chairs—1 mm oversize blocks insertion completely.",
    queryUS: "10mm stem polyurethane casters for IKEA office chairs set of 5",
    queryES: "ruedas silla IKEA 10mm poliuretano parquet pack 5",
    guideSlug: "best-10mm-hardwood-casters-ikea-markus",
  },
  "3-8-wood-socket": {
    label: "3/8\" × 7/8\" or 5/16\" Wood Chair Grip-Neck + Sleeve",
    anchorage: "Grip-Neck Wood Socket Sleeve",
    spec: "9.5 mm grip-neck stem requiring fluted metal socket insert",
    warning: "Inspect old wood sockets before installing—loose bores split oak legs under swivel load.",
    queryUS: "grip neck wood office chair casters with metal sockets brass polyurethane",
    queryES: "ruedas silla madera antigua casquillo metalico poliuretano",
    guideSlug: "best-brass-hooded-ball-casters-vintage-wood-banker-chairs",
  },
  "3-8-16-threaded": {
    label: "3/8\"-16 UNC × 1\" (Imperial Threaded Screw Stem)",
    anchorage: "Imperial Threaded Screw-In Stem",
    spec: "3/8\" major diameter, 16 threads per inch (TPI), 1\" stem length",
    warning: "Do not confuse 3/8\"-16 UNC with Metric M10—pitch mismatch strips steel base threads.",
    queryUS: "3/8-16 threaded stem polyurethane chair casters hardwood set of 5",
    queryES: "ruedas rosca 3/8 silla oficina poliuretano parquet",
    guideSlug: "best-3-8-16-threaded-stem-chair-casters-hardwood",
  },
  "m8-m10-threaded": {
    label: "Metric M8 × 15 mm or M10 × 25 mm Threaded Stem",
    anchorage: "Metric Threaded Screw-In Stem",
    spec: "M8 (1.25 mm pitch) or M10 (1.5 mm pitch) metric screw stem",
    warning: "Measure outer thread diameter in millimeters (8 mm vs 10 mm) and check lock-nut clearance.",
    queryUS: "M10 M8 metric threaded stem polyurethane chair caster wheels",
    queryES: "ruedas rosca metrica M8 M10 silla oficina poliuretano",
    guideSlug: "best-3-8-16-threaded-stem-chair-casters-hardwood",
  },
  "top-plate": {
    label: "4-Bolt Swivel Top Plate (Flat Wood/Steel Base)",
    anchorage: "4-Bolt Flat Swivel Top Plate",
    spec: "1.5\"–2.5\" mounting plate with 4 corner screw/bolt holes",
    warning: "Verify bolt-hole center-to-center spacing before drilling into hardwood or plywood seat frames.",
    queryUS: "swivel top plate polyurethane furniture chair casters set of 4",
    queryES: "ruedas placa 4 tornillos poliuretano muebles silla parquet",
    guideSlug: "best-brass-hooded-ball-casters-vintage-wood-banker-chairs",
  },
};

export default function ChairCasterFinder() {
  const [mode, setMode] = useState<"chair" | "manual">("chair");
  const [chairId, setChairId] = useState<string>(CHAIR_MODELS[0].id);
  const [manualStem, setManualStem] = useState<ManualStemOption>("11x22-grip-ring");
  const [currentWheelMm, setCurrentWheelMm] = useState<number>(60);
  const [floor, setFloor] = useState<FloorSurface>("hardwood");
  const [targetWheelId, setTargetWheelId] = useState<string>("rollerblade-75mm");
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const selectedChair = useMemo(
    () => CHAIR_MODELS.find((c) => c.id === chairId) || CHAIR_MODELS[0],
    [chairId]
  );

  const selectedReplacement = useMemo(
    () =>
      REPLACEMENT_WHEEL_OPTIONS.find((w) => w.id === targetWheelId) ||
      REPLACEMENT_WHEEL_OPTIONS[0],
    [targetWheelId]
  );

  const activeOemMountHeightMm =
    mode === "chair"
      ? selectedChair.oemMountHeightMm
      : currentWheelMm === 50
      ? 58
      : currentWheelMm === 65
      ? 71
      : 66;

  const deltaMm = selectedReplacement.mountHeightMm - activeOemMountHeightMm;
  const deltaInches = deltaMm / 25.4;
  const deltaSign = deltaMm > 0 ? "+" : "";

  const ergonomicAlert =
    deltaMm >= 18
      ? `Raises seat height by ${deltaSign}${deltaInches.toFixed(2)} in (${deltaSign}${deltaMm} mm). Check thigh clearance under keyboard trays and foot reach if you are under 5'5".`
      : deltaMm <= -10
      ? `Lowers seat height by ${deltaInches.toFixed(2)} in (${deltaMm} mm). Verify central gas-lift cylinder bottom stays at least 15 mm above the floor.`
      : `Near-OEM height change (${deltaSign}${deltaInches.toFixed(2)} in / ${deltaSign}${deltaMm} mm). Preserves existing desk and knee-angle ergonomics.`;

  const activeStemLabel =
    mode === "chair"
      ? `${selectedChair.stemMm} · ${selectedChair.stemSize}`
      : MANUAL_STEMS[manualStem].label;

  const activeWarning =
    mode === "chair" ? selectedChair.mismatchWarning : MANUAL_STEMS[manualStem].warning;

  const isIkea =
    (mode === "chair" && selectedChair.stemMm.startsWith("10")) ||
    (mode === "manual" && manualStem === "10x22-ikea");

  const queryUS = isIkea
    ? `10mm stem ${selectedReplacement.label.includes("Bell") ? "bell glides" : "polyurethane chair casters"} IKEA ${FLOOR_LABELS[floor].label.split(" ")[0]}`
    : mode === "manual" && manualStem !== "11x22-grip-ring"
    ? MANUAL_STEMS[manualStem].queryUS
    : `${selectedReplacement.label.includes("Bell") ? "office chair bell glides 11mm felt" : `${Math.round(selectedReplacement.diameterMm / 25.4)} inch polyurethane office chair casters 11x22mm`} ${floor.replace("-", " ")}`;

  const queryES = isIkea
    ? `ruedas silla IKEA 10mm poliuretano parquet`
    : mode === "manual" && manualStem !== "11x22-grip-ring"
    ? MANUAL_STEMS[manualStem].queryES
    : `ruedas silla oficina 11mm poliuretano ${floor === "high-carpet" ? "alfombra" : "parquet"}`;

  const amazonHref = buildAmazonUrl({ queryUS, queryES }, region);
  const guideSlug =
    mode === "chair" ? selectedChair.recommendedSlug : MANUAL_STEMS[manualStem].guideSlug;

  return (
    <div
      id="finder"
      className="mx-auto max-w-5xl rounded-3xl border border-white/15 bg-[#0b1f30]/92 p-5 text-left shadow-2xl backdrop-blur-xl sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMode("chair")}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              mode === "chair"
                ? "bg-[#f59e0b] text-[#091926]"
                : "bg-white/10 text-slate-200 hover:bg-white/20"
            }`}
          >
            1. Match by Chair Model
          </button>
          <button
            type="button"
            onClick={() => setMode("manual")}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              mode === "manual"
                ? "bg-[#f59e0b] text-[#091926]"
                : "bg-white/10 text-slate-200 hover:bg-white/20"
            }`}
          >
            2. Match by Stem &amp; Mount Size
          </button>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-white/15 bg-white/5 p-0.5 text-[11px] font-bold">
          <button
            type="button"
            onClick={() => setRegion("US")}
            className={`rounded-full px-2.5 py-0.5 ${
              region === "US" ? "bg-[#0284c7] text-white" : "text-slate-300"
            }`}
          >
            Amazon US
          </button>
          <button
            type="button"
            onClick={() => setRegion("ES")}
            className={`rounded-full px-2.5 py-0.5 ${
              region === "ES" ? "bg-[#0284c7] text-white" : "text-slate-300"
            }`}
          >
            Amazon ES
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {mode === "chair" ? (
          <div>
            <label htmlFor="chair-select" className="block text-[11px] font-bold uppercase tracking-wider text-[#38bdf8]">
              Office Chair Brand / Model
            </label>
            <select
              id="chair-select"
              value={chairId}
              onChange={(e) => setChairId(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/20 bg-[#091926] px-3.5 py-2.5 text-sm font-semibold text-white focus:border-[#fbbf24] focus:outline-none"
            >
              {CHAIR_MODELS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.brand} — {c.model}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div>
            <label htmlFor="stem-select" className="block text-[11px] font-bold uppercase tracking-wider text-[#38bdf8]">
              Anchorage &amp; Stem Measurement
            </label>
            <select
              id="stem-select"
              value={manualStem}
              onChange={(e) => setManualStem(e.target.value as ManualStemOption)}
              className="mt-1.5 w-full rounded-xl border border-white/20 bg-[#091926] px-3.5 py-2.5 text-sm font-semibold text-white focus:border-[#fbbf24] focus:outline-none"
            >
              {(Object.keys(MANUAL_STEMS) as ManualStemOption[]).map((k) => (
                <option key={k} value={k}>
                  {MANUAL_STEMS[k].label}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label htmlFor="floor-select" className="block text-[11px] font-bold uppercase tracking-wider text-[#38bdf8]">
            Floor Surface
          </label>
          <select
            id="floor-select"
            value={floor}
            onChange={(e) => setFloor(e.target.value as FloorSurface)}
            className="mt-1.5 w-full rounded-xl border border-white/20 bg-[#091926] px-3.5 py-2.5 text-sm font-semibold text-white focus:border-[#fbbf24] focus:outline-none"
          >
            {(Object.keys(FLOOR_LABELS) as FloorSurface[]).map((k) => (
              <option key={k} value={k}>
                {FLOOR_LABELS[k].label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="wheel-select" className="block text-[11px] font-bold uppercase tracking-wider text-[#38bdf8]">
            Target Wheel Diameter &amp; Style
          </label>
          <select
            id="wheel-select"
            value={targetWheelId}
            onChange={(e) => setTargetWheelId(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/20 bg-[#091926] px-3.5 py-2.5 text-sm font-semibold text-white focus:border-[#fbbf24] focus:outline-none"
          >
            {REPLACEMENT_WHEEL_OPTIONS.map((w) => (
              <option key={w.id} value={w.id}>
                {w.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {mode === "manual" && (
        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-300">
          <span className="font-bold text-slate-200">Current OEM Wheel Diameter:</span>
          {[50, 60, 65].map((mm) => (
            <button
              key={mm}
              type="button"
              onClick={() => setCurrentWheelMm(mm)}
              className={`rounded-full px-3 py-1 font-mono text-xs font-bold transition ${
                currentWheelMm === mm
                  ? "bg-[#10b981] text-[#091926]"
                  : "border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
              }`}
            >
              {mm} mm ({(mm / 25.4).toFixed(1)}&quot;)
            </button>
          ))}
        </div>
      )}

      {/* Live Engineering Output Panel */}
      <div className="mt-5 grid gap-4 rounded-2xl border border-white/12 bg-[#071522] p-4 sm:p-5 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#10b981]/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#6ee7b7]">
              VERIFIED STEM MATCH
            </span>
            <span className="font-mono text-xs font-bold text-[#fbbf24]">{activeStemLabel}</span>
          </div>

          <p className="text-xs leading-relaxed text-slate-200">
            <strong className="text-white">Floor Tread Guidance:</strong> {FLOOR_LABELS[floor].treadTip}{" "}
            Selected wheel: <span className="text-[#38bdf8]">{selectedReplacement.treadMaterial}</span>{" "}
            ({selectedReplacement.shoreHardness}).
          </p>

          <div className="rounded-xl border border-[#f59e0b]/35 bg-[#f59e0b]/10 px-3.5 py-2.5 text-xs text-[#fde68a]">
            <strong>Fit &amp; Mismatch Alert:</strong> {activeWarning}
          </div>
        </div>

        {/* Seat-Height Delta Readout + Action Buttons */}
        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/5 p-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                Seat-Height Change (ΔH)
              </span>
              <span className="font-mono text-xs text-slate-300">
                {activeOemMountHeightMm} mm → {selectedReplacement.mountHeightMm} mm
              </span>
            </div>
            <div
              className={`mt-1 font-mono text-2xl font-extrabold ${
                deltaMm >= 18
                  ? "text-[#fbbf24]"
                  : deltaMm <= -10
                  ? "text-[#38bdf8]"
                  : "text-[#34d399]"
              }`}
            >
              {deltaSign}
              {deltaInches.toFixed(2)} in ({deltaSign}
              {deltaMm} mm)
            </div>
            <p className="mt-1.5 text-[11px] leading-snug text-slate-300">{ergonomicAlert}</p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={amazonHref}
              target="_blank"
              rel="nofollow sponsored"
              data-magnetic
              className="btn btn-amazon shine flex-1 py-2.5 text-xs"
            >
              Shop Compatible Set ({region === "ES" ? AMAZON_TAG_ES : AMAZON_TAG_US}) →
            </a>
            <Link
              href={`/${guideSlug}/`}
              className="rounded-full border border-white/25 px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-white/10"
            >
              Read Guide
            </Link>
            <button
              type="button"
              onClick={() =>
                openChat(
                  `Help me verify casters for ${
                    mode === "chair" ? `${selectedChair.brand} ${selectedChair.model}` : MANUAL_STEMS[manualStem].label
                  } on ${FLOOR_LABELS[floor].label} (${selectedReplacement.label}).`
                )
              }
              className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-[#bae6fd] hover:bg-white/10"
            >
              Unsure about your stem? Ask Caster AI →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
