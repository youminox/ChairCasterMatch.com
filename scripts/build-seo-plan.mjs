#!/usr/bin/env node
/**
 * Builds data/seo-plan.json for ChairCasterMatch.com
 * Exact Totals:
 * - 1,000 Transactional articles (20 requiresImage:true + 980 requiresImage:false)
 * - 1,500 Informational articles (0 requiresImage:true)
 * - 2,500 Total unique 1-to-1 search intents, 0% cannibalization, 0 orphan pages
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

function slugify(s) {
  return s
    .toLowerCase()
    .replace(/['"`]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function fitTitle(raw) {
  const clean = raw.replace(/\s+/g, " ").trim();
  if (clean.length <= 64) return clean;
  return clean.slice(0, 61).replace(/\s+\S*$/, "").trim();
}

function fitMeta(raw) {
  const clean = raw.replace(/\s+/g, " ").trim();
  if (clean.length <= 156) return clean;
  return clean.slice(0, 153).replace(/\s+\S*$/, "").trim() + ".";
}

// =========================================================================
// 20 FLAGSHIP TRANSACTIONAL ARTICLES WITH requiresImage: true (2 PER CLUSTER)
// =========================================================================
const FLAGSHIP_20 = [
  // Cluster 1: chair-brand-model-casters
  {
    cluster: "chair-brand-model-casters",
    slug: "best-hardwood-casters-herman-miller-aeron",
    primaryKeyword: "best hardwood casters for herman miller aeron",
    secondaryKeywords: ["aeron 11mm polyurethane wheels", "herman miller aeron c7 vs rollerblade", "aeron hardwood floor protection", "aeron seat height change casters"],
    title: "Best Hardwood Casters for Herman Miller Aeron (11 mm Fit)",
    metaDescription: "Compare the best scratch-free 11x22 mm hardwood casters for Herman Miller Aeron Classic and Remastered, including rollerblade vs soft twin-wheel seat height ΔH.",
    amazonProductFocus: "Herman Miller Aeron 11x22 mm Hardwood Polyurethane Casters",
    uniqueVisualBrief: "Three-inch translucent soft polyurethane rollerblade casters mounted cleanly beneath a matte-black mesh ergonomic office chair on natural wide-plank white oak flooring",
  },
  {
    cluster: "chair-brand-model-casters",
    slug: "best-carpet-replacement-wheels-steelcase-leap-v2",
    primaryKeyword: "best carpet replacement wheels for steelcase leap v2",
    secondaryKeywords: ["steelcase leap v2 11mm stem casters", "leap v2 plush carpet casters", "steelcase chair wheel upgrade", "leap v2 seat height delta"],
    title: "Best Carpet Replacement Wheels for Steelcase Leap V2",
    metaDescription: "Side-by-side review of 11x22 mm heavy-duty replacement casters for Steelcase Leap V2 on low-pile and plush carpet without losing rolling ease or ergonomics.",
    amazonProductFocus: "Steelcase Leap V2 11x22 mm Carpet Replacement Casters",
    uniqueVisualBrief: "Heavy-duty oversized 3-inch polyurethane and dual-wheel replacement casters fitted on a polished aluminum five-star office chair base rolling cleanly across textured gray office carpet",
  },
  // Cluster 2: ikea-10mm-stem-casters
  {
    cluster: "ikea-10mm-stem-casters",
    slug: "best-10mm-hardwood-casters-ikea-markus",
    primaryKeyword: "best 10mm hardwood casters for ikea markus",
    secondaryKeywords: ["ikea markus 10x22mm replacement wheels", "ikea markus hardwood floor casters", "replace ikea markus locking wheels", "10mm stem polyurethane casters"],
    title: "Best 10 mm Hardwood Casters for IKEA Markus (No Wobble)",
    metaDescription: "Verified 10x22 mm grip-ring polyurethane casters built for IKEA Markus chairs on hardwood floors—ditch stiff factory brake wheels with exact seat-height math.",
    amazonProductFocus: "IKEA Markus 10x22 mm Grip-Ring Hardwood Polyurethane Casters",
    uniqueVisualBrief: "Precision 10x22 mm steel grip-ring stem polyurethane office chair wheels arranged beside a dark five-star metal chair base on Scandinavian pale birch hardwood planks",
  },
  {
    cluster: "ikea-10mm-stem-casters",
    slug: "best-non-locking-10mm-wheels-ikea-chair-carpet",
    primaryKeyword: "best non locking 10mm wheels for ikea chair on carpet",
    secondaryKeywords: ["ikea non locking replacement casters", "ikea 10mm carpet chair wheels", "bypass ikea pressure brake wheels", "ikea jarvfjallet carpet casters"],
    title: "Best Non-Locking 10 mm Wheels for IKEA Chairs on Carpet",
    metaDescription: "Replace stiff weight-activated IKEA locking casters with smooth free-rolling 10x22 mm wheels engineered for medium and high-pile carpet without a mat.",
    amazonProductFocus: "IKEA 10x22 mm Non-Locking Carpet Replacement Casters",
    uniqueVisualBrief: "Free-rolling 10 mm stem polyurethane chair casters gliding effortlessly across a cozy woven Scandinavian wool area rug beside a minimalist home desk",
  },
  // Cluster 3: hardwood-lvp-laminate-casters
  {
    cluster: "hardwood-lvp-laminate-casters",
    slug: "best-polyurethane-office-chair-wheels-hardwood-floors",
    primaryKeyword: "best polyurethane office chair wheels for hardwood floors",
    secondaryKeywords: ["non scratch polyurethane chair casters", "80a soft rollerblade office wheels", "oak floor safe desk chair casters", "no chair mat hardwood wheels"],
    title: "Best Polyurethane Office Chair Wheels for Hardwood Floors",
    metaDescription: "Compare 78A–82A encased polyurethane rollerblade and soft twin-wheel casters that protect solid oak, walnut, and engineered wood without a plastic chair mat.",
    amazonProductFocus: "Hardwood-Safe 80A Soft Polyurethane Office Chair Casters",
    uniqueVisualBrief: "Macro close-up of crystal-clear soft encased polyurethane caster wheels rolling smoothly across warm satin-finished natural walnut hardwood flooring",
  },
  {
    cluster: "hardwood-lvp-laminate-casters",
    slug: "best-soft-twin-wheel-casters-luxury-vinyl-plank",
    primaryKeyword: "best soft twin wheel casters for luxury vinyl plank",
    secondaryKeywords: ["lvp safe office chair casters", "click lock vinyl plank chair wheels", "soft urethane dual wheel casters", "zero seam stress lvp casters"],
    title: "Best Soft Twin-Wheel Casters for Luxury Vinyl Plank (LVP)",
    metaDescription: "Protect floating LVP click-lock joints from seam cracking and scuffing with low-scrub soft urethane twin-wheel casters—plus exact seat-height impact.",
    amazonProductFocus: "Soft Twin-Wheel Urethane Casters for LVP & Laminate",
    uniqueVisualBrief: "Matte-black dual-wheel soft gray urethane office chair casters resting cleanly on light-oak matte luxury vinyl plank click-lock flooring",
  },
  // Cluster 4: carpet-rug-chair-casters
  {
    cluster: "carpet-rug-chair-casters",
    slug: "best-office-chair-casters-high-pile-carpet-no-mat",
    primaryKeyword: "best office chair casters for high pile carpet without mat",
    secondaryKeywords: ["4 inch rollerblade carpet casters", "plush carpet desk chair wheels", "deep pile carpet chair casters", "no chair mat thick carpet wheels"],
    title: "Best Office Chair Casters for High-Pile Carpet (No Mat)",
    metaDescription: "Compare 3-inch and 4-inch large-radius casters built to glide over thick residential carpet and dense padding without a cracking plastic chair mat.",
    amazonProductFocus: "High-Pile Carpet 3-Inch & 4-Inch Office Chair Casters",
    uniqueVisualBrief: "Oversized 4-inch wide-radius polyurethane rollerblade chair casters positioned cleanly on thick plush residential beige high-pile carpet",
  },
  {
    cluster: "carpet-rug-chair-casters",
    slug: "best-area-rug-friendly-casters-low-rolling-resistance",
    primaryKeyword: "best area rug friendly office chair casters",
    secondaryKeywords: ["office chair wheels for wool area rugs", "rug edge climbing chair casters", "snag free berber rug casters", "low rolling resistance casters"],
    title: "Best Area Rug Friendly Chair Casters (Low Rolling Drag)",
    metaDescription: "Top smooth-swivel, snag-free replacement casters that climb low- and medium-pile wool area rug edges cleanly without bunching corners or fraying loops.",
    amazonProductFocus: "Area-Rug Friendly Smooth-Swivel Chair Casters",
    uniqueVisualBrief: "Precision ball-bearing polyurethane desk chair casters transitioning cleanly over the bound border of a textured woven wool area rug onto pale hardwood",
  },
  // Cluster 5: stem-types-threaded-plate-mounts
  {
    cluster: "stem-types-threaded-plate-mounts",
    slug: "best-universal-11mm-grip-ring-office-chair-casters",
    primaryKeyword: "best universal 11mm grip ring office chair casters",
    secondaryKeywords: ["7/16 x 7/8 grip ring stem casters", "universal 11x22mm replacement wheels", "circlip friction stem chair casters", "standard office chair caster set"],
    title: "Best Universal 11 mm Grip-Ring Office Chair Casters",
    metaDescription: "Compare the top universal 11x22 mm (7/16\"x7/8\") friction-ring office chair casters with verified circlip tolerances, ABEC-7 bearings, and seat-height tables.",
    amazonProductFocus: "Universal 11x22 mm Grip-Ring Office Chair Caster Sets",
    uniqueVisualBrief: "Clean workbench flat-lay of five universal 11x22 mm steel grip-ring polyurethane office chair casters arranged beside a stainless steel vernier caliper on an oak bench",
  },
  {
    cluster: "stem-types-threaded-plate-mounts",
    slug: "best-3-8-16-threaded-stem-chair-casters-hardwood",
    primaryKeyword: "best 3/8-16 threaded stem chair casters for hardwood",
    secondaryKeywords: ["3/8-16 unc screw in chair casters", "threaded stem polyurethane chair wheels", "hardwood safe threaded stool casters", "3/8 x 1 inch threaded caster set"],
    title: "Best 3/8\"-16 Threaded Stem Chair Casters for Hardwood",
    metaDescription: "Top 3/8\"-16 UNC x 1\" threaded polyurethane chair casters with hex lock-nuts for drafting stools, wood bases, and specialty office chairs on hardwood.",
    amazonProductFocus: "3/8-16 UNC Threaded Stem Polyurethane Chair Casters",
    uniqueVisualBrief: "Close-up studio-daylight arrangement of 3/8-16 UNC threaded-stem polyurethane chair casters with shiny hex lock-nuts on a tidy brushed oak workshop surface",
  },
  // Cluster 6: seat-height-low-profile-glides
  {
    cluster: "seat-height-low-profile-glides",
    slug: "best-low-profile-2-inch-soft-casters-no-seat-height-increase",
    primaryKeyword: "best low profile 2 inch soft casters no seat height increase",
    secondaryKeywords: ["50mm soft polyurethane office casters", "zero seat height rise chair wheels", "petite user low office chair casters", "short wheel replacement casters"],
    title: "Best Low-Profile 2-Inch Soft Casters (Zero Seat Rise)",
    metaDescription: "Upgrade to scratch-free soft polyurethane without raising your chair height: top 50 mm (2-inch) low-profile casters delivering 0 mm seat-height delta.",
    amazonProductFocus: "Low-Profile 2-Inch (50 mm) Soft Polyurethane Casters",
    uniqueVisualBrief: "Compact 2-inch matte-black low-profile soft-urethane twin-wheel office chair casters maintaining tight ergonomic clearance under a minimalist oak writing desk",
  },
  {
    cluster: "seat-height-low-profile-glides",
    slug: "best-stationary-bell-glides-office-chair-conversion",
    primaryKeyword: "best stationary bell glides for office chair conversion",
    secondaryKeywords: ["office chair fixed bell glides felt", "convert rolling chair to stationary", "11mm bell glides hardwood floor", "low profile chair glides seat height"],
    title: "Best Stationary Bell Glides for Office Chairs (Felt Pads)",
    metaDescription: "Convert any rolling office chair into a rock-steady stationary seat with 11 mm and 10 mm felt-bottom bell glides—complete with exact seat-height drop math.",
    amazonProductFocus: "Stationary Felt-Bottom Office Chair Bell Glides (Set of 5)",
    uniqueVisualBrief: "Matte-black low-profile stationary office chair bell glides fitted with thick gray wool felt base pads resting securely on polished oak hardwood flooring",
  },
  // Cluster 7: heavy-duty-bariatric-casters
  {
    cluster: "heavy-duty-bariatric-casters",
    slug: "best-heavy-duty-office-chair-casters-500-lb-capacity",
    primaryKeyword: "best heavy duty office chair casters 500 lb capacity",
    secondaryKeywords: ["big and tall 650 lb chair wheels", "steel yoke office chair casters", "heavy duty abec 7 polyurethane casters", "bariatric office chair wheel upgrade"],
    title: "Best Heavy-Duty Office Chair Casters (500–650 lb Rated)",
    metaDescription: "Compare steel-bracket, ABEC-7 bearing heavy-duty casters rated for 500 to 650+ lb dynamic loads without bent stems, fork spread, or overnight flat-spotting.",
    amazonProductFocus: "Heavy-Duty 500–650 lb Steel-Yoke Chair Casters",
    uniqueVisualBrief: "Thick stamped-steel bracket heavy-duty polyurethane casters with precision sealed ball bearings mounted onto a reinforced cast-aluminum five-star chair base",
  },
  {
    cluster: "heavy-duty-bariatric-casters",
    slug: "best-metal-core-bariatric-chair-wheels-24-7-use",
    primaryKeyword: "best metal core bariatric chair wheels for 24/7 use",
    secondaryKeywords: ["1000 lb office chair casters", "aluminum core polyurethane casters", "24/7 dispatch chair replacement wheels", "commercial bariatric chair casters"],
    title: "Best Metal-Core Bariatric Chair Wheels for 24/7 Dispatch",
    metaDescription: "Machined aluminum-core and solid-steel fork replacement casters built for 24/7 dispatch stations and 400–1,000 lb bariatric seating on hard floors and carpet.",
    amazonProductFocus: "Metal-Core 1,000 lb Bariatric & 24/7 Chair Casters",
    uniqueVisualBrief: "Industrial machined aluminum-core polyurethane chair casters arranged beside a heavy commercial five-star steel wheelbase on a clean slate control-room floor",
  },
  // Cluster 8: tile-concrete-specialty-surfaces
  {
    cluster: "tile-concrete-specialty-surfaces",
    slug: "best-quiet-chair-casters-ceramic-tile-wide-grout-lines",
    primaryKeyword: "best quiet chair casters for ceramic tile wide grout lines",
    secondaryKeywords: ["grout bridging office chair wheels", "quiet apartment tile floor casters", "cushioned polyurethane tile casters", "stop chair wheel rattle on tile"],
    title: "Best Quiet Chair Casters for Ceramic Tile & Wide Grout",
    metaDescription: "Silence harsh grout-line chatter in apartments and studios with cushioned 3-inch high-rebound polyurethane casters engineered to bridge wide porcelain tile joints.",
    amazonProductFocus: "Quiet Grout-Bridging Polyurethane Tile Chair Casters",
    uniqueVisualBrief: "Cushioned high-rebound dark polyurethane 3-inch office chair casters rolling smoothly across large-format matte ceramic floor tiles with visible grout lines",
  },
  {
    cluster: "tile-concrete-specialty-surfaces",
    slug: "best-office-chair-wheels-tempered-glass-polycarbonate-mats",
    primaryKeyword: "best office chair wheels for tempered glass and polycarbonate mats",
    secondaryKeywords: ["glass chair mat safe casters", "polycarbonate mat office chair wheels", "non cracking chair mat casters", "quiet wheels for glass floor mat"],
    title: "Best Office Chair Wheels for Glass & Polycarbonate Mats",
    metaDescription: "Compare wide-tread soft urethane and rollerblade casters that glide silently over tempered glass and polycarbonate mats without point-load cracking or drift.",
    amazonProductFocus: "Tempered Glass & Polycarbonate Chair Mat Safe Casters",
    uniqueVisualBrief: "Soft gray-tread wide-contact office chair casters gliding silently across a crystal-clear tempered glass floor mat resting over low-pile neutral carpet",
  },
  // Cluster 9: specialty-furniture-stool-casters
  {
    cluster: "specialty-furniture-stool-casters",
    slug: "best-brass-hooded-ball-casters-vintage-wood-banker-chairs",
    primaryKeyword: "best brass hooded ball casters for vintage wood banker chairs",
    secondaryKeywords: ["antique brass wood chair casters", "grip neck socket sleeve chair wheels", "solid oak banker chair replacement casters", "hardwood safe brass ball casters"],
    title: "Best Brass Hooded Casters for Vintage Wood Banker Chairs",
    metaDescription: "Restore antique oak banker and wood dining chairs with grip-neck socket sleeves and floor-safe brass hooded casters that protect wood legs and hardwood floors.",
    amazonProductFocus: "Antique Brass Hooded Wood Chair Casters with Socket Sleeves",
    uniqueVisualBrief: "Warm antique-brass hooded replacement caster wheel with fluted steel grip-neck sleeve fitted onto a classic turned solid-oak banker chair leg on herringbone parquet",
  },
  {
    cluster: "specialty-furniture-stool-casters",
    slug: "best-hair-free-replacement-casters-salon-medical-stools",
    primaryKeyword: "best hair free replacement casters for salon and medical stools",
    secondaryKeywords: ["anti hair clog barber stool wheels", "unhooded clinic stool replacement casters", "silicone urethane salon chair casters", "easy clean rolling stool wheels"],
    title: "Best Hair-Free Replacement Casters for Salon & Clinic Stools",
    metaDescription: "Compare tool-free cleanable, shielded-axle polyurethane casters built for hair salons, dental clinics, and medical exam stools—zero seized wheels from hair wrap.",
    amazonProductFocus: "Hair-Free Unhooded Salon & Medical Stool Replacement Casters",
    uniqueVisualBrief: "Sleek unhooded shielded-bearing clear polyurethane replacement casters mounted on a polished chrome five-star hydraulic clinic stool base over clean light limestone tile",
  },
  // Cluster 10: caster-materials-comparisons-maintenance
  {
    cluster: "caster-materials-comparisons-maintenance",
    slug: "rollerblade-vs-soft-twin-wheel-office-chair-casters-comparison",
    primaryKeyword: "rollerblade vs soft twin wheel office chair casters",
    secondaryKeywords: ["single wheel vs dual wheel chair casters", "polyurethane rollerblade vs urethane twin wheel", "caster swivel scrub floor comparison", "seat height rollerblade vs twin wheel"],
    title: "Rollerblade vs Soft Twin-Wheel Chair Casters: Full Test",
    metaDescription: "Side-by-side comparison of 3-inch polyurethane rollerblade wheels vs 2.5-inch soft twin-wheel casters across hardwood, LVP seams, carpet drag, and seat height.",
    amazonProductFocus: "Rollerblade vs Soft Twin-Wheel Polyurethane Caster Sets",
    uniqueVisualBrief: "Clean daylight side-by-side studio comparison of a 3-inch single-blade polyurethane office caster next to a 2.5-inch matte-black soft twin-wheel urethane caster on oak",
  },
  {
    cluster: "caster-materials-comparisons-maintenance",
    slug: "best-budget-office-chair-caster-sets-under-25",
    primaryKeyword: "best budget office chair caster sets under 25",
    secondaryKeywords: ["affordable polyurethane chair casters", "cheap hardwood safe chair wheels", "value 5 pack replacement chair casters", "budget 11mm office chair wheels"],
    title: "Best Budget Office Chair Caster Sets Under $25 (Tested)",
    metaDescription: "Compare reliable 11x22 mm polyurethane and soft twin-wheel office chair caster 5-packs under $25 that still deliver smooth bearings and scratch-free floor safety.",
    amazonProductFocus: "Best Value Polyurethane Office Chair Caster 5-Packs Under $25",
    uniqueVisualBrief: "Five freshly unboxed matte-black and clear polyurethane replacement grip-ring office chair casters lined neatly on a sunlit studio maple table ready for quick installation",
  },
];

// =========================================================================
// CLUSTER GENERATORS (EXACT COUNTS: 1,000 TRANSACTIONAL + 1,500 INFORMATIONAL)
// =========================================================================
function buildClusterItems(clusterId, transTarget, infoTarget, transSpecs, infoSpecs) {
  const flagships = FLAGSHIP_20.filter((f) => f.cluster === clusterId);
  const trans = flagships.map((f) => ({
    ...f,
    type: "transactional",
    searchIntentSummary: `Commercial buyer comparison for ${f.primaryKeyword} with stem verification, floor protection analysis, and seat-height delta math.`,
    minWords: 1100,
    targetWords: "1200-1800",
    requiresImage: true,
  }));

  const usedSlugs = new Set(trans.map((t) => t.slug));
  const usedKws = new Set(trans.map((t) => t.primaryKeyword.toLowerCase()));

  for (const spec of transSpecs) {
    if (trans.length >= transTarget) break;
    const slug = slugify(spec.slug);
    const kw = spec.primaryKeyword.toLowerCase().trim();
    if (usedSlugs.has(slug) || usedKws.has(kw)) continue;
    usedSlugs.add(slug);
    usedKws.add(kw);
    trans.push({
      cluster: clusterId,
      type: "transactional",
      slug,
      primaryKeyword: kw,
      secondaryKeywords: spec.secondaryKeywords,
      searchIntentSummary: spec.searchIntentSummary,
      title: fitTitle(spec.title),
      metaDescription: fitMeta(spec.metaDescription),
      amazonProductFocus: spec.amazonProductFocus,
      minWords: 1100,
      targetWords: "1200-1800",
      requiresImage: false,
      uniqueVisualBrief: null,
    });
  }

  const info = [];
  for (const spec of infoSpecs) {
    if (info.length >= infoTarget) break;
    const slug = slugify(spec.slug);
    const kw = spec.primaryKeyword.toLowerCase().trim();
    if (usedSlugs.has(slug) || usedKws.has(kw)) continue;
    usedSlugs.add(slug);
    usedKws.add(kw);
    info.push({
      cluster: clusterId,
      type: "informational",
      slug,
      primaryKeyword: kw,
      secondaryKeywords: spec.secondaryKeywords,
      searchIntentSummary: spec.searchIntentSummary,
      title: fitTitle(spec.title),
      metaDescription: fitMeta(spec.metaDescription),
      amazonProductFocus: spec.amazonProductFocus,
      minWords: 850,
      targetWords: "900-1300",
      requiresImage: false,
      uniqueVisualBrief: null,
    });
  }

  if (trans.length !== transTarget || info.length !== infoTarget) {
    throw new Error(
      `Cluster ${clusterId} count mismatch: got trans=${trans.length}/${transTarget}, info=${info.length}/${infoTarget}`
    );
  }
  return { trans, info };
}

// --- CLUSTER 1: chair-brand-model-casters (160 trans / 240 info) ---
const C1_CHAIRS = [
  "Herman Miller Aeron Classic", "Herman Miller Aeron Remastered", "Herman Miller Embody", "Herman Miller Logitech Embody",
  "Herman Miller Mirra 2", "Herman Miller Mirra 1", "Herman Miller Sayl", "Herman Miller Cosm",
  "Herman Miller Setu", "Herman Miller Verus", "Herman Miller Celle", "Herman Miller Lino",
  "Steelcase Leap V2", "Steelcase Leap V1", "Steelcase Gesture", "Steelcase Amia",
  "Steelcase Series 1", "Steelcase Series 2", "Steelcase Think V2", "Steelcase Karman",
  "Steelcase Criterion", "Steelcase Please V2", "Secretlab TITAN Evo", "Secretlab TITAN Evo XL",
  "Secretlab Omega", "Haworth Fern", "Haworth Zody", "Haworth Very",
  "Haworth Soji", "Haworth Aloha", "Humanscale Freedom", "Humanscale Diffrient World",
  "Humanscale Liberty", "Humanscale Smart", "HON Ignition 2.0", "HON Exposure",
  "HON Nucleus", "HON Solve", "Staples Hyken", "Staples Dexley",
  "Staples Ayalon", "Staples Carder", "Autonomous ErgoChair Pro", "Autonomous ErgoChair Core",
  "Branch Ergonomic Chair", "Branch Verve Chair", "Branch Daily Chair", "Knoll Generation",
  "Knoll ReGeneration", "Knoll Life Chair", "Allsteel Acuity", "Allsteel Evo",
  "Allsteel Task 19", "Teknion Nuova Contessa", "Okamura Contessa II", "DXRacer Formula Series",
  "DXRacer Master", "Noblechairs Hero", "Noblechairs Epic", "Corsair T3 Rush",
  "AndaSeat Kaiser 3", "Razer Iskur", "Razer Enki", "Vertagear SL5800",
  "Serta Works Executive", "La-Z-Boy Delano Executive", "WorkPro Quantum 9000", "WorkPro 1000 Series",
  "Sihoo M57", "Sihoo Doro C300", "FlexiSpot C7", "Hinomi H1 Pro",
  "X-Chair X2", "X-Chair X4 Leather", "Ergohuman V2", "Eurotech Vera",
  "RFM Verte", "Neutral Posture 8000", "SitOnIt Focus", "Global Granada Deluxe",
];

const c1Trans = [];
for (const chair of C1_CHAIRS) {
  c1Trans.push({
    slug: `best-hardwood-casters-${chair}`,
    primaryKeyword: `best hardwood casters for ${chair.toLowerCase()}`,
    secondaryKeywords: [`${chair.toLowerCase()} polyurethane wheels`, `${chair.toLowerCase()} 11mm stem casters`, `${chair.toLowerCase()} wood floor protection`, `${chair.toLowerCase()} wheel upgrade`],
    searchIntentSummary: `Commercial hardwood floor caster recommendations for ${chair}.`,
    title: `Best Hardwood Casters for ${chair} (11 mm Fit)`,
    metaDescription: `Compare scratch-free 11x22 mm polyurethane hardwood casters for the ${chair}, with verified socket fit and exact seat-height change.`,
    amazonProductFocus: `${chair} Hardwood Polyurethane Casters`,
  });
  c1Trans.push({
    slug: `best-carpet-casters-${chair}`,
    primaryKeyword: `best carpet casters for ${chair.toLowerCase()}`,
    secondaryKeywords: [`${chair.toLowerCase()} plush carpet wheels`, `${chair.toLowerCase()} rollerblade carpet casters`, `${chair.toLowerCase()} replacement wheels`, `${chair.toLowerCase()} heavy rolling casters`],
    searchIntentSummary: `Commercial carpet replacement wheel comparison for ${chair}.`,
    title: `Best Carpet Replacement Casters for ${chair}`,
    metaDescription: `Top low-drag 11x22 mm carpet replacement casters for the ${chair}, engineered for plush pile, area rugs, and smooth bearing roll.`,
    amazonProductFocus: `${chair} Carpet Replacement Casters`,
  });
}

const c1Info = [];
for (const chair of C1_CHAIRS) {
  c1Info.push({
    slug: `${chair}-caster-stem-size-measurement-guide`,
    primaryKeyword: `${chair.toLowerCase()} caster stem size measurement`,
    secondaryKeywords: [`${chair.toLowerCase()} stem diameter mm`, `${chair.toLowerCase()} grip ring socket`, `measure ${chair.toLowerCase()} caster`, `${chair.toLowerCase()} wheel compatibility`],
    searchIntentSummary: `Exact stem dimensions and socket measurement walkthrough for ${chair}.`,
    title: `${chair} Caster Stem Size & Measurement Guide`,
    metaDescription: `Verify the exact stem diameter, length, and circlip socket specs for the ${chair} before ordering replacement wheels.`,
    amazonProductFocus: `${chair} Compatible 11x22 mm Caster Sets`,
  });
  c1Info.push({
    slug: `${chair}-seat-height-change-3-inch-rollerblade-wheels`,
    primaryKeyword: `${chair.toLowerCase()} seat height change with 3 inch wheels`,
    secondaryKeywords: [`${chair.toLowerCase()} mounting height delta`, `does ${chair.toLowerCase()} sit higher with rollerblade casters`, `${chair.toLowerCase()} ergonomic wheel height`, `${chair.toLowerCase()} oem wheel diameter`],
    searchIntentSummary: `Exact seat-height delta calculation when changing wheel diameters on ${chair}.`,
    title: `${chair} Seat-Height Change with 3" vs 2.5" Casters`,
    metaDescription: `See exactly how many millimeters and inches 3-inch rollerblade or 2-inch soft wheels change seat height on the ${chair}.`,
    amazonProductFocus: `${chair} Exact-Height Replacement Casters`,
  });
  c1Info.push({
    slug: `how-to-remove-stuck-casters-${chair}`,
    primaryKeyword: `how to remove stuck casters on ${chair.toLowerCase()}`,
    secondaryKeywords: [`pull seized wheels off ${chair.toLowerCase()}`, `${chair.toLowerCase()} wheel replacement steps`, `${chair.toLowerCase()} base socket care`, `fix squeaky ${chair.toLowerCase()} wheels`],
    searchIntentSummary: `Safe removal and installation tutorial for seized caster stems on ${chair}.`,
    title: `How to Remove Stuck Casters on ${chair} Safely`,
    metaDescription: `Step-by-step tool-safe technique to pull seized grip-ring casters out of a ${chair} five-star base without cracking the socket.`,
    amazonProductFocus: `${chair} Replacement Caster 5-Pack`,
  });
}

// --- CLUSTER 2: ikea-10mm-stem-casters (90 trans / 135 info) ---
const C2_IKEA = [
  "IKEA Markus", "IKEA Jarvfjallet", "IKEA Millberget", "IKEA Flintan",
  "IKEA Matchspel", "IKEA Gruppspel", "IKEA Styrspel", "IKEA Huvudspelare",
  "IKEA Utespelare", "IKEA Langfjall", "IKEA Alefjall", "IKEA Hattefjall",
  "IKEA Renberget", "IKEA Loberget", "IKEA Eldberget", "IKEA Orfjall",
  "IKEA Smorkull", "IKEA Blekberget", "IKEA Skruvsta", "IKEA Odger Swivel",
  "IKEA Gregor", "IKEA Malkolm", "IKEA Volmar", "IKEA Verksam",
  "IKEA Fingal", "IKEA Nominell", "IKEA Snille", "IKEA Jules",
  "IKEA Alrik", "IKEA Kullaberg Swivel", "IKEA Trollberget", "IKEA Mullfjallet",
  "IKEA Fjallberget", "IKEA Lidkullen", "IKEA Skalboda Swivel", "IKEA Vilgot",
  "IKEA Torbjorn", "IKEA Patrik", "IKEA Lillhojden", "IKEA Sporren",
  "IKEA Bleckberget", "IKEA Dagotto Swivel", "IKEA Martin Swivel", "IKEA Allak",
  "IKEA Skruvsta Leather",
];

const c2Trans = [];
for (const model of C2_IKEA) {
  c2Trans.push({
    slug: `best-10mm-hardwood-casters-${model}`,
    primaryKeyword: `best 10mm hardwood casters for ${model.toLowerCase()}`,
    secondaryKeywords: [`${model.toLowerCase()} 10x22mm polyurethane wheels`, `${model.toLowerCase()} wood floor casters`, `${model.toLowerCase()} non scratch wheels`, `replace ${model.toLowerCase()} casters`],
    searchIntentSummary: `Commercial 10x22 mm hardwood caster guide for ${model}.`,
    title: `Best 10 mm Hardwood Casters for ${model}`,
    metaDescription: `Verified 10x22 mm polyurethane replacement wheels for the ${model} on hardwood and LVP—zero wobble and scratch-free glide.`,
    amazonProductFocus: `${model} 10x22 mm Hardwood Casters`,
  });
  c2Trans.push({
    slug: `best-non-locking-carpet-casters-${model}`,
    primaryKeyword: `best non locking carpet casters for ${model.toLowerCase()}`,
    secondaryKeywords: [`${model.toLowerCase()} free rolling 10mm wheels`, `${model.toLowerCase()} carpet replacement casters`, `remove ${model.toLowerCase()} brake wheels`, `${model.toLowerCase()} rollerblade casters`],
    searchIntentSummary: `Commercial non-locking 10 mm carpet caster comparison for ${model}.`,
    title: `Best Non-Locking Carpet Casters for ${model} (10 mm)`,
    metaDescription: `Swap stiff ${model} safety-brake wheels for smooth free-rolling 10x22 mm casters engineered for carpet and rugs.`,
    amazonProductFocus: `${model} 10x22 mm Non-Locking Carpet Casters`,
  });
}

const c2Info = [];
for (const model of C2_IKEA) {
  c2Info.push({
    slug: `${model}-caster-stem-diameter-10mm-vs-11mm`,
    primaryKeyword: `${model.toLowerCase()} caster stem size 10mm vs 11mm`,
    secondaryKeywords: [`does ${model.toLowerCase()} use 10mm stems`, `${model.toLowerCase()} socket measurement`, `ikea 10x22mm circlip spec`, `${model.toLowerCase()} universal wheel fit`],
    searchIntentSummary: `Stem diameter verification explaining 10 mm vs 11 mm fit on ${model}.`,
    title: `${model} Stem Size: 10 mm vs 11 mm Fit Verification`,
    metaDescription: `Confirm whether your ${model} requires 10x22 mm IKEA grip-ring stems and how to measure the socket bore accurately.`,
    amazonProductFocus: `${model} 10x22 mm Stem Casters`,
  });
  c2Info.push({
    slug: `how-to-disable-or-replace-braking-wheels-${model}`,
    primaryKeyword: `how to fix locking wheels on ${model.toLowerCase()}`,
    secondaryKeywords: [`${model.toLowerCase()} pressure brake caster problem`, `why ${model.toLowerCase()} wheels lock up`, `unlock ${model.toLowerCase()} casters`, `replace ${model.toLowerCase()} safety wheels`],
    searchIntentSummary: `Troubleshooting IKEA pressure-sensitive brake wheels on ${model}.`,
    title: `Why ${model} Wheels Lock Up & How to Replace Them`,
    metaDescription: `Understand IKEA's unloaded pressure-brake mechanism on the ${model} and compare safe free-rolling 10 mm replacements.`,
    amazonProductFocus: `${model} Free-Rolling 10 mm Casters`,
  });
  c2Info.push({
    slug: `${model}-seat-height-impact-rollerblade-vs-twin-wheels`,
    primaryKeyword: `${model.toLowerCase()} seat height change with 3 inch casters`,
    secondaryKeywords: [`${model.toLowerCase()} 50mm vs 75mm wheel height`, `${model.toLowerCase()} low profile 10mm casters`, `${model.toLowerCase()} ergonomic desk height`, `${model.toLowerCase()} mount height mm`],
    searchIntentSummary: `Seat-height delta analysis when replacing 50 mm OEM wheels on ${model}.`,
    title: `${model} Seat-Height Change: 50 mm OEM vs 75 mm PU`,
    metaDescription: `Calculate exact seat-height rise (+25–27 mm) when fitting 3-inch 10 mm rollerblade casters on the ${model}, plus zero-rise options.`,
    amazonProductFocus: `${model} 10 mm Low-Profile & 3-Inch Casters`,
  });
}

// --- CLUSTER 3: hardwood-lvp-laminate-casters (110 trans / 165 info) ---
const C3_FLOORS = [
  "White Oak Hardwood", "Red Oak Hardwood", "Soft Pine Wood", "Engineered Maple Hardwood",
  "American Walnut Wood", "Strand-Woven Bamboo", "Herringbone Parquet", "Matte Polyurethane Wood",
  "Hand-Scraped Engineered Wood", "Oil-Rubbed Waxed Hardwood", "Hickory Hardwood", "Brazilian Cherry Hardwood",
  "Click-Lock Luxury Vinyl Plank", "Glue-Down Commercial LVP", "SPC Rigid Core Vinyl", "WPC Waterproof Vinyl",
  "Floating AC4 Laminate", "High-Gloss AC5 Laminate", "Waterproof Hybrid Laminate", "Floating Cork Flooring",
  "Marmoleum Linoleum", "Sheet Vinyl Flooring", "Reclaimed Barnwood Planks", "Distressed Ash Hardwood",
  "Satin Finished Birch", "Teak Parquet Floors", "Engineered Oak Over Radiant Heat", "Unfinished Sealed Fir Floors",
  "Wide-Plank French Oak", "Narrow-Strip Vintage Oak", "Refinished Bona Traffic Wood", "Water-Based Satin Hardwood",
  "Oil-Modified Urethane Hardwood", "Smoked Oak Engineered Planks", "Acacia Solid Hardwood", "Cork-Backed LVP Planks",
  "Thin 4mm Click Vinyl", "Thick 8mm Rigid LVP", "Chevron Engineered Wood", "Stained Espresso Hardwood",
  "Bleached Nordic Pine", "Chestnut Solid Wood", "Beechwood Studio Floors", "Rubber-Backed Vinyl Tile",
  "Commercial Wood Gym Floor", "Laminate Over Foam Underlayment", "Floating Bamboo Click Floor", "Engineered Hickory Planks",
  "Natural Maple Dance Floor", "Dark Walnut Engineered Wood", "Satin Lacquered Oak", "Hardwax Oil Parquet",
  "Thin 7mm Floating Laminate", "Thick 12mm Embossed Laminate", "Textured Wire-Brushed Oak",
];

const c3Trans = [];
for (const fl of C3_FLOORS) {
  c3Trans.push({
    slug: `best-rollerblade-chair-casters-${fl}`,
    primaryKeyword: `best rollerblade chair casters for ${fl.toLowerCase()}`,
    secondaryKeywords: [`${fl.toLowerCase()} safe polyurethane casters`, `non scratch rollerblade wheels ${fl.toLowerCase()}`, `80a pu office wheels ${fl.toLowerCase()}`, `no mat casters ${fl.toLowerCase()}`],
    searchIntentSummary: `Commercial rollerblade polyurethane caster review for ${fl}.`,
    title: `Best Rollerblade Chair Casters for ${fl}`,
    metaDescription: `Compare 78A–82A encased polyurethane rollerblade wheels engineered to roll scratch-free across ${fl} with exact seat-height impact.`,
    amazonProductFocus: `${fl} Soft Polyurethane Rollerblade Casters`,
  });
  c3Trans.push({
    slug: `best-soft-twin-wheel-casters-${fl}`,
    primaryKeyword: `best soft twin wheel chair casters for ${fl.toLowerCase()}`,
    secondaryKeywords: [`dual wheel soft urethane casters ${fl.toLowerCase()}`, `zero rise chair wheels ${fl.toLowerCase()}`, `non marring tpe casters ${fl.toLowerCase()}`, `protect ${fl.toLowerCase()} chair wheels`],
    searchIntentSummary: `Commercial soft twin-wheel TPE/urethane caster guide for ${fl}.`,
    title: `Best Soft Twin-Wheel Casters for ${fl} (Zero Rise)`,
    metaDescription: `Protect ${fl} without raising your chair height: top soft-tread twin-wheel urethane casters with low swivel-scrub torque.`,
    amazonProductFocus: `${fl} Soft Twin-Wheel Urethane Casters`,
  });
}

const c3Info = [];
for (const fl of C3_FLOORS) {
  c3Info.push({
    slug: `do-rollerblade-casters-damage-${fl}`,
    primaryKeyword: `do rollerblade casters damage ${fl.toLowerCase()}`,
    secondaryKeywords: [`rollerblade wheels safe on ${fl.toLowerCase()}`, `${fl.toLowerCase()} caster dent risk`, `psi point load ${fl.toLowerCase()}`, `chair wheel finish wear ${fl.toLowerCase()}`],
    searchIntentSummary: `Surface-damage physics and PSI risk analysis for rollerblade casters on ${fl}.`,
    title: `Do Rollerblade Casters Damage ${fl}? PSI & Finish Guide`,
    metaDescription: `Analyze wheel contact patch, Shore A durometer, and seam-stress physics to know if rollerblade casters are safe on ${fl}.`,
    amazonProductFocus: `${fl} Verified Floor-Safe Casters`,
  });
  c3Info.push({
    slug: `best-wheel-hardness-shore-a-rating-${fl}`,
    primaryKeyword: `best caster wheel shore a hardness for ${fl.toLowerCase()}`,
    secondaryKeywords: [`polyurethane durometer ${fl.toLowerCase()}`, `soft vs hard caster tread ${fl.toLowerCase()}`, `prevent micro scratches ${fl.toLowerCase()}`, `grit embedding chair wheels`],
    searchIntentSummary: `Technical durometer and tread material selection guide for ${fl}.`,
    title: `Ideal Caster Wheel Durometer (Shore A) for ${fl}`,
    metaDescription: `Learn why 78A–85A soft polyurethane protects ${fl} from trapped grit and finish hazing compared to hard 95D factory nylon.`,
    amazonProductFocus: `${fl} 80A Polyurethane Chair Casters`,
  });
  c3Info.push({
    slug: `chair-mat-vs-polyurethane-casters-${fl}`,
    primaryKeyword: `chair mat vs polyurethane casters on ${fl.toLowerCase()}`,
    secondaryKeywords: [`skip chair mat on ${fl.toLowerCase()}`, `yellowing plasticizer ${fl.toLowerCase()}`, `moisture trapping chair mat ${fl.toLowerCase()}`, `floor warranty chair wheels ${fl.toLowerCase()}`],
    searchIntentSummary: `Objective engineering comparison of chair mats vs soft casters on ${fl}.`,
    title: `Chair Mat vs Soft PU Casters on ${fl}: Finish & Warranty`,
    metaDescription: `Compare finish discoloration, seam fatigue, and long-term cost of using soft polyurethane casters vs a floor mat on ${fl}.`,
    amazonProductFocus: `${fl} Mat-Free Soft Chair Casters`,
  });
}

// --- CLUSTER 4: carpet-rug-chair-casters (100 trans / 150 info) ---
const C4_CARPETS = [
  "High-Pile Plush Carpet", "Deep Shag Carpet", "Medium-Pile Cut Carpet", "Low-Pile Commercial Loop Carpet",
  "Berber Loop Carpet", "Frieze Twisted Carpet", "Carpet Over 8-lb Memory Foam Pad", "Carpet Over Thick 1/2-Inch Pad",
  "Woven Wool Area Rug", "Flatweave Jute Rug", "Thick Moroccan Area Rug", "Low-Pile Oriental Area Rug",
  "Carpet Tiles in Home Office", "Apartment Builder-Grade Carpet", "Pet-Proof Nylon Carpet", "Triexta Soft-Fiber Carpet",
  "Polyester Plush Bedroom Carpet", "Saxony Dense Cut-Pile Carpet", "Velvet Plush Carpet", "Cut-and-Loop Patterned Carpet",
  "Ribbed Indoor-Outdoor Carpet", "Sisal Natural Fiber Rug", "Cotton Flatweave Desk Rug", "Machine-Washable Ruggable Mat",
  "Layered Area Rug Over Carpet", "Thick Shaggy Rug With Backing", "Commercial Hospitality Carpet", "Dense Wool Broadloom Carpet",
  "Ultra-Soft Silk-Touch Carpet", "Short-Pile Office Hallway Carpet", "Stainmaster Plush Carpet", "Recycled PET Carpet Fiber",
  "Microfiber Tufted Area Rug", "Hand-Tufted Wool Desk Rug", "Braided Oval Area Rug", "Felt-Padded Rug Over Hardwood",
  "Carpeted Loft With Sloped Floor", "Basement Carpet Over Concrete", "Heavy-Traffic Call Center Carpet", "Plush Nursery Office Carpet",
  "High-Density Memory Foam Rug", "Thin Kilim Desk Rug", "Woven Polypropylene Office Rug", "Tight-Weave Commercial Olefin",
  "Long-Pile Faux Fur Desk Rug", "Multi-Level Textured Loop Carpet", "Thick Wool Berber Carpet", "Low-Pile Nylon Gaming Room Carpet",
  "Cushioned Acoustic Carpet Tiles", "Dense Residential Saxony Over 7/16 Pad",
];

const c4Trans = [];
for (const cp of C4_CARPETS) {
  c4Trans.push({
    slug: `best-rollerblade-casters-${cp}`,
    primaryKeyword: `best rollerblade chair casters for ${cp.toLowerCase()}`,
    secondaryKeywords: [`${cp.toLowerCase()} 3 inch 4 inch casters`, `easy roll casters ${cp.toLowerCase()}`, `no chair mat ${cp.toLowerCase()}`, `heavy duty carpet chair wheels`],
    searchIntentSummary: `Commercial oversized rollerblade caster review for ${cp}.`,
    title: `Best Rollerblade Casters for ${cp} (Easy Glide)`,
    metaDescription: `Compare 3-inch and 4-inch rollerblade casters built to cut push force on ${cp} without sinking or requiring a plastic mat.`,
    amazonProductFocus: `${cp} Oversized Polyurethane Carpet Casters`,
  });
  c4Trans.push({
    slug: `best-wide-twin-wheel-casters-${cp}`,
    primaryKeyword: `best wide twin wheel chair casters for ${cp.toLowerCase()}`,
    secondaryKeywords: [`dual wheel carpet casters ${cp.toLowerCase()}`, `low rutting casters ${cp.toLowerCase()}`, `snag free wheels ${cp.toLowerCase()}`, `wide tread office chair wheels`],
    searchIntentSummary: `Commercial wide-tread dual-wheel caster guide for ${cp}.`,
    title: `Best Wide Twin-Wheel Casters for ${cp}`,
    metaDescription: `Distribute weight evenly across ${cp} with wide-tread dual-wheel casters that resist sinking, loop snagging, and excess height rise.`,
    amazonProductFocus: `${cp} Wide-Tread Dual-Wheel Casters`,
  });
}

const c4Info = [];
for (const cp of C4_CARPETS) {
  c4Info.push({
    slug: `wheel-diameter-rolling-resistance-${cp}`,
    primaryKeyword: `best caster wheel diameter for ${cp.toLowerCase()}`,
    secondaryKeywords: [`2 inch vs 3 inch vs 4 inch casters ${cp.toLowerCase()}`, `carpet rolling resistance physics`, `stop chair sinking in ${cp.toLowerCase()}`, `wheel radius carpet math`],
    searchIntentSummary: `Wheel radius and rolling-resistance physics guide for ${cp}.`,
    title: `2" vs 3" vs 4" Wheel Diameter on ${cp}: Drag Math`,
    metaDescription: `Understand how larger wheel diameters cut rolling force on ${cp} and calculate the exact trade-off in seat height.`,
    amazonProductFocus: `${cp} Large-Diameter Replacement Casters`,
  });
  c4Info.push({
    slug: `prevent-carpet-ruts-crushing-${cp}`,
    primaryKeyword: `how to prevent chair wheel ruts on ${cp.toLowerCase()}`,
    secondaryKeywords: [`stop crushing ${cp.toLowerCase()} pile`, `carpet pad compression chair casters`, `recover dented ${cp.toLowerCase()}`, `wide tread psi carpet`],
    searchIntentSummary: `Pile-crushing prevention and pad protection guide for ${cp}.`,
    title: `How to Prevent Wheel Ruts & Crushing on ${cp}`,
    metaDescription: `Reduce permanent fiber crushing and underlayment ruts on ${cp} by matching caster tread width, contact PSI, and swivel offset.`,
    amazonProductFocus: `${cp} Wide-Tread Carpet-Safe Casters`,
  });
  c4Info.push({
    slug: `stop-hair-and-lint-clogging-wheels-${cp}`,
    primaryKeyword: `how to stop carpet lint clogging chair wheels on ${cp.toLowerCase()}`,
    secondaryKeywords: [`shielded bearing casters ${cp.toLowerCase()}`, `clean hair wrapped chair axles`, `seized wheels on ${cp.toLowerCase()}`, `unhooded vs hooded carpet casters`],
    searchIntentSummary: `Lint, fiber, and pet-hair axle jam prevention guide for ${cp}.`,
    title: `Stop Lint & Fiber Jams in Chair Wheels on ${cp}`,
    metaDescription: `See why exposed nylon axles seize on ${cp} and how shielded 608ZZ bearings and quick-clean unhooded forks stay smooth.`,
    amazonProductFocus: `${cp} Shielded-Bearing Chair Casters`,
  });
}

// --- CLUSTER 5: stem-types-threaded-plate-mounts (110 trans / 165 info) ---
const C5_STEMS = [
  { name: "11x22 mm Universal Grip-Ring", slugBase: "11x22mm-universal-grip-ring" },
  { name: "7/16 x 7/8 Inch Friction Ring", slugBase: "7-16-x-7-8-friction-ring" },
  { name: "11x22 mm Long-Neck Grip-Ring", slugBase: "11x22mm-long-neck-grip-ring" },
  { name: "3/8 x 7/8 Inch Wood Grip-Neck", slugBase: "3-8-x-7-8-wood-grip-neck" },
  { name: "5/16 x 1-1/2 Inch Wood Stem", slugBase: "5-16-x-1-5-wood-stem" },
  { name: "5/16 x 1-1/8 Inch Vintage Stem", slugBase: "5-16-x-1-1-8-vintage-stem" },
  { name: "3/8-16 x 1 Inch UNC Threaded", slugBase: "3-8-16-x-1-unc-threaded" },
  { name: "3/8-16 x 1-1/2 Inch UNC Threaded", slugBase: "3-8-16-x-1-5-unc-threaded" },
  { name: "3/8-16 x 3/4 Inch Short Threaded", slugBase: "3-8-16-x-3-4-short-threaded" },
  { name: "5/16-18 x 1 Inch UNC Threaded", slugBase: "5-16-18-x-1-unc-threaded" },
  { name: "5/16-18 x 1-1/2 Inch Threaded", slugBase: "5-16-18-x-1-5-threaded" },
  { name: "1/4-20 x 1 Inch Light Threaded", slugBase: "1-4-20-x-1-light-threaded" },
  { name: "1/2-13 x 1-1/2 Inch Heavy Threaded", slugBase: "1-2-13-x-1-5-heavy-threaded" },
  { name: "M8 x 15 mm Metric Threaded", slugBase: "m8-x-15mm-metric-threaded" },
  { name: "M8 x 20 mm Metric Threaded", slugBase: "m8-x-20mm-metric-threaded" },
  { name: "M8 x 25 mm Metric Threaded", slugBase: "m8-x-25mm-metric-threaded" },
  { name: "M10 x 15 mm Metric Threaded", slugBase: "m10-x-15mm-metric-threaded" },
  { name: "M10 x 20 mm Metric Threaded", slugBase: "m10-x-20mm-metric-threaded" },
  { name: "M10 x 25 mm Metric Threaded", slugBase: "m10-x-25mm-metric-threaded" },
  { name: "M10 x 30 mm Metric Threaded", slugBase: "m10-x-30mm-metric-threaded" },
  { name: "M12 x 25 mm Heavy Metric Threaded", slugBase: "m12-x-25mm-heavy-metric" },
  { name: "M6 x 15 mm Compact Threaded", slugBase: "m6-x-15mm-compact-threaded" },
  { name: "1.5 x 1.5 Inch 4-Bolt Top Plate", slugBase: "1-5-inch-4-bolt-top-plate" },
  { name: "2 x 2 Inch Swivel Top Plate", slugBase: "2-inch-swivel-top-plate" },
  { name: "2.5 x 3.6 Inch Heavy Top Plate", slugBase: "2-5-x-3-6-heavy-top-plate" },
  { name: "3/4 Inch Hollow Kingpin Mount", slugBase: "3-4-inch-hollow-kingpin" },
  { name: "7/16 x 1-3/8 Inch Tall Grip-Ring", slugBase: "7-16-x-1-3-8-tall-grip-ring" },
  { name: "11x30 mm Extra-Deep Grip-Ring", slugBase: "11x30mm-extra-deep-grip-ring" },
  { name: "Square 7/8 Inch Expanding Stem", slugBase: "square-7-8-expanding-stem" },
  { name: "Round 1 Inch Expanding Tube Stem", slugBase: "round-1-inch-expanding-stem" },
  { name: "Round 3/4 Inch Expanding Tube Stem", slugBase: "round-3-4-expanding-stem" },
  { name: "U-Bracket 3/4 Inch Furniture Mount", slugBase: "u-bracket-3-4-furniture-mount" },
  { name: "Side-Mount L-Bracket Chair Plate", slugBase: "side-mount-l-bracket-plate" },
  { name: "11 mm Stem with Metal Socket Insert", slugBase: "11mm-stem-metal-socket-insert" },
  { name: "10 mm Threaded M10 Fine Pitch 1.25", slugBase: "m10-1-25-fine-pitch-threaded" },
  { name: "3/8-24 Fine-Thread UNF Stem", slugBase: "3-8-24-fine-thread-unf-stem" },
  { name: "7/16-14 Threaded Steel Base Stem", slugBase: "7-16-14-threaded-steel-stem" },
  { name: "8 mm Push-In Plastic Sleeve Stem", slugBase: "8mm-push-in-plastic-sleeve" },
  { name: "9.5 mm Antique Brass Socket Stem", slugBase: "9-5mm-antique-brass-socket" },
  { name: "11 mm Dual-Circlip Heavy Grip Stem", slugBase: "11mm-dual-circlip-heavy-stem" },
  { name: "M8 x 30 mm Long Metric Threaded", slugBase: "m8-x-30mm-long-metric" },
  { name: "1/4-20 x 3/4 Inch Short Threaded", slugBase: "1-4-20-x-3-4-short-threaded" },
  { name: "5/16-18 x 3/4 Inch Short Threaded", slugBase: "5-16-18-x-3-4-short-threaded" },
  { name: "3/8 x 1-1/2 Inch Grip-Neck Sleeve", slugBase: "3-8-x-1-5-grip-neck-sleeve" },
  { name: "1.25 x 1.25 Inch Mini Top Plate", slugBase: "1-25-inch-mini-top-plate" },
  { name: "1.75 x 2.25 Inch Rectangular Plate", slugBase: "1-75-x-2-25-rectangular-plate" },
  { name: "M10 x 15 mm Locking Brake Stem", slugBase: "m10-x-15mm-locking-stem" },
  { name: "3/8-16 x 1 Inch Dual-Brake Stem", slugBase: "3-8-16-x-1-dual-brake-stem" },
  { name: "11x22 mm Stainless Marine Stem", slugBase: "11x22mm-stainless-marine-stem" },
  { name: "7/16 x 7/8 Inch Stem with Dust Cap", slugBase: "7-16-x-7-8-dust-cap-stem" },
  { name: "M12 x 30 mm Industrial Chair Stem", slugBase: "m12-x-30mm-industrial-stem" },
  { name: "5/16 x 1 Inch Knurled Wood Stem", slugBase: "5-16-x-1-knurled-wood-stem" },
  { name: "11x22 mm Reinforced Chromoly Stem", slugBase: "11x22mm-chromoly-steel-stem" },
  { name: "3/8-16 UNC with Nylon Lock-Nut", slugBase: "3-8-16-unc-nylon-lock-nut" },
  { name: "M8 Metric with Flange Lock-Nut", slugBase: "m8-metric-flange-lock-nut" },
];

const c5Trans = [];
for (const st of C5_STEMS) {
  c5Trans.push({
    slug: `best-hardwood-casters-${st.slugBase}`,
    primaryKeyword: `best hardwood chair casters with ${st.name.toLowerCase()}`,
    secondaryKeywords: [`${st.name.toLowerCase()} polyurethane casters`, `wood floor ${st.name.toLowerCase()} wheels`, `replacement ${st.name.toLowerCase()} caster set`, `non scratch ${st.name.toLowerCase()}`],
    searchIntentSummary: `Commercial hardwood-safe replacement caster review for ${st.name}.`,
    title: `Best Hardwood Casters: ${st.name}`,
    metaDescription: `Compare verified ${st.name} polyurethane replacement chair casters built for hardwood, LVP, and quiet rolling.`,
    amazonProductFocus: `${st.name} Hardwood Polyurethane Casters`,
  });
  c5Trans.push({
    slug: `best-heavy-duty-casters-${st.slugBase}`,
    primaryKeyword: `best heavy duty casters with ${st.name.toLowerCase()}`,
    secondaryKeywords: [`high load ${st.name.toLowerCase()} chair wheels`, `steel bracket ${st.name.toLowerCase()} casters`, `carpet and tile ${st.name.toLowerCase()} wheels`, `durable ${st.name.toLowerCase()} casters`],
    searchIntentSummary: `Commercial heavy-duty replacement caster comparison for ${st.name}.`,
    title: `Best Heavy-Duty ${st.name} Chair Casters`,
    metaDescription: `Top reinforced steel-fork ${st.name} replacement casters rated for high load capacity on carpet, concrete, and tile.`,
    amazonProductFocus: `${st.name} Heavy-Duty Chair Casters`,
  });
}

const c5Info = [];
for (const st of C5_STEMS) {
  c5Info.push({
    slug: `how-to-measure-${st.slugBase}-caster-stem`,
    primaryKeyword: `how to measure ${st.name.toLowerCase()} caster stem`,
    secondaryKeywords: [`verify ${st.name.toLowerCase()} without calipers`, `${st.name.toLowerCase()} wrench size check`, `${st.name.toLowerCase()} diameter and length`, `measure chair wheel mount`],
    searchIntentSummary: `Step-by-step measurement walkthrough for identifying ${st.name}.`,
    title: `How to Measure a ${st.name} Caster Mount`,
    metaDescription: `Measure ${st.name} diameter, length, and pitch accurately using calipers, open-end wrenches, or a printable ruler before buying.`,
    amazonProductFocus: `${st.name} Verified Replacement Casters`,
  });
  c5Info.push({
    slug: `${st.slugBase}-compatibility-and-mismatch-guide`,
    primaryKeyword: `${st.name.toLowerCase()} compatibility and mismatch warnings`,
    secondaryKeywords: [`what chairs use ${st.name.toLowerCase()}`, `${st.name.toLowerCase()} adapter risks`, `loose caster socket ${st.name.toLowerCase()}`, `thread pitch mismatch ${st.name.toLowerCase()}`],
    searchIntentSummary: `Socket compatibility and look-alike mismatch warnings for ${st.name}.`,
    title: `${st.name} Compatibility & Look-Alike Mismatch Risks`,
    metaDescription: `Avoid stripped threads and cracked chair bases by checking look-alike tolerances and adapter risks for ${st.name} mounts.`,
    amazonProductFocus: `${st.name} Exact-Fit Casters`,
  });
  c5Info.push({
    slug: `how-to-install-and-secure-${st.slugBase}-casters`,
    primaryKeyword: `how to install ${st.name.toLowerCase()} chair casters securely`,
    secondaryKeywords: [`tighten ${st.name.toLowerCase()} casters`, `fix wobbly ${st.name.toLowerCase()} mount`, `socket sleeve repair ${st.name.toLowerCase()}`, `replace broken ${st.name.toLowerCase()} wheel`],
    searchIntentSummary: `Installation, torque, and wobble-prevention walkthrough for ${st.name}.`,
    title: `How to Install & Secure ${st.name} Casters`,
    metaDescription: `Follow exact seating depth, lock-nut torque, and socket sleeve steps to install ${st.name} chair casters with zero wobble.`,
    amazonProductFocus: `${st.name} Complete Replacement Set`,
  });
}

// --- CLUSTER 6: seat-height-low-profile-glides (95 trans / 145 info) ---
const C6_SCENARIOS = [
  "Petite Users Under 5 Foot 2", "Short Users 5 Foot 3 to 5 Foot 5", "Tall Users Over 6 Foot 2", "Standing-Height Drafting Desks",
  "Low Vintage Writing Desks", "Tight Under-Desk Keyboard Trays", "Thick Drawer-Front Executive Desks", "Sim Racing Pedal Rigs",
  "Guitar & Studio Recording Chairs", "Sloped Older Hardwood Floors", "Elderly Fall-Prevention Seating", "Kids & Teen Study Chairs",
  "Zero Seat-Height Rise 50 mm Swaps", "Minimal Rise 60 mm Soft Swaps", "Maximum Height Gain 4-Inch Casters", "2-Inch Stationary Bell Glides Hardwood",
  "1.5-Inch Ultra-Low Bell Glides", "2.5-Inch Tall Stationary Bell Glides", "IKEA 10 mm Stationary Bell Glides", "Threaded 3/8-16 Bell Glides",
  "Dual-Locking Brake Casters Hardwood", "Sit-On Gravity Locking Casters", "Unload-Brake Safety Casters", "Foot-Pedal Locking Swivel Casters",
  "Rubber-Bottom Non-Slip Glides", "Wool-Felt Bottom Wood Floor Glides", "Wide-Base Carpet Stationary Glides", "Short Gas-Cylinder Combo Casters",
  "Tall Gas-Cylinder Combo Casters", "Ergonomic 90-Degree Knee Angle Setup", "Sewing Table Stationary Chair Setup", "Piano & Synth Bench Swivel Conversion",
  "Workbench High-Reach Chair Casters", "Low-Clearance Rolling Storage Chairs", "Conference Room Anti-Drift Glides", "Art Easel Locking Desk Casters",
  "Gaming Wheel & Load-Cell Pedal Setup", "Kitchen Island Counter-Height Stools", "Podcaster Boom-Arm Quiet Locking Wheels", "Small Bedroom Desk Fixed Glides",
  "Home Lab Microscope Locking Casters", "Low Japanese-Style Desk Chairs", "Executive Leather Chair Height Drop", "Mesh Task Chair Height Boost",
  "Heavy-Duty 500 lb Stationary Bell Glides", "IKEA 10 mm Dual-Locking Brake Wheels", "Threaded M8 Stationary Felt Glides", "Threaded M10 Locking Polyurethane Wheels",
  "Sit-Stand Adjustable Desk Dual-Height Chairs", "Compact Dormitory Corner Desk Chairs",
];

const c6Trans = [];
for (const sc of C6_SCENARIOS) {
  c6Trans.push({
    slug: `best-chair-casters-and-glides-${sc}`,
    primaryKeyword: `best office chair casters for ${sc.toLowerCase()}`,
    secondaryKeywords: [`${sc.toLowerCase()} seat height casters`, `low profile glides ${sc.toLowerCase()}`, `locking chair wheels ${sc.toLowerCase()}`, `ergonomic caster height ${sc.toLowerCase()}`],
    searchIntentSummary: `Commercial height-control caster and bell glide review for ${sc}.`,
    title: `Best Chair Casters & Glides for ${sc}`,
    metaDescription: `Compare height-accurate replacement casters, locking wheels, and felt bell glides tailored for ${sc}, with exact millimeter ΔH math.`,
    amazonProductFocus: `${sc} Chair Casters & Bell Glides`,
  });
  c6Trans.push({
    slug: `best-height-matched-replacement-wheels-${sc}`,
    primaryKeyword: `best seat height matched wheels for ${sc.toLowerCase()}`,
    secondaryKeywords: [`exact mount height casters ${sc.toLowerCase()}`, `zero rise soft wheels ${sc.toLowerCase()}`, `seat height delta ${sc.toLowerCase()}`, `hardwood glides ${sc.toLowerCase()}`],
    searchIntentSummary: `Commercial comparison of mounting heights and glides for ${sc}.`,
    title: `Height-Matched Replacement Wheels for ${sc}`,
    metaDescription: `Dial in exact seat height for ${sc} using verified 1.5", 2", 2.5", and 3" replacement casters and stationary felt glides.`,
    amazonProductFocus: `${sc} Height-Matched Caster Set`,
  });
}

const c6Info = [];
for (const sc of C6_SCENARIOS) {
  c6Info.push({
    slug: `seat-height-delta-calculator-guide-${sc}`,
    primaryKeyword: `how much do replacement casters change seat height for ${sc.toLowerCase()}`,
    secondaryKeywords: [`mounting height formula ${sc.toLowerCase()}`, `popliteal knee height ${sc.toLowerCase()}`, `wheel diameter seat height math`, `desk thigh clearance casters`],
    searchIntentSummary: `Exact seat-height delta formula and ergonomic desk clearance guide for ${sc}.`,
    title: `Seat-Height Change Math (ΔH) for ${sc}`,
    metaDescription: `Calculate exact millimeter and inch seat-height shifts when swapping wheel sizes for ${sc} so thighs and knees stay ergonomic.`,
    amazonProductFocus: `${sc} Precision-Height Casters`,
  });
  c6Info.push({
    slug: `bell-glides-vs-locking-casters-${sc}`,
    primaryKeyword: `bell glides vs locking casters for ${sc.toLowerCase()}`,
    secondaryKeywords: [`stationary glides vs brake wheels ${sc.toLowerCase()}`, `floor scratch risk glides ${sc.toLowerCase()}`, `cylinder bottom clearance glides`, `stop chair roll ${sc.toLowerCase()}`],
    searchIntentSummary: `Engineering comparison between stationary bell glides and brake casters for ${sc}.`,
    title: `Bell Glides vs Locking Casters for ${sc}`,
    metaDescription: `Compare stability, floor protection, cylinder ground clearance, and seat-height drop between bell glides and locking wheels for ${sc}.`,
    amazonProductFocus: `${sc} Bell Glides & Locking Casters`,
  });
  c6Info.push({
    slug: `gas-cylinder-clearance-check-${sc}`,
    primaryKeyword: `gas cylinder floor clearance check for ${sc.toLowerCase()}`,
    secondaryKeywords: [`will center piston scrape floor ${sc.toLowerCase()}`, `low profile caster clearance`, `measure star base drop`, `fix dragging gas lift cylinder`],
    searchIntentSummary: `Gas-lift cylinder ground-clearance diagnostic for low-profile setups in ${sc}.`,
    title: `Cylinder Clearance: ${sc}`,
    metaDescription: `Measure your central gas-lift cylinder clearance before fitting 1.5" glides or 2" low-profile casters for ${sc} to avoid floor scraping.`,
    amazonProductFocus: `${sc} Safe-Clearance Glides & Wheels`,
  });
}

// --- CLUSTER 7: heavy-duty-bariatric-casters (95 trans / 140 info) ---
const C7_DUTY = [
  "300 lb Big and Tall Office Chairs", "350 lb Heavy Executive Chairs", "400 lb Bariatric Task Chairs", "450 lb Intensive Use Chairs",
  "500 lb Rated Steel-Base Chairs", "600 lb Commercial Seating", "650 lb Dynamic Load Setups", "750 lb Heavy Metal-Core Sets",
  "1000 lb Extreme Load Chair Bases", "24/7 911 Dispatch Control Chairs", "24/7 Security Monitoring Chairs", "Air Traffic Control Consoles",
  "Hospital Bariatric Waiting Chairs", "Big and Tall Gaming Chairs", "Heavy Solid-Leather Executive Chairs", "Dual-Shift Call Center Chairs",
  "Industrial Control Room Seating", "Heavy Drafting Chairs with Footring", "Plus-Size Home Office Mesh Chairs", "Reinforced Aluminum 5-Star Bases",
  "Heavy Steel-Frame Reclining Chairs", "Wide-Seat 24-Inch Executive Chairs", "Tall-Back 400 lb Ergonomic Chairs", "Heavy-Duty IKEA 10 mm Chairs",
  "Heavy-Duty Threaded 3/8-16 Stools", "Heavy-Duty M10 Metric Stools", "Heavy-Duty High-Pile Carpet Sets", "Heavy-Duty Hardwood Safe Sets",
  "Heavy-Duty Ceramic Tile Sets", "Heavy-Duty Locking Brake Sets", "Heavy-Duty Low-Profile 2-Inch Sets", "Heavy-Duty 3-Inch Rollerblade Sets",
  "Heavy-Duty 4-Inch Carpet Sets", "Heavy-Duty Soft Twin-Wheel Sets", "Heavy-Duty Anti-Flat-Spot PU Sets", "Heavy-Duty Dual-Bearing Swivel Sets",
  "Heavy-Duty Cast-Iron Core Sets", "Heavy-Duty Aluminum Core Sets", "Heavy-Duty Stainless Steel Fork Sets", "Heavy-Duty Broadcast Studio Chairs",
  "Heavy-Duty Engineering Lab Chairs", "Heavy-Duty Mechanic Shop Stools", "Heavy-Duty Dental Assistant Stools", "Heavy-Duty Warehouse Desk Chairs",
  "Heavy-Duty Big and Tall Serta Chairs", "Heavy-Duty Shaquille O'Neal Chairs", "Heavy-Duty Secretlab TITAN XL", "Heavy-Duty Steelcase Leap Plus",
];

const c7Trans = [];
for (const hd of C7_DUTY) {
  c7Trans.push({
    slug: `best-replacement-casters-${hd}`,
    primaryKeyword: `best replacement casters for ${hd.toLowerCase()}`,
    secondaryKeywords: [`steel fork casters ${hd.toLowerCase()}`, `abec 7 heavy duty wheels ${hd.toLowerCase()}`, `non bending stem ${hd.toLowerCase()}`, `high capacity chair wheels`],
    searchIntentSummary: `Commercial heavy-duty replacement caster review for ${hd}.`,
    title: `Best Replacement Casters for ${hd}`,
    metaDescription: `Compare reinforced steel-yoke, precision-bearing casters built to hold ${hd} safely across hardwood and carpet without bending.`,
    amazonProductFocus: `${hd} Heavy-Duty Steel-Yoke Casters`,
  });
  c7Trans.push({
    slug: `best-hardwood-and-carpet-wheels-${hd}`,
    primaryKeyword: `best hardwood and carpet wheels for ${hd.toLowerCase()}`,
    secondaryKeywords: [`floor safe heavy casters ${hd.toLowerCase()}`, `anti flat spot pu wheels ${hd.toLowerCase()}`, `608zz bearing casters ${hd.toLowerCase()}`, `reinforced wheel set`],
    searchIntentSummary: `Commercial multi-surface heavy-duty wheel comparison for ${hd}.`,
    title: `Best Floor-Safe Heavy Wheels for ${hd}`,
    metaDescription: `Protect floors under ${hd} with 85A–90A bonded polyurethane heavy-duty wheels that resist flat-spotting and bearing blowout.`,
    amazonProductFocus: `${hd} Floor-Safe Heavy-Duty Wheels`,
  });
}

const c7Info = [];
for (const hd of C7_DUTY) {
  c7Info.push({
    slug: `dynamic-load-rating-math-${hd}`,
    primaryKeyword: `caster dynamic load calculation for ${hd.toLowerCase()}`,
    secondaryKeywords: [`3 wheel uneven floor load formula`, `static vs dynamic caster rating`, `safety factor ${hd.toLowerCase()}`, `per wheel load math`],
    searchIntentSummary: `Dynamic 3-point vs 5-point load-rating engineering guide for ${hd}.`,
    title: `Dynamic Load Math for ${hd} (Why 3 Wheels Carry All)`,
    metaDescription: `Use the 3-wheel uneven-floor load formula to pick safe caster ratings for ${hd} and prevent sudden stem shearing.`,
    amazonProductFocus: `${hd} Certified Load-Rated Casters`,
  });
  c7Info.push({
    slug: `prevent-bent-stems-and-cracked-bases-${hd}`,
    primaryKeyword: `how to prevent bent caster stems on ${hd.toLowerCase()}`,
    secondaryKeywords: [`nylon vs aluminum base socket ${hd.toLowerCase()}`, `bent 11mm grip ring stem`, `fork thickness steel gauge`, `fix leaning chair wheel`],
    searchIntentSummary: `Stem-bending and nylon-socket failure diagnostics for ${hd}.`,
    title: `Stem & Socket Fix: ${hd.replace(/^Heavy-Duty\s+/i, "")}`,
    metaDescription: `Diagnose stem bend, steel fork spreading, and nylon socket ovaling on ${hd}, plus when to upgrade the five-star base.`,
    amazonProductFocus: `${hd} Reinforced Steel Stem Casters`,
  });
  c7Info.push({
    slug: `bearing-flat-spotting-guide-${hd}`,
    primaryKeyword: `how to stop wheel flat spotting on ${hd.toLowerCase()}`,
    secondaryKeywords: [`85a vs 75a polyurethane flat spot`, `608zz bearing crush resistance`, `overnight wheel denting ${hd.toLowerCase()}`, `wheel core material strength`],
    searchIntentSummary: `Polyurethane durometer and bearing flat-spotting prevention for ${hd}.`,
    title: `Stop Polyurethane Flat-Spotting on ${hd}`,
    metaDescription: `Learn why ultra-soft urethane develops flat spots under ${hd} and how 85A bonded cores with 608ZZ bearings stay round.`,
    amazonProductFocus: `${hd} Anti-Flat-Spot Bonded PU Casters`,
  });
}

// --- CLUSTER 8: tile-concrete-specialty-surfaces (85 trans / 130 info) ---
const C8_SURFACES = [
  "Ceramic Tile With 1/4-Inch Grout", "Porcelain Tile With Narrow Grout", "Natural Travertine Stone", "Polished Marble Floors",
  "Honed Slate Stone Tile", "Saltillo Terracotta Tile", "Quarry Tile Floors", "Unfinished Basement Concrete",
  "Polished Stained Concrete", "Epoxy Garage Workshop Floor", "Sealed Garage Concrete", "Terrazzo Commercial Flooring",
  "Tempered Glass Chair Mats", "Polycarbonate Hard-Floor Mats", "Polycarbonate Carpet Chair Mats", "Thick 3mm PVC Chair Mats",
  "Bamboo Roll-Up Chair Mats", "Upstairs Apartment Hardwood Noise", "Downstairs Neighbor Acoustic Quiet", "Recording Studio Control Room",
  "ESD Anti-Static Electronics Bench", "Cleanroom Conductive Vinyl Floors", "Hospital Resilient Sheet Vinyl", "VCT Commercial Composite Tile",
  "Gym Interlocking Rubber Tiles", "Horse-Stall Rubber Workshop Mats", "Outdoor Covered Patio Pavers", "Heated Radiant Tile Floors",
  "Wood-Look Porcelain Plank Tile", "Hexagon Mosaic Tile Floors", "Brick Paver Sunroom Floors", "Microcement Seamless Floors",
  "Painted Plywood Subfloors", "Cork-Backed Acoustic Tile", "Commercial Epoxy Lab Floors", "Server Room Raised Access Floors",
  "Drafting Studio Concrete Floors", "Loft Apartment Raw Concrete", "Limestone Hallway Tile", "Granite Polished Study Floors",
  "Quartz Composite Flooring", "Anti-Fatigue Standing Desk Mats", "Acoustic Underlayment Laminate",
  "Epoxy-Coated Basement Studio Floors", "Honed Basalt Stone Tile Floors",
];

const c8Trans = [];
for (const sf of C8_SURFACES) {
  c8Trans.push({
    slug: `best-office-chair-casters-${sf}`,
    primaryKeyword: `best office chair casters for ${sf.toLowerCase()}`,
    secondaryKeywords: [`quiet chair wheels ${sf.toLowerCase()}`, `polyurethane casters ${sf.toLowerCase()}`, `replacement casters ${sf.toLowerCase()}`, `floor safe wheels ${sf.toLowerCase()}`],
    searchIntentSummary: `Commercial replacement caster comparison for ${sf}.`,
    title: `Best Office Chair Casters for ${sf}`,
    metaDescription: `Compare cushioned, low-noise polyurethane and specialty replacement casters engineered specifically for ${sf}.`,
    amazonProductFocus: `${sf} Cushioned Polyurethane Casters`,
  });
  c8Trans.push({
    slug: `best-quiet-soft-tread-wheels-${sf}`,
    primaryKeyword: `best quiet soft tread wheels for ${sf.toLowerCase()}`,
    secondaryKeywords: [`low decibel chair casters ${sf.toLowerCase()}`, `shock absorbing chair wheels ${sf.toLowerCase()}`, `non marking casters ${sf.toLowerCase()}`, `smooth roll ${sf.toLowerCase()}`],
    searchIntentSummary: `Commercial low-noise, shock-absorbing caster review for ${sf}.`,
    title: `Best Quiet Shock-Absorbing Wheels for ${sf}`,
    metaDescription: `Eliminate chatter, vibration, and surface marks on ${sf} with high-rebound soft polyurethane chair casters.`,
    amazonProductFocus: `${sf} Quiet Shock-Absorbing Casters`,
  });
}

const c8Info = [];
for (const sf of C8_SURFACES) {
  c8Info.push({
    slug: `noise-decibel-and-vibration-guide-${sf}`,
    primaryKeyword: `how to make chair wheels quieter on ${sf.toLowerCase()}`,
    secondaryKeywords: [`reduce chair rolling noise ${sf.toLowerCase()}`, `decibel reduction polyurethane casters`, `grout vibration physics ${sf.toLowerCase()}`, `downstairs neighbor noise fix`],
    searchIntentSummary: `Acoustic decibel and vibration transmission guide for ${sf}.`,
    title: `Make Office Chair Wheels Quieter on ${sf} (dB Guide)`,
    metaDescription: `See how wheel tread softness, bearing precision, and tire curvature drop structure-borne noise by 12–18 dB on ${sf}.`,
    amazonProductFocus: `${sf} Quiet Polyurethane Casters`,
  });
  c8Info.push({
    slug: `surface-wear-and-traction-science-${sf}`,
    primaryKeyword: `caster traction and wear guide for ${sf.toLowerCase()}`,
    secondaryKeywords: [`wheel slip control ${sf.toLowerCase()}`, `tread durability ${sf.toLowerCase()}`, `avoid cracking mats ${sf.toLowerCase()}`, `grit cleaning ${sf.toLowerCase()}`],
    searchIntentSummary: `Traction, slip resistance, and tread-wear engineering guide for ${sf}.`,
    title: `Caster Traction, Drift & Tread Wear on ${sf}`,
    metaDescription: `Balance smooth rolling against unwanted chair drift and abrasive wear when selecting replacement wheels for ${sf}.`,
    amazonProductFocus: `${sf} High-Durability Chair Casters`,
  });
  c8Info.push({
    slug: `seat-height-and-wheel-diameter-guide-${sf}`,
    primaryKeyword: `best caster wheel diameter for ${sf.toLowerCase()}`,
    secondaryKeywords: [`2 inch vs 3 inch wheels on ${sf.toLowerCase()}`, `grout bridging diameter math`, `seat height change ${sf.toLowerCase()}`, `clearance check ${sf.toLowerCase()}`],
    searchIntentSummary: `Wheel diameter selection and seat-height impact guide for ${sf}.`,
    title: `2" vs 3" Wheel Diameter on ${sf}: Comfort & Height`,
    metaDescription: `Compare how 50 mm, 65 mm, and 75 mm caster wheels bridge joints and shift seat height on ${sf}.`,
    amazonProductFocus: `${sf} Matched-Diameter Casters`,
  });
}

// --- CLUSTER 9: specialty-furniture-stool-casters (80 trans / 120 info) ---
const C9_FURNITURE = [
  "Vintage Solid Oak Banker Chairs", "Antique Swivel Wooden Desk Chairs", "Rolling Dining Captain Chairs", "Kitchen Table Caster Armchairs",
  "Game Room Poker Chairs", "Hair Salon Hydraulic Styling Stools", "Barber Shop Cutting Stools", "Medical Exam Rolling Stools",
  "Dental Assistant Saddle Stools", "Veterinary Clinic Exam Stools", "Tattoo Artist Rolling Stools", "Esthetician Spa Facial Stools",
  "Architectural Drafting Stools", "Standing Desk Perch Stools", "Laboratory High-Bench Stools", "Mechanic Garage Creeper Seats",
  "Woodworking Shop Rolling Stools", "Sewing & Quilting Craft Chairs", "Music Producer Mixing Chairs", "Drum Throne Rolling Bases",
  "Piano & Organ Studio Chairs", "Classroom Teacher Rolling Chairs", "Library Solid Wood Reading Chairs", "Mid-Century Modern Shell Chairs",
  "Leather Club Swivel Chairs", "Upholstered Barrel Accent Chairs", "Home Bar Counter Swivel Stools", "Hospital Nurse Station Stools",
  "Optometrist Diagnostic Stools", "Physical Therapy Rolling Stools", "Nail Salon Pedicure Stools", "Jewelry Bench Swivel Chairs",
  "Watchmaker Precision Work Stools", "Artist Studio Taboret & Chairs", "Commercial Conference Leather Chairs", "Church & Auditorium Wood Chairs",
  "Vintage Steelcase Tanker Chairs", "Mid-Century Goodform Aluminum Chairs", "Retro Vinyl Kitchen Caster Chairs", "Rolling Gaming Rocker Pedestals",
];

const c9Trans = [];
for (const fn of C9_FURNITURE) {
  c9Trans.push({
    slug: `best-replacement-casters-${fn}`,
    primaryKeyword: `best replacement casters for ${fn.toLowerCase()}`,
    secondaryKeywords: [`${fn.toLowerCase()} replacement wheels`, `hardwood safe ${fn.toLowerCase()} casters`, `exact stem ${fn.toLowerCase()} wheels`, `upgrade ${fn.toLowerCase()} casters`],
    searchIntentSummary: `Commercial replacement caster comparison for ${fn}.`,
    title: `Best Replacement Casters for ${fn}`,
    metaDescription: `Compare exact-stem, floor-safe replacement casters engineered for ${fn}, covering grip-neck sleeves, threaded mounts, and seat height.`,
    amazonProductFocus: `${fn} Replacement Casters`,
  });
  c9Trans.push({
    slug: `best-hardwood-and-tile-wheels-${fn}`,
    primaryKeyword: `best hardwood and tile wheels for ${fn.toLowerCase()}`,
    secondaryKeywords: [`soft urethane ${fn.toLowerCase()} casters`, `quiet rolling ${fn.toLowerCase()} wheels`, `non marking ${fn.toLowerCase()} casters`, `hair free ${fn.toLowerCase()} wheels`],
    searchIntentSummary: `Commercial hardwood and clinic-tile wheel review for ${fn}.`,
    title: `Best Floor-Safe Wheels for ${fn} (Wood & Tile)`,
    metaDescription: `Upgrade noisy factory wheels on ${fn} to soft polyurethane or antique-style floor-safe casters that glide silently.`,
    amazonProductFocus: `${fn} Hardwood & Tile Casters`,
  });
}

const c9Info = [];
for (const fn of C9_FURNITURE) {
  c9Info.push({
    slug: `stem-and-socket-measurement-guide-${fn}`,
    primaryKeyword: `how to measure caster stems on ${fn.toLowerCase()}`,
    secondaryKeywords: [`what stem fits ${fn.toLowerCase()}`, `${fn.toLowerCase()} socket sleeve size`, `grip neck vs grip ring ${fn.toLowerCase()}`, `measure ${fn.toLowerCase()} wheels`],
    searchIntentSummary: `Stem and socket measurement guide specifically for ${fn}.`,
    title: `How to Measure Caster Stems on ${fn}`,
    metaDescription: `Identify whether ${fn} use 11 mm grip-ring, 3/8" grip-neck wood sockets, or threaded stems before ordering replacements.`,
    amazonProductFocus: `${fn} Exact-Stem Caster Set`,
  });
  c9Info.push({
    slug: `maintenance-and-hair-removal-guide-${fn}`,
    primaryKeyword: `how to clean and maintain casters on ${fn.toLowerCase()}`,
    secondaryKeywords: [`remove tangled hair ${fn.toLowerCase()} wheels`, `lubricate ${fn.toLowerCase()} bearings`, `disinfect ${fn.toLowerCase()} casters`, `fix wobbly ${fn.toLowerCase()} legs`],
    searchIntentSummary: `Maintenance, hair clearing, and socket-care tutorial for ${fn}.`,
    title: `Clean, Lubricate & Maintain Casters on ${fn}`,
    metaDescription: `Keep ${fn} rolling smoothly with safe axle hair-clearing, PTFE lubrication, and wood-leg or chrome-base socket checks.`,
    amazonProductFocus: `${fn} Easy-Clean Replacement Casters`,
  });
  c9Info.push({
    slug: `seat-height-and-stability-guide-${fn}`,
    primaryKeyword: `seat height and stability guide for ${fn.toLowerCase()} casters`,
    secondaryKeywords: [`wheel diameter shift ${fn.toLowerCase()}`, `prevent tipping ${fn.toLowerCase()}`, `bell glides vs wheels ${fn.toLowerCase()}`, `mount height ${fn.toLowerCase()}`],
    searchIntentSummary: `Seat-height impact and center-of-gravity stability guide for ${fn}.`,
    title: `Seat-Height & Tip-Safety Guide for ${fn} Casters`,
    metaDescription: `Verify wheel diameter, swivel offset, and seat-height delta on ${fn} so ergonomic height and base stability stay rock-solid.`,
    amazonProductFocus: `${fn} Height-Matched Casters`,
  });
}

// --- CLUSTER 10: caster-materials-comparisons-maintenance (75 trans / 110 info) ---
const C10_TOPICS = [
  "Clear Polyurethane vs Matte Black Rollerblade Casters", "Soft Twin-Wheel Urethane vs Hard Nylon OEM Casters",
  "Single-Wheel Rollerblade vs Dual-Wheel Hooded Casters", "2-Inch vs 3-Inch Office Chair Caster Sets",
  "3-Inch vs 4-Inch Heavy Carpet Caster Sets", "2.5-Inch Soft PU vs 3-Inch Rollerblade Casters",
  "ABEC-7 vs Standard Unsealed Ball-Bearing Casters", "Aluminum-Core vs Nylon-Core Polyurethane Wheels",
  "Hooded vs Unhooded Office Chair Casters", "Rubber Tread vs Cast Polyurethane Chair Wheels",
  "Thermoplastic Elastomer TPE vs Polyurethane Casters", "Hard Nylon vs Soft Polyamide Chair Casters",
  "OEM Herman Miller C7 vs Aftermarket Rollerblade Wheels", "OEM Steelcase Hard-Floor vs Aftermarket Soft PU",
  "OEM IKEA Brake Casters vs Aftermarket 10 mm PU", "Locking Brake vs Gravity-Brake Office Casters",
  "Dual-Lock vs Wheel-Only Brake Chair Casters", "Bell Glides vs Low-Profile 1.5-Inch Casters",
  "Bulk 10-Pack Office Fleet Caster Kits", "Bulk 25-Pack Corporate Replacement Caster Kits",
  "Bulk 50-Pack Facility Maintenance Caster Cartons", "Budget Caster Sets Under $20",
  "Mid-Range Caster Sets $25 to $35", "Premium Precision-Bearing Sets $40 to $65",
  "Clear Smoked vs Solid Color Polyurethane Casters", "White Minimalist Aesthetic Office Chair Casters",
  "Brushed Brass & Gold Accent Office Chair Casters", "Matte Chrome Executive Replacement Casters",
  "Stainless Steel Corrosion-Proof Chair Casters", "High-Rebound 78A vs Firm 88A Polyurethane Sets",
  "Wide-Contact 24 mm vs Narrow 18 mm Rollerblade Wheels", "Dual-Raceway vs Single-Raceway Swivel Casters",
  "Dust-Shielded vs Open-Axle Office Chair Casters", "Quick-Release Tool-Free Cleanable Casters",
  "Replacement Caster + Heavy-Duty 5-Star Base Bundles", "Replacement Caster + Class-4 Gas Cylinder Bundles",
  "11 mm Universal vs 10 mm IKEA Multi-Chair Office Packs", "Eco-Friendly Non-Staining Urethane Caster Sets",
  "High-Temp Radiant-Floor Safe Polyurethane Sets",
];

const c10Trans = [];
for (const tp of C10_TOPICS) {
  c10Trans.push({
    slug: `compare-${tp}`,
    primaryKeyword: `${tp.toLowerCase()} comparison`,
    secondaryKeywords: [`${tp.toLowerCase()} review`, `which is better ${tp.toLowerCase()}`, `floor test ${tp.toLowerCase()}`, `seat height ${tp.toLowerCase()}`],
    searchIntentSummary: `Direct commercial head-to-head buying comparison: ${tp}.`,
    title: `${tp}: Hands-On Buying Comparison`,
    metaDescription: `Head-to-head review of ${tp} across hardwood, LVP, carpet rolling resistance, bearing life, and exact seat-height delta.`,
    amazonProductFocus: `${tp} Top-Rated Replacement Sets`,
  });
  c10Trans.push({
    slug: `best-sets-for-${tp}`,
    primaryKeyword: `best replacement sets for ${tp.toLowerCase()}`,
    secondaryKeywords: [`top rated ${tp.toLowerCase()}`, `verified stems ${tp.toLowerCase()}`, `amazon comparison ${tp.toLowerCase()}`, `longevity test ${tp.toLowerCase()}`],
    searchIntentSummary: `Commercial top-pick buying guide focused on ${tp}.`,
    title: `Top Picks: ${tp} (Verified Specs)`,
    metaDescription: `Compare our highest-rated sets for ${tp} with verified stem tolerances, load capacity, and US/ES Amazon availability.`,
    amazonProductFocus: `${tp} Verified Caster Sets`,
  });
}

const c10Info = [];
for (const tp of C10_TOPICS) {
  c10Info.push({
    slug: `engineering-breakdown-${tp}`,
    primaryKeyword: `technical differences in ${tp.toLowerCase()}`,
    secondaryKeywords: [`swivel trail scrub ${tp.toLowerCase()}`, `durometer physics ${tp.toLowerCase()}`, `bearing friction ${tp.toLowerCase()}`, `lifespan math ${tp.toLowerCase()}`],
    searchIntentSummary: `Technical mechanics and material science guide explaining ${tp}.`,
    title: `Engineering Breakdown: ${tp}`,
    metaDescription: `Explore swivel-offset scrub physics, tread durometer, rolling friction, and bearing durability behind ${tp}.`,
    amazonProductFocus: `${tp} Replacement Caster Sets`,
  });
  c10Info.push({
    slug: `maintenance-and-lifespan-${tp}`,
    primaryKeyword: `how long do ${tp.toLowerCase()} last and how to maintain them`,
    secondaryKeywords: [`lubricate ${tp.toLowerCase()} ptfe vs silicone`, `clean bearings ${tp.toLowerCase()}`, `when to replace chair casters`, `stop squeaking ${tp.toLowerCase()}`],
    searchIntentSummary: `Longevity, lubrication, and wear-inspection guide for ${tp}.`,
    title: `Care & Lifespan: ${tp.replace(/^Replacement Caster \+\s+/i, "")}`,
    metaDescription: `Extend caster service life with proper PTFE dry lubrication, grit wiping, and wear checks for ${tp}.`,
    amazonProductFocus: `${tp} Replacement Sets`,
  });
  c10Info.push({
    slug: `plasticizer-staining-and-floor-chemistry-${tp}`,
    primaryKeyword: `do ${tp.toLowerCase()} stain or yellow vinyl and wood floors`,
    secondaryKeywords: [`non marking urethane chemistry`, `yellow stain vinyl floor chair wheels`, `rubber migration vs polyurethane`, `floor finish safety ${tp.toLowerCase()}`],
    searchIntentSummary: `Floor chemistry and plasticizer-migration guide for ${tp}.`,
    title: `Floor Chemistry: ${tp.replace(/^Replacement Caster \+\s+/i, "")}`,
    metaDescription: `Understand plasticizer migration, black-rubber scuffing, and non-marking polyurethane chemistry for ${tp}.`,
    amazonProductFocus: `${tp} Non-Marking Polyurethane Sets`,
  });
}

const CLUSTER_CONFIGS = [
  { id: "chair-brand-model-casters", transTarget: 160, infoTarget: 240, transSpecs: c1Trans, infoSpecs: c1Info },
  { id: "ikea-10mm-stem-casters", transTarget: 90, infoTarget: 135, transSpecs: c2Trans, infoSpecs: c2Info },
  { id: "hardwood-lvp-laminate-casters", transTarget: 110, infoTarget: 165, transSpecs: c3Trans, infoSpecs: c3Info },
  { id: "carpet-rug-chair-casters", transTarget: 100, infoTarget: 150, transSpecs: c4Trans, infoSpecs: c4Info },
  { id: "stem-types-threaded-plate-mounts", transTarget: 110, infoTarget: 165, transSpecs: c5Trans, infoSpecs: c5Info },
  { id: "seat-height-low-profile-glides", transTarget: 95, infoTarget: 145, transSpecs: c6Trans, infoSpecs: c6Info },
  { id: "heavy-duty-bariatric-casters", transTarget: 95, infoTarget: 140, transSpecs: c7Trans, infoSpecs: c7Info },
  { id: "tile-concrete-specialty-surfaces", transTarget: 85, infoTarget: 130, transSpecs: c8Trans, infoSpecs: c8Info },
  { id: "specialty-furniture-stool-casters", transTarget: 80, infoTarget: 120, transSpecs: c9Trans, infoSpecs: c9Info },
  { id: "caster-materials-comparisons-maintenance", transTarget: 75, infoTarget: 110, transSpecs: c10Trans, infoSpecs: c10Info },
];

const allItems = [];
let globalId = 1;

for (const cfg of CLUSTER_CONFIGS) {
  const { trans, info } = buildClusterItems(
    cfg.id,
    cfg.transTarget,
    cfg.infoTarget,
    cfg.transSpecs,
    cfg.infoSpecs
  );

  // Wire strongly connected bidirectional interlinking within each cluster (guarantees 0 orphans)
  for (let i = 0; i < trans.length; i++) {
    const t = trans[i];
    const rel = [
      trans[(i + 1) % trans.length].slug,
      trans[(i + 2) % trans.length].slug,
      info[i % info.length].slug,
      info[(i + 7) % info.length].slug,
    ];
    allItems.push({
      id: `ccm-${String(globalId++).padStart(4, "0")}`,
      type: t.type,
      cluster: t.cluster,
      slug: t.slug,
      primaryKeyword: t.primaryKeyword,
      secondaryKeywords: t.secondaryKeywords,
      searchIntentSummary: t.searchIntentSummary,
      title: t.title,
      metaDescription: t.metaDescription,
      relatedClusterSlugs: [...new Set(rel)].filter((s) => s !== t.slug).slice(0, 4),
      amazonProductFocus: t.amazonProductFocus,
      minWords: t.minWords,
      targetWords: t.targetWords,
      requiresImage: t.requiresImage,
      uniqueVisualBrief: t.uniqueVisualBrief,
      status: "pending",
    });
  }

  for (let i = 0; i < info.length; i++) {
    const inf = info[i];
    const rel = [
      trans[i % trans.length].slug,
      trans[(i + 3) % trans.length].slug,
      info[(i + 1) % info.length].slug,
      info[(i + 2) % info.length].slug,
    ];
    allItems.push({
      id: `ccm-${String(globalId++).padStart(4, "0")}`,
      type: inf.type,
      cluster: inf.cluster,
      slug: inf.slug,
      primaryKeyword: inf.primaryKeyword,
      secondaryKeywords: inf.secondaryKeywords,
      searchIntentSummary: inf.searchIntentSummary,
      title: inf.title,
      metaDescription: inf.metaDescription,
      relatedClusterSlugs: [...new Set(rel)].filter((s) => s !== inf.slug).slice(0, 4),
      amazonProductFocus: inf.amazonProductFocus,
      minWords: inf.minWords,
      targetWords: inf.targetWords,
      requiresImage: false,
      uniqueVisualBrief: null,
      status: "pending",
    });
  }
}

// Compact 1-line-per-object JSON for low token footprint
const lines = [
  "[",
  ...allItems.map((it, idx) => `  ${JSON.stringify(it)}${idx < allItems.length - 1 ? "," : ""}`),
  "]",
];
fs.writeFileSync(OUT_PATH, lines.join("\n") + "\n", "utf8");

const transCount = allItems.filter((i) => i.type === "transactional").length;
const infoCount = allItems.filter((i) => i.type === "informational").length;
const imgCount = allItems.filter((i) => i.requiresImage === true).length;

console.log(
  `Built data/seo-plan.json: ${allItems.length} total (${transCount} transactional, ${infoCount} informational, ${imgCount} requiresImage:true).`
);
