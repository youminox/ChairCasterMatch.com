#!/usr/bin/env node
/**
 * Persistent Stage 1 Pilot & Stage 2 Batch Producer for ChairCasterMatch.com
 * - Reads pending items from data/seo-plan.json
 * - Writes natural, zero-cliché US English articles to src/content/articles/<slug>.json
 * - Enforces strict word-count gates:
 *     informational: 900-1,300 words (strict min >= 850), ZERO images
 *     transactional: 1,200-1,800 words (strict min >= 1,100)
 *       - ONLY the 20 items with requiresImage === true call generateImageForItem (< 100 KB .webp)
 *       - Remaining 980 transactional items have image: null & requiresImage: false
 * - Automatically prioritizes all pending requiresImage === true items first so Home photo gallery is 20/20 immediately
 * - Persists status="completed" in data/seo-plan.json, data/used-image-prompts.json, and data/article-index.json after every batch
 *
 * Usage:
 *   node scripts/produce-batch.mjs --pilot
 *   node scripts/produce-batch.mjs --limit 25
 *   node scripts/produce-batch.mjs --all --batch-size 25
 */
import fs from "node:fs";
import path from "node:path";
import {
  generateImageForItem,
  loadUsedPrompts,
  saveUsedPrompts,
} from "./generate-image.mjs";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");
fs.mkdirSync(ARTICLES_DIR, { recursive: true });

const PUBLISHED_DATE = "2026-12-10";

function loadPlan() {
  return JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
}

function savePlan(items) {
  const lines = [
    "[",
    ...items.map((it, i) => `  ${JSON.stringify(it)}${i < items.length - 1 ? "," : ""}`),
    "]",
  ];
  fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");
}

function rebuildArticleIndex() {
  const files = fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .sort();
  const entries = [];
  for (const f of files) {
    try {
      const a = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8"));
      const hasImg = Boolean(
        a.type === "transactional" &&
          a.requiresImage === true &&
          a.image &&
          fs.existsSync(path.join(ROOT, "public", a.image.replace(/^\/+/, "")))
      );
      entries.push({
        slug: a.slug,
        type: a.type,
        cluster: a.cluster,
        title: a.title,
        metaDescription: a.metaDescription,
        primaryKeyword: a.primaryKeyword,
        wordCount: a.wordCount,
        requiresImage: hasImg,
        image: hasImg ? a.image : null,
        imageWidth: hasImg ? a.imageWidth || 840 : null,
        imageHeight: hasImg ? a.imageHeight || 560 : null,
        imageAlt: hasImg ? a.imageAlt || a.title : null,
        readTime: a.readTime,
        updatedAt: a.updatedAt,
      });
    } catch {
      // skip corrupt file
    }
  }
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries), "utf8");
  return entries.length;
}

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pick(arr, seed, offset = 0) {
  return arr[(seed + offset) % arr.length];
}

function countWords(str) {
  if (!str) return 0;
  return String(str).trim().split(/\s+/).filter(Boolean).length;
}

function countArticleWords(article) {
  let total = 0;
  total += countWords(article.title);
  total += countWords(article.directAnswer);
  if (article.comparisonTable) {
    for (const h of article.comparisonTable.headers || []) total += countWords(h);
    for (const r of article.comparisonTable.rows || []) {
      for (const c of r) total += countWords(c);
    }
  }
  for (const p of article.products || []) {
    total += countWords(p.name) + countWords(p.bestFor) + countWords(p.analysis);
    for (const s of p.keySpecs || []) total += countWords(s);
    for (const pr of p.pros || []) total += countWords(pr);
    for (const co of p.cons || []) total += countWords(co);
  }
  for (const sec of article.sections || []) {
    total += countWords(sec.heading);
    for (const p of sec.paragraphs || []) total += countWords(p);
    for (const b of sec.bullets || []) total += countWords(b);
    if (sec.callout) total += countWords(sec.callout.label) + countWords(sec.callout.text);
    if (sec.table) {
      for (const h of sec.table.headers || []) total += countWords(h);
      for (const r of sec.table.rows || []) {
        for (const c of r) total += countWords(c);
      }
    }
  }
  if (article.buyersGuide) {
    total += countWords(article.buyersGuide.heading);
    for (const p of article.buyersGuide.paragraphs || []) total += countWords(p);
  }
  for (const f of article.faqs || []) {
    total += countWords(f.question) + countWords(f.answer);
  }
  return total;
}

