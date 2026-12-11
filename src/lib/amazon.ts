export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  categoryType:
    | "hardwood-pu"
    | "ikea-10mm"
    | "carpet-heavy"
    | "low-profile"
    | "threaded-plate"
    | "specialty";
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
  estimatedPrice?: string;
}

/**
 * Official Amazon Affiliate geo-router (viniloretro pattern):
 * - USA & International (US): amazon.com with tag=charlielingan-20
 * - Spain & Europe (ES): amazon.es with tag=charlielingan-21
 */
export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinUS" | "asinES" | "queryUS" | "queryES">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const CHAIR_CASTER_CATALOG: Record<string, AmazonProductRecommendation> = {
  UNIVERSAL_11MM_HARDWOOD_PU: {
    id: "universal-11mm-hardwood-pu",
    badge: "Universal 11x22 mm · Hardwood Safe",
    title: "3-Inch Heavy-Duty Polyurethane Rollerblade Office Chair Casters (Set of 5)",
    subtitle:
      "Universal 11x22 mm (7/16\"x7/8\") grip-ring steel stem for Herman Miller, Steelcase, Secretlab, Haworth & standard office chairs.",
    features: [
      "Soft 80A encased polyurethane tread glides scratch-free on oak, walnut, LVP & laminate",
      "Precision ABEC-7 / 608ZZ ball bearings eliminate squeaks and carpet snagging",
      "650 lb dynamic set rating · Seat-height change: +0.75 in (+19 mm) vs 2\" OEM wheels",
    ],
    categoryType: "hardwood-pu",
    queryUS: "3 inch heavy duty polyurethane rollerblade office chair casters 11x22mm set of 5",
    queryES: "ruedas silla oficina poliuretano 11mm parquet silenciosas juego 5",
    ctaLabel: "Check 11 mm Sets on Amazon",
    estimatedPrice: "$24–$38",
  },
  IKEA_10MM_STEM_PU: {
    id: "ikea-10mm-stem-pu",
    badge: "Verified IKEA 10x22 mm Stem",
    title: "10x22 mm Grip-Ring Polyurethane Replacement Casters for IKEA Chairs (Set of 5)",
    subtitle:
      "Precision 10 mm (3/8\") stem diameter engineered exclusively for IKEA Markus, Jarvfjallet, Millberget, Matchspel & Flintan bases.",
    features: [
      "Replaces frustrating IKEA weight-activated locking casters with smooth free-rolling glide",
      "Zero stem wobble—exact 10x22 mm circlip tolerance unlike loose generic 11 mm adapters",
      "Non-marking soft polyurethane protects hardwood, birch laminate & woven rugs",
    ],
    categoryType: "ikea-10mm",
    queryUS: "10mm stem office chair casters for IKEA Markus hardwood polyurethane set of 5",
    queryES: "ruedas silla IKEA 10mm poliuretano parquet Markus Millberget",
    ctaLabel: "Compare IKEA 10 mm Sets on Amazon",
    estimatedPrice: "$22–$34",
  },
  SOFT_TWIN_WHEEL_LVP: {
    id: "soft-twin-wheel-lvp",
    badge: "Zero Seat-Height Increase · LVP & Wood",
    title: "2.5-Inch & 2-Inch Soft Urethane Twin-Wheel Office Chair Casters (11x22 mm)",
    subtitle:
      "Low-profile hooded dual-wheel TPE/urethane casters that protect hardwood and click-lock LVP without raising your seat height.",
    features: [
      "Maintains OEM desk ergonomics (0.0\" to +0.25\" height change vs stock 50–60 mm wheels)",
      "Dual counter-rotating wheels cut swivel scrub torque on floating vinyl seams",
      "Soft non-marring 82A tire ring prevents micro-scratches on matte polyurethane finishes",
    ],
    categoryType: "low-profile",
    queryUS: "soft polyurethane twin wheel office chair casters 2 inch 11mm hardwood floors",
    queryES: "ruedas dobles blandas goma silla oficina 11mm suelo madera parquet",
    ctaLabel: "Check Low-Profile Sets on Amazon",
    estimatedPrice: "$18–$32",
  },
  HIGH_PILE_CARPET_4IN: {
    id: "high-pile-carpet-4in",
    badge: "Plush & High-Pile Carpet Glide",
    title: "3-Inch & 4-Inch Wide-Tread Carpet Office Chair Casters (No Chair Mat Required)",
    subtitle:
      "Large-diameter rollerblade and oversized dual-wheel casters that cut rolling resistance across thick residential carpet and area rugs.",
    features: [
      "Larger wheel radius climbs carpet tufts instead of plowing ruts into dense padding",
      "Shielded bearings keep carpet lint and pet hair out of the axle raceway",
      "Seat-height impact: +0.85 in to +1.45 in depending on 3\" vs 4\" wheel diameter",
    ],
    categoryType: "carpet-heavy",
    queryUS: "office chair casters for thick high pile carpet 3 inch 4 inch heavy duty",
    queryES: "ruedas silla oficina alfombra gruesa moqueta gran diametro 11mm",
    ctaLabel: "Compare Carpet Casters on Amazon",
    estimatedPrice: "$28–$46",
  },
  THREADED_STEM_CASTERS: {
    id: "threaded-stem-casters",
    badge: "Threaded UNC & Metric Mounts",
    title: "3/8\"-16 UNC & Metric M8 / M10 Threaded Stem Polyurethane Chair Casters",
    subtitle:
      "Hardwood-safe threaded screw-in replacement wheels with hex lock-nuts for drafting stools, wood bases, and specialty office seating.",
    features: [
      "Available in exact 3/8\"-16 x 1\", 5/16\"-18, M8x15 mm, and M10x25 mm thread pitches",
      "Includes zinc-plated nylon-insert lock nuts to prevent stem unscrewing on swivel turns",
      "Soft polyurethane tread upgrades noisy factory nylon wheels on tile and wood",
    ],
    categoryType: "threaded-plate",
    queryUS: "3/8-16 threaded stem polyurethane office chair caster wheels hardwood",
    queryES: "ruedas rosca M8 M10 silla oficina poliuretano parquet",
    ctaLabel: "Check Threaded Stem Sizes on Amazon",
    estimatedPrice: "$22–$36",
  },
  BELL_GLIDES_LOCKING: {
    id: "bell-glides-locking",
    badge: "Stationary Conversion & Sim Racing",
    title: "Low-Profile Bell Glides (Felt Bottom) & Dual-Locking Brake Office Chair Casters",
    subtitle:
      "Stop unwanted chair roll on sloped hardwood floors, sim-racing pedal rigs, or petite-user setups needing lower seat height.",
    features: [
      "2-inch bell glides lower seat height by 0.25\" to 0.75\" vs tall rollerblade wheels",
      "Thick felt base pads glide cleanly without scratching engineered wood or tile",
      "Dual-locking brake versions freeze both wheel roll and 360-degree swivel stem",
    ],
    categoryType: "low-profile",
    queryUS: "office chair bell glides with felt pads 11mm stem stationary replacement",
    queryES: "topes fijos silla oficina 11mm fieltro sin ruedas suelo madera",
    ctaLabel: "Compare Glides & Locking Wheels",
    estimatedPrice: "$14–$28",
  },
  HEAVY_DUTY_BARIATRIC: {
    id: "heavy-duty-bariatric",
    badge: "500–1,000 lb Reinforced Steel",
    title: "Heavy-Duty 650–1,000 lb Metal-Core Polyurethane Chair Casters (Set of 5)",
    subtitle:
      "Thickened steel forks, heat-treated 11 mm grip-ring stems, and precision 608ZZ bearings for Big & Tall and 24/7 dispatch chairs.",
    features: [
      "4 mm stamped steel housing prevents fork spreading and bent stems under side-loads",
      "High-durometer 85A–90A bonded polyurethane resists overnight flat-spotting",
      "Dual ball-bearing swivel raceway rotates effortlessly under 300–500+ lb total load",
    ],
    categoryType: "carpet-heavy",
    queryUS: "heavy duty 1000 lb office chair casters big and tall steel stem polyurethane",
    queryES: "ruedas reforzadas silla oficina carga pesada 11mm acero rodamientos",
    ctaLabel: "Check Heavy-Duty Sets on Amazon",
    estimatedPrice: "$29–$49",
  },
  TILE_GROUT_ESD: {
    id: "tile-grout-esd",
    badge: "Quiet Grout-Bridging & Chair Mats",
    title: "Cushioned 3-Inch Soft-Tread Chair Casters for Tile Grout, Concrete & Glass Mats",
    subtitle:
      "High-rebound polyurethane wheels engineered to absorb grout-line chatter in downstairs apartments and protect glass/polycarbonate mats.",
    features: [
      "Wide rounded tire profile bridges 1/4\" ceramic grout joints without rattling",
      "Cuts subfloor rolling noise by 12–18 dB compared to hollow hard-nylon twin wheels",
      "Non-marring tread avoids cracking thin PVC mats or scratching tempered glass",
    ],
    categoryType: "hardwood-pu",
    queryUS: "quiet soft polyurethane office chair casters for ceramic tile grout hardwood",
    queryES: "ruedas silenciosas silla oficina baldosa ceramica juntas poliuretano",
    ctaLabel: "Check Quiet Tile Casters on Amazon",
    estimatedPrice: "$24–$39",
  },
  WOOD_BANKER_SALON_STOOL: {
    id: "wood-banker-salon-stool",
    badge: "Brass Hooded & Hair-Free Stools",
    title: "Antique Brass Wood Chair Socket Casters & Unhooded Hair-Free Salon Stool Wheels",
    subtitle:
      "Grip-neck 3/8\" stem casters with metal socket sleeves for solid wood banker chairs plus tool-free cleanable clinic stool wheels.",
    features: [
      "Includes fluted metal insert sockets to prevent splitting vintage oak chair legs",
      "Unhooded medical/salon models pop open in seconds to clear wrapped hair & lint",
      "Soft urethane outer rims protect polished dining rooms and clinic vinyl floors",
    ],
    categoryType: "specialty",
    queryUS: "grip neck wood chair casters with sockets brass polyurethane salon stool wheels",
    queryES: "ruedas silla madera antigua laton taburete peluqueria anti pelos",
    ctaLabel: "Compare Specialty Casters on Amazon",
    estimatedPrice: "$20–$38",
  },
  COMPARISON_VALUE_PACK: {
    id: "comparison-value-pack",
    badge: "Best Value & Fleet Packs",
    title: "Top-Rated Universal 11x22 mm Polyurethane Office Chair Caster 5-Pack & Fleet Kits",
    subtitle:
      "Lab-compared polyurethane rollerblade and soft twin-wheel replacement sets delivering the best longevity per dollar.",
    features: [
      "Direct tool-free 2-minute snap-in swap for 95% of North American office chairs",
      "Zero floor mat needed on finished hardwood, LVP, ceramic tile, and low-pile carpet",
      "Available in single-chair 5-packs and 10-pack / 25-pack office maintenance bundles",
    ],
    categoryType: "hardwood-pu",
    queryUS: "best rated universal polyurethane office chair replacement caster wheels set of 5",
    queryES: "mejores ruedas repuesto silla oficina 11mm poliuretano pack 5",
    ctaLabel: "Compare Top-Rated Sets on Amazon",
    estimatedPrice: "$19–$35",
  },
};

