export const SITE_NAME = "ChairCasterMatch";
export const SITE_DOMAIN = "ChairCasterMatch.com";
export const SITE_URL = "https://chaircastermatch.com";
export const SITE_TAGLINE =
  "Office Chair Replacement Caster Finder, Stem Measurement Guides & Seat-Height Calculator";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const ITEMS_PER_HUB_PAGE = 40;
export const MAX_PROJECT_IMAGES = 20;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterDef {
  id: string;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
  transactionalTarget: number;
  informationalTarget: number;
  imageTarget: number;
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: "chair-brand-model-casters",
    name: "Chair Brand & Model Replacement Casters (Herman Miller, Steelcase, Secretlab & More)",
    shortName: "Chair Brands",
    eyebrow: "OEM Stem Fit & Upgrades",
    description:
      "Verified 11x22 mm grip-ring caster upgrades, socket depths, and seat-height delta math for Herman Miller, Steelcase, Secretlab, Haworth, Humanscale, HON, Staples, and Autonomous chairs.",
    transactionalTarget: 160,
    informationalTarget: 240,
    imageTarget: 2,
  },
  {
    id: "ikea-10mm-stem-casters",
    name: "IKEA 10x22 mm Grip-Ring Stem Casters & Brake Replacements",
    shortName: "IKEA 10 mm Stems",
    eyebrow: "10 mm vs 11 mm Socket Spec",
    description:
      "Dedicated 10x22 mm replacement casters for IKEA Markus, Jarvfjallet, Millberget, Matchspel, Flintan, and Langfjall chairs, plus pressure-sensitive safety-brake removal guides.",
    transactionalTarget: 90,
    informationalTarget: 135,
    imageTarget: 2,
  },
  {
    id: "hardwood-lvp-laminate-casters",
    name: "Hardwood, Engineered Wood, LVP & Laminate Floor-Safe Casters",
    shortName: "Hardwood & LVP",
    eyebrow: "75A–85A Soft Polyurethane",
    description:
      "Scratch-free polyurethane rollerblade wheels and soft twin-wheel TPE casters engineered to protect solid oak, walnut, pine, bamboo, matte LVP click-lock planks, and floating laminate.",
    transactionalTarget: 110,
    informationalTarget: 165,
    imageTarget: 2,
  },
  {
    id: "carpet-rug-chair-casters",
    name: "High-Pile Carpet, Plush Shag & Area Rug Chair Casters",
    shortName: "Carpet & Rugs",
    eyebrow: "Low Rolling Resistance",
    description:
      "Oversized 3-inch and 4-inch rollerblade casters and wide-tread dual wheels built to glide smoothly across high-pile residential carpet, wool area rugs, and thick padding without a chair mat.",
    transactionalTarget: 100,
    informationalTarget: 150,
    imageTarget: 2,
  },
  {
    id: "stem-types-threaded-plate-mounts",
    name: "Stem Measurement Guides: Grip-Ring, Threaded (UNC/Metric) & Top-Plate Mounts",
    shortName: "Stems & Mounts",
    eyebrow: "11x22 mm, 3/8-16, M8/M10",
    description:
      "Step-by-step caliper, wrench, and household measurement guides for universal 7/16\"x7/8\" grip-ring stems, wood grip-neck sleeves, UNC/metric threaded rods, and 4-bolt top plates.",
    transactionalTarget: 110,
    informationalTarget: 165,
    imageTarget: 2,
  },
  {
    id: "seat-height-low-profile-glides",
    name: "Seat-Height Delta Control, Low-Profile Casters, Locking Wheels & Bell Glides",
    shortName: "Height & Glides",
    eyebrow: "Exact Seat-Height Delta",
    description:
      "Control how much your seat rises or drops after a wheel swap: zero-rise 2-inch soft PU casters, stationary felt bell glides, dual-locking sim-rig casters, and tall 3-inch height risers.",
    transactionalTarget: 95,
    informationalTarget: 145,
    imageTarget: 2,
  },
  {
    id: "heavy-duty-bariatric-casters",
    name: "Heavy-Duty, Big & Tall (350–1,000 lb) & 24/7 Dispatch Chair Casters",
    shortName: "Heavy-Duty",
    eyebrow: "Steel Yokes & ABEC-7",
    description:
      "Reinforced stamped-steel brackets, aluminum-core polyurethane tires, and precision 608ZZ ball bearings engineered for 350–1,000 lb dynamic loads without bent stems or flat-spotting.",
    transactionalTarget: 95,
    informationalTarget: 140,
    imageTarget: 2,
  },
  {
    id: "tile-concrete-specialty-surfaces",
    name: "Ceramic Tile Grout, Concrete, Epoxy, Chair Mats & Anti-Static ESD Casters",
    shortName: "Tile, Mats & ESD",
    eyebrow: "Quiet Grout-Bridging Tread",
    description:
      "Shock-absorbing polyurethane casters that bridge wide tile grout lines silently, preserve tempered glass and polycarbonate floor mats, and meet ESD cleanroom resistance specs.",
    transactionalTarget: 85,
    informationalTarget: 130,
    imageTarget: 2,
  },
  {
    id: "specialty-furniture-stool-casters",
    name: "Banker Chairs, Dining Chairs, Drafting Stools, Salon & Medical Stool Casters",
    shortName: "Stools & Wood",
    eyebrow: "Brass Hooded & Hair-Free",
    description:
      "Vintage antique-brass hooded ball casters for solid wood banker chairs, hair-free unhooded clinic and barber stool wheels, drafting footring chairs, and shop creeper seats.",
    transactionalTarget: 80,
    informationalTarget: 120,
    imageTarget: 2,
  },
  {
    id: "caster-materials-comparisons-maintenance",
    name: "Rollerblade vs Soft Twin-Wheel Comparisons, Brand Showdowns & Bearing Care",
    shortName: "Comparisons & Care",
    eyebrow: "Lab Specs & Maintenance",
    description:
      "Head-to-head engineering showdowns between single-wheel rollerblade polyurethane, dual-wheel urethane, and hard nylon—plus swivel-scrub physics, fleet bulk kits, and bearing lubrication.",
    transactionalTarget: 75,
    informationalTarget: 110,
    imageTarget: 2,
  },
];

export function getClusterById(id: string): ClusterDef | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