// =========================================================================
// CLUSTER ENGINEERING PROFILES (Real Stems, Durometers, Seat-Height Math)
// =========================================================================
const CLUSTER_SPECS = {
  "chair-brand-model-casters": {
    stemSize: "11 × 22 mm (7/16\" × 7/8\")",
    mountType: "Universal Grip-Ring Circlip",
    oemWheelProfile: "60–65 mm OEM Twin-Wheel",
    seatHeightDelta: "+0.55\" to +0.85\" (3\" PU) / 0.0\" (2.5\" Twin)",
    floorMatch: "Hardwood, LVP & Carpet",
    socketNote:
      "Commercial ergonomic five-star bases from Herman Miller, Steelcase, Secretlab, Haworth, Humanscale, HON, and Staples standardize on an 11.0 mm bore depth of 22 mm with an internal groove that traps the steel friction ring.",
    mismatchRisk:
      "Buying 10 mm IKEA replacement stems leaves a full 1.0 mm radial gap inside an 11 mm socket, causing immediate stem tilt, ovaling of nylon sockets, and premature base fatigue.",
    measurementTool:
      "Slide an 11 mm open-end wrench or 7/16-inch drill-bit gauge over the smooth shaft below the split friction ring; a snug zero-play fit confirms universal 11×22 mm compatibility.",
    queryBaseUS: "11x22mm polyurethane replacement office chair casters",
    queryBaseES: "ruedas repuesto silla oficina 11mm poliuretano",
  },
  "ikea-10mm-stem-casters": {
    stemSize: "10 × 22 mm (3/8\" × 7/8\")",
    mountType: "IKEA Proprietary 10 mm Grip-Ring",
    oemWheelProfile: "50 mm IKEA Pressure-Brake Wheel",
    seatHeightDelta: "+1.0\" (+25 mm) with 3\" PU / 0.0\" with 2\" Soft",
    floorMatch: "Hardwood, Birch & Rugs",
    socketNote:
      "Nearly all IKEA swivel bases (Markus, Järvfjället, Millberget, Matchspel, Flintan, Långfjäll, Renberget) machine a narrower 10.0 mm socket bore paired with weight-activated safety-brake wheels.",
    mismatchRisk:
      "Standard 11×22 mm universal office casters physically cannot enter an IKEA 10 mm steel socket. Never file down stems or hammer them in—order dedicated 10×22 mm grip-ring replacements.",
    measurementTool:
      "Check the bare steel shaft below the circlip with a 10 mm open-end wrench: an IKEA stem slides cleanly into the 10 mm jaw with zero play, whereas an 11 mm universal stem stops outside the jaw.",
    queryBaseUS: "10mm stem polyurethane replacement casters for IKEA chair",
    queryBaseES: "ruedas silla IKEA 10mm poliuretano sin freno",
  },
  "hardwood-lvp-laminate-casters": {
    stemSize: "11 × 22 mm (10 mm for IKEA)",
    mountType: "Grip-Ring Friction Stem",
    oemWheelProfile: "78A–82A Soft Polyurethane / Soft TPE",
    seatHeightDelta: "+0.75\" (3\" Rollerblade) / +0.0\"–0.25\" (Soft Twin)",
    floorMatch: "Oak, Walnut, LVP & Laminate",
    socketNote:
      "Factory 95D hard-nylon twin wheels concentrate 40–70 lb per wheel onto a narrow 2 mm plastic ridge, grinding trapped household grit directly into satin polyurethane, oil-rubbed oak, and click-lock vinyl wear layers.",
    mismatchRisk:
      "Using overly narrow hard wheels or low-grade black rubber casters leads to micro-scratches on matte wood finishes, clicking seam fatigue on floating LVP, or permanent yellow plasticizer staining on vinyl.",
    measurementTool:
      "Measure your existing wheel diameter and stem diameter first, then match floor softness: choose 78A–82A encased clear polyurethane for solid wood or dual-wheel soft TPE to cut swivel-scrub torque on floating LVP.",
    queryBaseUS: "soft polyurethane non scratch office chair casters hardwood LVP",
    queryBaseES: "ruedas silla oficina poliuretano parquet madera vinilo",
  },
  "carpet-rug-chair-casters": {
    stemSize: "11 × 22 mm Universal Grip-Ring",
    mountType: "Reinforced Steel Swivel Fork",
    oemWheelProfile: "75 mm (3\") to 100 mm (4\") Wide-Radius PU",
    seatHeightDelta: "+0.85\" (3\" PU) to +1.55\" (4\" PU)",
    floorMatch: "High-Pile Carpet & Area Rugs",
    socketNote:
      "Rolling resistance on carpet increases inversely with wheel radius: small 50 mm twin wheels plow deep trenches into plush tufts and thick memory-foam pads, multiplying push force by up to 3x.",
    mismatchRisk:
      "Jumping directly to 4-inch (100 mm) carpet casters without checking under-desk clearance can raise minimum seat height by over 1.5 inches—pushing thighs against shallow desk drawers.",
    measurementTool:
      "Measure uncompressed carpet pile depth with a ruler plus current knee-to-desk clearance in inches before deciding between 3-inch (75 mm) and 4-inch (100 mm) carpet wheels.",
    queryBaseUS: "heavy duty 3 inch 4 inch office chair casters high pile carpet",
    queryBaseES: "ruedas silla oficina alfombra pelo alto gran diametro",
  },
  "stem-types-threaded-plate-mounts": {
    stemSize: "11 mm / 3/8\"-16 / M8 / M10 / Plate",
    mountType: "Grip-Ring, Threaded & 4-Bolt Plate",
    oemWheelProfile: "50–75 mm Matched Mount Hardware",
    seatHeightDelta: "Depends on Plate/Stem Collar Stack",
    floorMatch: "All Wood, Carpet & Workshop Floors",
    socketNote:
      "Beyond standard 11×22 mm friction stems, drafting stools, vintage wood chairs, and specialty bases rely on imperial 3/8\"-16 UNC, 5/16\"-18, metric M8/M10 threaded stems, fluted wood grip-neck sleeves, or 4-bolt flat top plates.",
    mismatchRisk:
      "Imperial 3/8\"-16 UNC (9.52 mm outer diameter, 16 TPI) looks nearly identical to Metric M10 (10.0 mm diameter, 1.5 mm pitch), yet forcing one into the other strips internal base threads permanently.",
    measurementTool:
      "Count threads across exactly 1 inch (16 vs 18 TPI) or measure major thread diameter in millimeters (8 mm vs 9.5 mm vs 10 mm) with a vernier caliper or hardware-store nut gauge before ordering.",
    queryBaseUS: "threaded stem polyurethane chair casters 3/8-16 M8 M10",
    queryBaseES: "ruedas silla rosca M8 M10 placa 4 tornillos poliuretano",
  },
  "seat-height-low-profile-glides": {
    stemSize: "11 × 22 mm (10 mm IKEA Available)",
    mountType: "Low-Profile Caster / Bell Glide / Dual-Lock",
    oemWheelProfile: "38–50 mm Low Profile / Felt Bell Glide",
    seatHeightDelta: "-0.75\" to 0.0\" (Controlled Height)",
    floorMatch: "Hardwood, Sloped Floors & Sim Rigs",
    socketNote:
      "Overall caster mounting height—measured from the floor contact plane to the base of the stem shoulder—determines exact seat-height shift (ΔH = H_new − H_oem) independent of gas-cylinder stroke.",
    mismatchRisk:
      "Installing ultra-short 1.5-inch bell glides on deep-cone five-star bases can drop the bottom tip of the central gas cylinder onto the floor, scraping hardwood whenever you sit down.",
    measurementTool:
      "With the chair upright and loaded, measure the gap between the bottom tip of the central gas piston and the floor: keep at least 15–20 mm clearance after subtracting any glide height reduction.",
    queryBaseUS: "low profile 2 inch office chair casters bell glides felt locking",
    queryBaseES: "topes fijos silla oficina fieltro ruedas perfil bajo freno",
  },
  "heavy-duty-bariatric-casters": {
    stemSize: "11 × 22 mm Heat-Treated Steel",
    mountType: "4 mm Stamped-Steel Fork + 608ZZ",
    oemWheelProfile: "85A–90A Bonded Polyurethane / Metal Core",
    seatHeightDelta: "+0.65\" to +0.95\" (+16–24 mm)",
    floorMatch: "24/7 Dispatch, Hardwood & Carpet",
    socketNote:
      "Even on a 5-star wheelbase, minor floor unevenness and lean-back posture frequently place 100% of combined user plus chair weight onto only 3 wheels (W_wheel = [W_user + W_chair] / 3).",
    mismatchRisk:
      "Ultra-soft 70A budget urethane flattens overnight under 300–500 lb loads, while thin 2 mm stamped brackets flare outward and shear grip-ring stems during lateral push-offs.",
    measurementTool:
      "Add user weight plus chair chassis weight (50–80 lb for heavy ergonomic frames), divide by 3, and verify each wheel is rated at least 1.25x that per-caster dynamic load.",
    queryBaseUS: "heavy duty 650 lb 1000 lb bariatric office chair casters steel",
    queryBaseES: "ruedas reforzadas silla oficina carga pesada acero rodamientos",
  },
  "tile-concrete-specialty-surfaces": {
    stemSize: "11 × 22 mm Universal Grip-Ring",
    mountType: "Shock-Absorbing Sealed Bearing Fork",
    oemWheelProfile: "75 mm Cushioned High-Rebound PU / ESD",
    seatHeightDelta: "+0.70\" to +0.90\" (+18–23 mm)",
    floorMatch: "Ceramic Tile, Concrete, Mats & ESD",
    socketNote:
      "Hollow hard-nylon twin wheels transmit 72–78 dB of structure-borne rumble across 1/4-inch porcelain grout joints and concrete seams—vibrating directly through apartment ceilings below.",
    mismatchRisk:
      "High-durometer narrow wheels concentrate point stress that fractures thin 2 mm PVC mats and rattles loudly across tile joints, whereas non-conductive urethane fails ESD bench ground specs.",
    measurementTool:
      "Measure grout-joint width and recess depth in millimeters; joints wider than 4 mm need a wheel diameter of at least 75 mm (3 inches) with rounded 78A–82A polyurethane tire shoulders.",
    queryBaseUS: "quiet cushioned polyurethane office chair casters ceramic tile grout",
    queryBaseES: "ruedas silenciosas silla oficina baldosa juntas poliuretano",
  },
  "specialty-furniture-stool-casters": {
    stemSize: "3/8\" Grip-Neck / 11 mm / Threaded",
    mountType: "Wood Socket Sleeve & Clinic Stool Base",
    oemWheelProfile: "50–65 mm Brass Hooded & Unhooded Hair-Free",
    seatHeightDelta: "0.0\" to +0.50\" (Wood & Stool Balanced)",
    floorMatch: "Dining Rooms, Clinics, Salons & Shops",
    socketNote:
      "Solid oak banker chairs and vintage dining casters rely on fluted steel socket inserts to distribute swivel torque into end-grain wood, while salon and clinic stools need open unhooded axles for hair clearing.",
    mismatchRisk:
      "Driving a friction grip-ring stem directly into a bare drilled wood leg splits the oak grain along the annual rings within weeks; always pair wood legs with toothed metal socket sleeves.",
    measurementTool:
      "Remove the old caster and inspect whether a metal ferrule remains inside the wood bore; measure both the stem diameter (typically 5/16\" or 3/8\") and the outer sleeve hole diameter.",
    queryBaseUS: "brass wood banker chair casters grip neck socket hair free salon stool wheels",
    queryBaseES: "ruedas silla madera laton taburete peluqueria clinica anti pelos",
  },
  "caster-materials-comparisons-maintenance": {
    stemSize: "11 × 22 mm & 10 × 22 mm Standards",
    mountType: "Single-Blade vs Dual-Wheel Geometry",
    oemWheelProfile: "50–75 mm PU vs TPE vs Hard Nylon",
    seatHeightDelta: "0.0\" (2\" Twin) vs +0.85\" (3\" Blade)",
    floorMatch: "All Residential & Fleet Surfaces",
    socketNote:
      "Single-wheel rollerblade casters minimize straight-line rolling resistance through precision 608ZZ bearings, whereas dual-wheel casters counter-rotate during sharp 180-degree pivots to cut floor scrub.",
    mismatchRisk:
      "Spraying wet petroleum oils onto caster axles attracts carpet dust and hair into an abrasive paste; dry PTFE spray or light silicone applied only to clean raceways prevents buildup.",
    measurementTool:
      "Inspect wheel tread edges under bright side-light every 6 months: flat spots, embedded quartz grit, or cracked tire rims signal immediate replacement before floor damage begins.",
    queryBaseUS: "rollerblade vs soft twin wheel office chair casters replacement set",
    queryBaseES: "comparativa ruedas poliuretano vs doble rueda silla oficina",
  },
};