export function getClusterAmazonProduct(clusterId: string): AmazonProductRecommendation {
  switch (clusterId) {
    case "chair-brand-model-casters":
      return CHAIR_CASTER_CATALOG.UNIVERSAL_11MM_HARDWOOD_PU;
    case "ikea-10mm-stem-casters":
      return CHAIR_CASTER_CATALOG.IKEA_10MM_STEM_PU;
    case "hardwood-lvp-laminate-casters":
      return CHAIR_CASTER_CATALOG.SOFT_TWIN_WHEEL_LVP;
    case "carpet-rug-chair-casters":
      return CHAIR_CASTER_CATALOG.HIGH_PILE_CARPET_4IN;
    case "stem-types-threaded-plate-mounts":
      return CHAIR_CASTER_CATALOG.THREADED_STEM_CASTERS;
    case "seat-height-low-profile-glides":
      return CHAIR_CASTER_CATALOG.BELL_GLIDES_LOCKING;
    case "heavy-duty-bariatric-casters":
      return CHAIR_CASTER_CATALOG.HEAVY_DUTY_BARIATRIC;
    case "tile-concrete-specialty-surfaces":
      return CHAIR_CASTER_CATALOG.TILE_GROUT_ESD;
    case "specialty-furniture-stool-casters":
      return CHAIR_CASTER_CATALOG.WOOD_BANKER_SALON_STOOL;
    case "caster-materials-comparisons-maintenance":
      return CHAIR_CASTER_CATALOG.COMPARISON_VALUE_PACK;
    default:
      return CHAIR_CASTER_CATALOG.UNIVERSAL_11MM_HARDWOOD_PU;
  }
}