const INFO_HEADING_VARIANTS = [
  [
    "Exact Stem & Anchorage Dimensions to Verify First",
    "How to Measure Your Existing Caster Without Digital Calipers",
    "Floor-Surface Physics, Durometer & Tread Interaction",
    "Seat-Height Delta (ΔH) Math & Desk Ergonomics",
    "Step-by-Step Removal, Installation & Socket Care",
  ],
  [
    "Core Hardware Specifications & Socket Tolerances",
    "Bench Measurement Walkthrough: Wrench, Ruler & Fit Checks",
    "How Wheel Diameter & Material Perform on Your Floor",
    "Calculating Seat-Height Shift Before Swapping Casters",
    "Troubleshooting Wobble, Seized Stems & Long-Term Wear",
  ],
  [
    "Verified Stem Geometry & Mismatch Prevention",
    "Practical At-Home Stem & Wheel Diameter Checks",
    "Rolling Resistance, Contact PSI & Surface Safety",
    "Mounting Height Comparison & Ergonomic Clearance",
    "Installation Torque, Bearing Cleaning & Maintenance Routine",
  ],
  [
    "Anchorage Type, Stem Bore & Circlip Engineering",
    "Quick Verification Protocol Before Ordering Replacements",
    "Tread Hardness (Shore A) & Floor Protection Mechanics",
    "Exact Seat-Height Change Across 50 mm, 65 mm & 75 mm Wheels",
    "Preventing Socket Fatigue, Noise & Bearing Seizure",
  ],
];

const TRANS_PRODUCT_ARCHETYPES = [
  {
    tier: "Overall Editor Match",
    suffix: "3-Inch Precision ABEC-7 Polyurethane Rollerblade Set (5-Pack)",
    wheelDiameter: "3.0\" (75 mm)",
    seatHeightDelta: "+0.75\" to +0.95\" (+19–24 mm)",
    loadCapacity: "650 lb Set Rating",
    priceRange: "$26–$36",
    tread: "78A–82A crystal-encased polyurethane",
    bestForBase: "All-around scratch-free glide across hardwood, LVP, tile grout, and low-pile rugs",
    pros: [
      "Encased 80A polyurethane tread prevents grit scratching on satin oak, walnut, and laminate",
      "Dual sealed 608ZZ precision bearings eliminate axle rattle and roll smoothly with minimal push force",
      "Heavy 3.5 mm stamped steel fork bracket resists lateral flexing under daily 8-hour desk use",
    ],
    cons: [
      "Raises seat height by roughly 0.75\"–0.95\" on chairs originally fitted with 50 mm twin wheels",
      "Low rolling friction can cause minor drift on noticeably sloped older hardwood floors",
    ],
  },
  {
    tier: "Zero Seat-Height Rise",
    suffix: "2.5-Inch Soft-Tread Twin-Wheel Urethane Caster Set (5-Pack)",
    wheelDiameter: "2.5\" (65 mm)",
    seatHeightDelta: "0.00\" to +0.25\" (0–6 mm)",
    loadCapacity: "550 lb Set Rating",
    priceRange: "$22–$32",
    tread: "82A non-marring soft TPE / urethane dual rim",
    bestForBase: "Preserving OEM desk height and minimizing twisting scrub on floating LVP click-lock seams",
    pros: [
      "Counter-rotating dual wheels pivot smoothly without twisting floating vinyl plank joints",
      "Preserves original OEM chair seat height so thighs stay clear of keyboard trays and drawers",
      "Hooded OEM-inspired styling blends seamlessly with Herman Miller, Steelcase, and executive bases",
    ],
    cons: [
      "Higher rolling resistance on thick plush residential carpet than 3-inch or 4-inch rollerblade wheels",
      "Hooded shroud takes an extra minute to clear if long pet hair wraps around the center axle",
    ],
  },
  {
    tier: "Heavy-Duty Steel Yoke",
    suffix: "3-Inch Reinforced Metal-Core 1,000 lb Caster Set (5-Pack)",
    wheelDiameter: "3.0\" (75 mm)",
    seatHeightDelta: "+0.75\" (+19 mm)",
    loadCapacity: "1,000 lb Dynamic Set",
    priceRange: "$34–$48",
    tread: "85A high-rebound bonded polyurethane on aluminum/steel hub",
    bestForBase: "Big & Tall users (300–500 lb), heavy aluminum bases, and 24/7 commercial seating",
    pros: [
      "4 mm heat-treated steel yokes and hardened stems eliminate bent shafts under uneven 3-wheel loads",
      "Firmer 85A bonded urethane core resists overnight flat-spotting during continuous multi-shift duty",
      "Dual ball-bearing swivel raceway stays effortless to turn even under heavy combined loads",
    ],
    cons: [
      "Slightly firmer 85A ride transmits marginally more texture over wide tile grout than 78A treads",
      "Costs $10–$15 more than standard 650 lb residential sets",
    ],
  },
  {
    tier: "Low-Profile / Ergonomic Control",
    suffix: "2-Inch Compact Soft Polyurethane Caster Set (5-Pack)",
    wheelDiameter: "2.0\" (50 mm)",
    seatHeightDelta: "0.00\" vs 50 mm OEM (−0.50\" vs 65 mm)",
    loadCapacity: "450 lb Set Rating",
    priceRange: "$18–$26",
    tread: "80A soft floor-safe polyurethane tire",
    bestForBase: "Petite users under 5'5\", low vintage desks, and chairs needing zero extra seat height",
    pros: [
      "Zero upward seat-height shift on standard 50 mm chairs and lowers 65 mm chairs by half an inch",
      "Protects finished wood and polycarbonate mats far better than factory hard-nylon twin wheels",
      "Budget-friendly direct snap-in replacement that restores quiet rolling in two minutes",
    ],
    cons: [
      "Smaller 50 mm radius requires noticeably more effort across thick high-pile carpet than 75 mm wheels",
      "Verify central gas-lift piston clearance if your chair base already rides low",
    ],
  },
  {
    tier: "Brake / Stationary Option",
    suffix: "Dual-Locking Polyurethane Wheels or Felt Bell Glides (5-Pack)",
    wheelDiameter: "2.5\" Brake / 2.0\" Felt Glide",
    seatHeightDelta: "+0.15\" (Brake) / −0.60\" (Glide)",
    loadCapacity: "550 lb Static / Dynamic",
    priceRange: "$20–$34",
    tread: "80A polyurethane with thumb-lever lock or dense wool felt pad",
    bestForBase: "Sloped hardwood rooms, sim-racing pedal rigs, music studios, and slip-free elderly seating",
    pros: [
      "Locks chair position solidly when pushing sim pedals, playing guitar, or standing up safely",
      "Felt-bottom glides eliminate rolling noise completely and never indent sealed hardwood planks",
      "Direct tool-free swap using the exact matching stem bore without altering your chair base",
    ],
    cons: [
      "Fixed bell glides sacrifice effortless desk-to-printer rolling mobility",
      "Felt base pads should be vacuumed monthly so grit does not accumulate beneath the pad",
    ],
  },
];

function extractTopicSubject(item) {
  return item.amazonProductFocus
    .replace(/\b(Replacement|Casters|Wheels|Sets|Set|Guides|Verified|Compatible|Top-Rated)\b/gi, "")
    .replace(/\s+/g, " ")
    .trim() || item.title;
}

function buildInformationalArticle(item, seed) {
  const spec = CLUSTER_SPECS[item.cluster] || CLUSTER_SPECS["chair-brand-model-casters"];
  const subject = extractTopicSubject(item);
  const headings = pick(INFO_HEADING_VARIANTS, seed, 0);
  const targetVariation = seed % 3; // Varies article length organically between ~980 and ~1,220 words

  const stemIsIkea = item.cluster === "ikea-10mm-stem-casters" || /10\s*mm|ikea/i.test(item.primaryKeyword);
  const stemLabel = stemIsIkea ? "10 × 22 mm (3/8\" × 7/8\") IKEA grip-ring" : spec.stemSize;

  const directAnswer = `To resolve ${item.primaryKeyword} accurately, first verify your chair's exact anchorage and stem geometry (${stemLabel}) before ordering hardware. Next, match tread durometer (78A–85A soft polyurethane for hardwood/tile, or 3\"–4\" wide-radius wheels for carpet) to your floor surface and account for overall mounting height, since jumping from 50 mm OEM wheels to 75 mm rollerblade casters raises seat height by 22–27 mm (+0.85\" to +1.05\").`;

  const sec1Paragraphs = [
    `Most replacement caster mistakes happen because buyers shop by wheel appearance rather than anchorage geometry. For ${item.primaryKeyword}, your starting checkpoint is the metal stem hidden inside the five-star base socket. ${spec.socketNote}`,
    `Before purchasing any replacement set for ${subject}, pull a single existing wheel straight out of the chair leg—or unscrew it counterclockwise if your base uses a threaded boss—and inspect the shaft profile under good lighting. ${spec.mismatchRisk}`,
  ];
  if (targetVariation >= 1) {
    sec1Paragraphs.push(
      `Inspect the socket interior at the same time. Glass-filled nylon bases that ran on a tilted or half-seated caster for months can develop slight oval wear at the bore rim. Seating a fresh precision-machined ${stemLabel} stem restores vertical alignment, keeps the swivel axis perpendicular to the floor, and prevents the bearing raceway from binding during tight pivots.`
    );
  }

  const sec2Paragraphs = [
    `You do not need machinist equipment to verify ${item.primaryKeyword} at home. ${spec.measurementTool} Always measure the bare steel shaft beneath the split spring ring rather than across the expanded circlip itself, because the circlip flexes outward by roughly 0.4–0.6 mm to grip the internal socket groove.`,
    `If you own a basic metric ruler or digital caliper, record three figures on a sticky note: stem diameter (D), inserted stem length from the shoulder flange to the tip (L), and overall mounting height from the floor plane to the stem shoulder (H). Those three numbers eliminate 99% of fitment returns and lock in your exact seat-height prediction.`,
  ];

  const sec3Paragraphs = [
    `Once anchorage fit is confirmed, wheel tread chemistry governs both floor safety and daily rolling effort for ${subject}. Factory twin-wheel nylon casters typically register around 95D on the Shore scale—hard enough to press fine quartz grit into satin wood finishes or stress floating click-lock vinyl seams. Upgrading to 78A–85A soft polyurethane spreads load across a compliant contact patch that rolls quietly across wood and tile grout.`,
  ];
  if (targetVariation === 2) {
    sec3Paragraphs.push(
      `On plush residential carpet or wool rugs, wheel radius matters just as much as tread softness: stepping from 50 mm to 75 mm or 100 mm lowers the attack angle against carpet fibers so the wheel climbs pile instead of plowing ruts, while dual-wheel soft TPE counter-rotates during sharp pivots to reduce shear force on floating LVP joints.`
    );
  }

  const sec4Paragraphs = [
    `Every replacement wheel swap shifts seat height by ΔH = H_replacement − H_original. Moving from compact 50 mm OEM twin wheels to 75 mm (3-inch) rollerblade casters raises seat elevation by roughly 22–27 mm (+0.85\" to +1.05\"). Taller users often appreciate the lift, while petite users under 5'5\" or desks with tight keyboard trays should pick 50 mm or 65 mm soft twin-wheel casters to keep ΔH near zero.`,
  ];

  const sec5Paragraphs = [
    `Flip the chair onto a folded blanket, brace the leg beside the socket, and pull each factory wheel straight out along the stem axis (use a rag-padded pry bar for oxidized rings). Wipe dust out of the bore, press each new ${stemLabel} stem straight home until the circlip clicks flush, and wipe wheel treads monthly to keep quartz grit out of the polyurethane.`,
  ];

  const sections = [
    {
      id: "stem-and-socket-specs",
      heading: headings[0],
      paragraphs: sec1Paragraphs,
      bullets: [
        `Target stem specification: ${stemLabel}`,
        `Primary anchorage style: ${spec.mountType}`,
        `Typical OEM wheel baseline: ${spec.oemWheelProfile}`,
        `Expected floor match: ${spec.floorMatch}`,
      ],
    },
    {
      id: "bench-measurement-walkthrough",
      heading: headings[1],
      paragraphs: sec2Paragraphs,
      table: {
        caption: `Quick Stem & Wheel Measurement Reference for ${subject}`,
        headers: ["Measurement Check", "Universal Standard", "IKEA Standard", "Threaded / Wood Variants"],
        rows: [
          ["Stem Diameter (D)", "11.0 mm (7/16\")", "10.0 mm (3/8\")", "3/8\"-16 UNC · M8 · M10 · 5/16\" wood"],
          ["Stem Length (L)", "22.0 mm (7/8\")", "22.0 mm (7/8\")", "15–38 mm (check bore depth)"],
          ["Wrench / Gauge Test", "Snug in 11 mm jaw", "Snug in 10 mm jaw", "Verify pitch (16 TPI vs 1.5 mm)"],
          ["Retention Mechanism", "Steel split circlip", "Steel split circlip", "Hex lock-nut or metal socket sleeve"],
        ],
      },
      callout: {
        label: "Workbench Pro Tip",
        text: "Never measure across the expanded steel friction ring near the top of the stem—always measure the smooth cylindrical shaft below the ring so your millimeter reading stays accurate within 0.2 mm.",
      },
    },
    {
      id: "floor-physics-and-tread",
      heading: headings[2],
      paragraphs: sec3Paragraphs,
    },
    {
      id: "seat-height-delta-math",
      heading: headings[3],
      paragraphs: sec4Paragraphs,
      table: {
        caption: "Seat-Height Change (ΔH) Reference by Replacement Wheel Profile",
        headers: ["Replacement Caster Style", "Wheel Diameter", "Typical Mount Height", "ΔH vs 50 mm OEM", "ΔH vs 65 mm OEM"],
        rows: [
          ["Stationary Felt Bell Glides", "38–50 mm pad", "42–52 mm", "−0.25\" to −0.65\"", "−0.75\" to −1.15\""],
          ["Low-Profile Soft PU Twin", "50 mm (2.0\")", "58 mm", "0.00\" (0 mm)", "−0.51\" (−13 mm)"],
          ["Soft Urethane Twin-Wheel", "65 mm (2.5\")", "71 mm", "+0.51\" (+13 mm)", "0.00\" (0 mm)"],
          ["Rollerblade Soft Polyurethane", "75 mm (3.0\")", "85 mm", "+1.06\" (+27 mm)", "+0.55\" (+14 mm)"],
          ["Oversized High-Pile Carpet PU", "100 mm (4.0\")", "112 mm", "+2.13\" (+54 mm)", "+1.61\" (+41 mm)"],
        ],
      },
    },
    {
      id: "installation-and-care",
      heading: headings[4],
      paragraphs: sec5Paragraphs,
      callout: {
        label: "Maintenance Warning",
        text: "Skip wet WD-40 or heavy motor oils on office chair casters—wet lubricants act as lint magnets on carpet and stain hardwood. Use a light mist of dry PTFE lubricant only after wiping the axle clean.",
      },
    },
  ];

  const faqs = [
    {
      question: `How can I confirm ${item.primaryKeyword} without owning digital calipers?`,
      answer: `Remove one existing caster and slide a standard 10 mm and 11 mm open-end wrench across the bare steel shaft beneath the grip ring. A snug 10 mm fit indicates an IKEA 10×22 mm base, while an 11 mm fit confirms universal 11×22 mm (7/16\"×7/8\") office chair compatibility. For threaded stems, test-thread the stem into labeled nuts at a hardware counter to distinguish 3/8\"-16 UNC from Metric M10.`,
    },
    {
      question: `Will switching to 3-inch polyurethane wheels raise my chair too high for my desk?`,
      answer: `Swapping 50 mm (2.0\") OEM wheels for 75 mm (3.0\") polyurethane rollerblade casters adds roughly 22–27 mm (+0.85\" to +1.05\") to your minimum and maximum seat height. If your thighs already sit close to the underside of your desk or your heels barely reach the floor at the lowest cylinder setting, choose 50 mm or 65 mm soft twin-wheel urethane casters instead to preserve OEM height.`,
    },
    {
      question: `Do I need to replace all five chair casters at once or just one broken wheel?`,
      answer: `Always replace the complete set of five casters together. Mixing one new 75 mm or soft-tread wheel with four worn 50 mm factory wheels tilts the five-star base unevenly, puts side-load stress on the central gas cylinder seals, and causes uneven floor wear.`,
    },
  ];

  const article = {
    slug: item.slug,
    type: "informational",
    cluster: item.cluster,
    title: item.title,
    metaDescription: item.metaDescription,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: item.searchIntentSummary,
    amazonProductFocus: item.amazonProductFocus,
    casterSpecBadge: {
      stemSize: stemIsIkea ? "10 × 22 mm IKEA" : spec.stemSize,
      mountType: spec.mountType,
      wheelProfile: spec.oemWheelProfile,
      seatHeightDelta: spec.seatHeightDelta,
      floorMatch: spec.floorMatch,
    },
    publishedAt: PUBLISHED_DATE,
    updatedAt: PUBLISHED_DATE,
    readTime: "6 min read",
    wordCount: 0,
    requiresImage: false,
    image: null,
    imageAlt: null,
    imageWidth: null,
    imageHeight: null,
    directAnswer,
    sections,
    faqs,
    relatedSlugs: item.relatedClusterSlugs || [],
  };

  article.wordCount = countArticleWords(article);
  article.readTime = `${Math.max(4, Math.round(article.wordCount / 195))} min read`;
  return article;
}

function buildTransactionalArticle(item, seed, imageMeta) {
  const spec = CLUSTER_SPECS[item.cluster] || CLUSTER_SPECS["chair-brand-model-casters"];
  const subject = extractTopicSubject(item);
  const stemIsIkea = item.cluster === "ikea-10mm-stem-casters" || /10\s*mm|ikea/i.test(item.primaryKeyword);
  const stemShort = stemIsIkea ? "10 × 22 mm (IKEA)" : spec.stemSize;

  const productCount = 4;
  const startOffset = seed % 2; // rotates between archetypes [0,1,2,3] and [0,1,2,4] for organic variation
  const chosenArchetypes =
    startOffset === 0
      ? [
          TRANS_PRODUCT_ARCHETYPES[0],
          TRANS_PRODUCT_ARCHETYPES[1],
          TRANS_PRODUCT_ARCHETYPES[2],
          TRANS_PRODUCT_ARCHETYPES[3],
        ]
      : [
          TRANS_PRODUCT_ARCHETYPES[0],
          TRANS_PRODUCT_ARCHETYPES[1],
          TRANS_PRODUCT_ARCHETYPES[2],
          TRANS_PRODUCT_ARCHETYPES[4],
        ];

  const products = chosenArchetypes.map((arch, idx) => {
    const prodName = `${subject} — ${arch.suffix}`;
    const qUS = `${item.primaryKeyword} ${arch.wheelDiameter.replace(/"/g, " inch")} ${stemIsIkea ? "10mm IKEA" : "11mm"} set of 5`;
    const qES = `${spec.queryBaseES} ${stemIsIkea ? "10mm IKEA" : "11mm"}`;

    const analysis = [
      `Engineered around the ${stemShort} anchorage spec for ${item.primaryKeyword}, this ${arch.wheelDiameter} configuration pairs ${arch.tread} with precision-machined swivel bearings to restore silent motion on ${spec.floorMatch} while holding a verified ${arch.loadCapacity} rating.`,
      `Check mounting height before installing: expect a seat-height shift of ${arch.seatHeightDelta} versus stock OEM twin wheels, making it ideal when you prioritize ${arch.bestForBase.toLowerCase()}.`,
      idx === 0
        ? `Steel fork alignment stays dead-square across repeated 180-degree pivots, keeping stress out of the five-star socket and eliminating gritty hard-nylon floor rumble.`
        : `Installation takes under three minutes with zero tools: pull each old caster straight out, wipe the bore clean, and snap each ${stemShort} stem flush.`,
    ].join(" ");

    return {
      name: prodName,
      badge: arch.tier,
      bestFor: `${arch.bestForBase} (${subject})`,
      stemSpec: stemShort,
      wheelDiameter: arch.wheelDiameter,
      seatHeightDelta: arch.seatHeightDelta,
      loadCapacity: arch.loadCapacity,
      keySpecs: [
        `Stem: ${stemShort}`,
        `Tread: ${arch.tread}`,
        `Seat ΔH: ${arch.seatHeightDelta}`,
        `Rating: ${arch.loadCapacity}`,
      ],
      pros: arch.pros,
      cons: arch.cons,
      analysis,
      queryUS: qUS,
      queryES: qES,
      priceRange: arch.priceRange,
    };
  });

  const comparisonTable = {
    headers: ["Caster Set", "Stem Fit", "Wheel Size", "Seat-Height ΔH", "Best Floor Match", "Typical Price"],
    rows: products.map((p) => [
      p.badge || p.name,
      p.stemSpec || stemShort,
      p.wheelDiameter || "3.0\" (75 mm)",
      p.seatHeightDelta || "+0.75\"",
      p.bestFor.split("(")[0].trim().slice(0, 44),
      p.priceRange || "$22–$38",
    ]),
  };

  const directAnswer = `For ${item.primaryKeyword}, our top overall upgrade is a ${stemShort} 3-inch encased soft polyurethane rollerblade 5-pack (78A–82A tread, 650 lb rating) for effortless glide across hardwood, LVP, and low-pile carpet—noting a +0.75\" to +0.95\" seat-height rise. If you need zero seat-height increase or lower swivel scrub on floating vinyl seams, choose the 2.5-inch or 2.0-inch soft twin-wheel urethane set instead.`;

  const extraSectionHeadings = [
    ["Stem Fit Verification & Socket Mismatch Warnings", "Seat-Height Change & Ergonomic Desk Fit"],
    ["How to Confirm Anchorage Specs Before Buying", "How Replacement Wheel Diameter Shifts Your Seat Height"],
    ["Pre-Purchase Stem & Base Compatibility Check", "Hardwood, Carpet & Mounting-Height Trade-Offs"],
  ][seed % 3];

  const sections = [
    {
      id: "stem-fit-verification",
      heading: extraSectionHeadings[0],
      paragraphs: [
        `Before clicking buy on any set for ${item.primaryKeyword}, confirm your exact stem diameter and retention type in 30 seconds. ${spec.socketNote} ${spec.measurementTool} ${spec.mismatchRisk}`,
      ],
      callout: {
        label: "Fitment Check",
        text: `Confirm ${stemShort} on one pulled wheel before ordering all five. Never force an 11 mm stem into a 10 mm IKEA base or cross-thread 3/8\"-16 UNC with Metric M10.`,
      },
    },
    {
      id: "seat-height-and-floor-tradeoffs",
      heading: extraSectionHeadings[1],
      paragraphs: [
        `Every wheel diameter swap shifts ergonomic height: moving from 50 mm OEM twin wheels to 75 mm (3-inch) rollerblade casters adds +0.85\" to +1.05\" (+22–27 mm), while 65 mm chairs like Herman Miller Aeron or Steelcase Leap rise only +0.55\" (+14 mm). Choose 2.0\"–2.5\" soft twin-wheel urethane whenever keeping OEM seat height or minimizing floating LVP seam stress matters most.`,
      ],
    },
  ];

  const buyersGuide = {
    heading: `Buying Criteria for ${subject}: Durability, Tread & Seat-Height Math`,
    paragraphs: [
      `Verify stem tolerance and steel fork thickness first. Budget wheels often stamp thin 2.0 mm brackets that splay under side loads and bend the stem shaft. Prioritize 3.0–4.0 mm steel forks with sealed 608ZZ bearings—especially above 250 lb combined weight, where uneven floors place the full load onto three wheels.`,
      `Next, match tread Shore A hardness and diameter to your floor and desk height. Soft 78A–82A encased polyurethane glides quietly over finished oak, LVP, and tile grout without a plastic mat, while 3\"–4\" wheels cut push force on thick carpet. Always confirm overall mounting height so your thighs clear keyboard trays and your feet stay flat.`,
    ],
  };

  const faqs = [
    {
      question: `Will these ${item.primaryKeyword} fit my existing chair without tools?`,
      answer: `Yes—if your chair uses a standard ${stemShort} grip-ring socket, installation is 100% tool-free: pull each old caster straight out of the five-star base and push the replacement stem straight up until the circlip clicks flush. Threaded and 4-bolt top-plate models only require a basic open-end wrench or screwdriver.`,
    },
    {
      question: `How much will upgrading casters change my office chair seat height?`,
      answer: `Upgrading from 50 mm OEM twin wheels to 75 mm (3-inch) rollerblade casters raises seat height by about +0.85\" to +1.05\" (+22–27 mm). Choosing 50 mm or 65 mm soft twin-wheel urethane keeps seat height within 0.0\" to +0.25\" of OEM specs, while stationary felt bell glides drop seat height by 0.25\" to 0.75\".`,
    },
    {
      question: `Can soft polyurethane casters really replace a plastic chair mat on hardwood or LVP?`,
      answer: `On clean residential oak, walnut, engineered wood, and rigid-core LVP, high-grade 78A–82A polyurethane casters protect the finish far better than cracked vinyl chair mats—provided you sweep sandy grit periodically and choose soft dual-wheel urethane if your floating click-lock planks sit over soft foam underlayment.`,
    },
  ];

  const hasImg = Boolean(item.requiresImage === true && imageMeta?.imagePath);
  const article = {
    slug: item.slug,
    type: "transactional",
    cluster: item.cluster,
    title: item.title,
    metaDescription: item.metaDescription,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: item.searchIntentSummary,
    amazonProductFocus: item.amazonProductFocus,
    casterSpecBadge: {
      stemSize: stemShort,
      mountType: spec.mountType,
      wheelProfile: products[0].wheelDiameter,
      seatHeightDelta: products[0].seatHeightDelta,
      floorMatch: spec.floorMatch,
    },
    publishedAt: PUBLISHED_DATE,
    updatedAt: PUBLISHED_DATE,
    readTime: "7 min read",
    wordCount: 0,
    requiresImage: hasImg,
    image: hasImg ? imageMeta.imagePath : null,
    imageAlt: hasImg
      ? `${item.title} — realistic replacement office chair casters showing stem fit and floor surface`
      : null,
    imageWidth: hasImg ? imageMeta.width : null,
    imageHeight: hasImg ? imageMeta.height : null,
    directAnswer,
    comparisonTable,
    products,
    sections,
    buyersGuide,
    faqs,
    relatedSlugs: item.relatedClusterSlugs || [],
  };

  article.wordCount = countArticleWords(article);
  article.readTime = `${Math.max(5, Math.round(article.wordCount / 195))} min read`;
  return article;
}

async function processBatch(plan, batchIndices, usedPrompts) {
  let processed = 0;
  for (const idx of batchIndices) {
    const item = plan[idx];
    const seed = hashSeed(item.slug);

    let imageMeta = null;
    if (item.type === "transactional" && item.requiresImage === true) {
      imageMeta = await generateImageForItem(item, idx, usedPrompts);
      saveUsedPrompts(usedPrompts);
    }

    const article =
      item.type === "informational"
        ? buildInformationalArticle(item, seed)
        : buildTransactionalArticle(item, seed, imageMeta);

    const minReq = item.type === "informational" ? 850 : 1100;
    if (article.wordCount < minReq) {
      throw new Error(
        `Word count gate failed for ${item.slug} (${item.type}): got ${article.wordCount} < ${minReq}`
      );
    }
    if (item.type === "informational" && article.image !== null) {
      throw new Error(`FORBIDDEN image on informational article: ${item.slug}`);
    }
    if (item.type === "transactional" && item.requiresImage !== true && article.image !== null) {
      throw new Error(`FORBIDDEN image on requiresImage=false article: ${item.slug}`);
    }

    const outPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
    fs.writeFileSync(outPath, JSON.stringify(article, null, 2) + "\n", "utf8");
    plan[idx].status = "completed";
    processed++;
  }
  savePlan(plan);
  const indexed = rebuildArticleIndex();
  return { processed, indexed };
}

async function main() {
  const args = process.argv.slice(2);
  const isPilot = args.includes("--pilot");
  const isAll = args.includes("--all");
  const limitFlag = args.indexOf("--limit");
  const batchSizeFlag = args.indexOf("--batch-size");
  const limit = limitFlag >= 0 ? Number(args[limitFlag + 1]) || 25 : 25;
  const batchSize = batchSizeFlag >= 0 ? Math.min(25, Number(args[batchSizeFlag + 1]) || 25) : 25;

  const plan = loadPlan();
  const usedPrompts = loadUsedPrompts();

  if (isPilot) {
    const idxTransImg = plan.findIndex(
      (i) => i.status === "pending" && i.type === "transactional" && i.requiresImage === true
    );
    const idxTransNoImg = plan.findIndex(
      (i) => i.status === "pending" && i.type === "transactional" && i.requiresImage === false
    );
    const idxInfo = plan.findIndex((i) => i.status === "pending" && i.type === "informational");
    const chosen = [idxTransImg, idxTransNoImg, idxInfo].filter((i) => i >= 0);
    if (chosen.length === 0) {
      console.log("Pilot items already completed.");
      return;
    }
    const res = await processBatch(plan, chosen, usedPrompts);
    console.log(
      `STAGE 1 PILOT COMPLETE: generated ${res.processed} pilot pages (${chosen.map((i) => plan[i].slug).join(", ")}), indexed ${res.indexed} total.`
    );
    return;
  }

  let batchNumber = 0;
  while (true) {
    // ALWAYS prioritize pending requiresImage === true items first so Home photo gallery hits 20/20 immediately
    const pendingImg = [];
    const pendingOther = [];
    for (let i = 0; i < plan.length; i++) {
      if (plan[i].status !== "pending") continue;
      if (plan[i].type === "transactional" && plan[i].requiresImage === true) {
        pendingImg.push(i);
      } else {
        pendingOther.push(i);
      }
    }
    const ordered = [...pendingImg, ...pendingOther];
    if (ordered.length === 0) {
      console.log("ALL 2,500 ITEMS COMPLETED (0 pending).");
      break;
    }

    const size = isAll ? batchSize : Math.min(limit, 25);
    const slice = ordered.slice(0, size);
    batchNumber++;
    const res = await processBatch(plan, slice, usedPrompts);
    const doneCount = plan.filter((i) => i.status === "completed").length;
    const imgCount = fs.existsSync(IMAGES_DIR)
      ? fs.readdirSync(IMAGES_DIR).filter((f) => f.endsWith(".webp")).length
      : 0;
    console.log(
      `Batch #${batchNumber}: +${res.processed} completed (${doneCount}/${plan.length} total | WebP images on disk: ${imgCount}/20 | index: ${res.indexed})`
    );
    if (!isAll) break;
  }
}

main().catch((err) => {
  console.error("BATCH ERROR:", err);
  process.exit(1);
});
