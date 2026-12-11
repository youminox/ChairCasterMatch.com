#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for ChairCasterMatch.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `chaircastermatch-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) and logs distinct visual specs in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/chaircastermatch-images";
const TOKEN = process.env.CCM_IMG_TOKEN || "ccm-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm documentary low-angle framing skimming across a sunlit office floor toward the five-star chair base",
  "50mm shallow depth-of-field close-up highlighting soft polyurethane wheel tread and steel grip-ring stem",
  "three-quarter wide editorial interior perspective showing an ergonomic home office workstation and casters",
  "crisp 45-degree workbench flat-lay displaying replacement caster wheels beside a stainless steel caliper",
  "40mm candid diagonal shot angled down toward hardwood planks and smooth-rolling office casters",
  "85mm crisp macro detail focusing on sealed ball bearings, steel fork yoke, and clear urethane tire",
  "side-profile architectural framing along a modern study floor showing seat height clearance under a desk",
  "overhead editorial arrangement on a warm oak bench displaying replacement stems, lock-nuts, and glides",
  "eye-level close perspective capturing twin-wheel urethane casters transitioning across a woven rug border",
  "low-angle tight framing across large porcelain floor tiles showing cushioned wheel contact over grout",
];

const LIGHTINGS = [
  "soft diffused morning sunlight streaming through sheer linen curtains",
  "crisp neutral 4800K daytime window light with clean soft shadows",
  "warm late-afternoon golden-hour light angled across natural wood grain",
  "bright overcast northern daylight illuminating matte black steel and clear polyurethane",
  "balanced interior architectural daylight reflecting softly off ceramic tile",
  "clean Scandinavian natural side-lighting emphasizing crisp wool rug fibers",
  "bright workshop skylight illumination highlighting machined steel threads and bearings",
];

const SETTINGS = [
  "contemporary architect home office with wide-plank white oak flooring",
  "minimalist Nordic studio beside a light-birch writing desk and wool rug",
  "modern executive study with warm American walnut floors and bookshelves",
  "bright residential office with matte click-lock luxury vinyl plank flooring",
  "cozy suburban home office with plush high-pile neutral residential carpet",
  "clean woodworking workbench with brushed oak top and precision hand tools",
  "modern downtown apartment study with large-format matte porcelain tile",
  "sunlit clinic and design studio with polished limestone floor and chrome stool",
  "heritage library office with classic herringbone parquet and dark oak furniture",
  "industrial-chic control room with slate flooring and brushed aluminum desk legs",
];

const PALETTES = [
  "deep slate navy, warm white oak, clear urethane, brushed stainless steel",
  "matte black, pale Scandinavian birch, soft cream wool, muted amber accent",
  "rich satin walnut, smoked translucent polyurethane, warm charcoal, brass",
  "cool porcelain gray, matte black steel yoke, soft emerald accent, alabaster",
  "warm sandstone carpet, brushed aluminum base, clear urethane, crisp ivory",
  "antique warm brass, turned honey oak, dark espresso parquet, cream linen",
  "clinical chrome silver, frosted translucent polyurethane, pale limestone, sage",
  "industrial gunmetal steel, machined aluminum core, matte slate, amber highlight",
];

export function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

export function countExistingImagesOnDisk() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function buildUniquePromptParts(item, index, usedPrompts) {
  const usedSignatures = new Set(usedPrompts.map((u) => u.signature));
  let chosen = null;

  for (let offset = 0; offset < 64; offset++) {
    const aIdx = (index + offset) % CAMERA_ANGLES.length;
    const lIdx = (index * 3 + offset + 1) % LIGHTINGS.length;
    const sIdx = (index * 5 + offset + 2) % SETTINGS.length;
    const pIdx = (index * 7 + offset + 3) % PALETTES.length;
    const signature = `${aIdx}-${lIdx}-${sIdx}-${pIdx}`;
    if (!usedSignatures.has(signature) || offset === 63) {
      chosen = {
        angle: CAMERA_ANGLES[aIdx],
        lighting: LIGHTINGS[lIdx],
        setting: SETTINGS[sIdx],
        palette: PALETTES[pIdx],
        signature,
      };
      break;
    }
  }

  const subject = item.uniqueVisualBrief || item.amazonProductFocus || item.title;
  const actionByCluster = {
    "chair-brand-model-casters": "ergonomic five-star chair base fitted with precision polyurethane replacement casters gliding smoothly",
    "ikea-10mm-stem-casters": "10 mm grip-ring polyurethane replacement wheels aligned neatly beside a Scandinavian office chair base",
    "hardwood-lvp-laminate-casters": "soft non-marking polyurethane chair casters resting scratch-free across clean finished wood planks",
    "carpet-rug-chair-casters": "large-diameter rollerblade chair wheels straddling thick carpet pile cleanly without sinking",
    "stem-types-threaded-plate-mounts": "precision steel grip-ring and threaded-stem chair casters arranged cleanly for measurement inspection",
    "seat-height-low-profile-glides": "compact low-profile office chair casters and felt bell glides positioned neatly under a wooden desk",
    "heavy-duty-bariatric-casters": "reinforced thick-steel yoke heavy-duty polyurethane casters mounted on a solid metal wheelbase",
    "tile-concrete-specialty-surfaces": "cushioned high-rebound polyurethane chair wheels bridging ceramic tile grout lines smoothly",
    "specialty-furniture-stool-casters": "specialty antique-brass wood chair casters and chrome hydraulic clinic stool wheels staged cleanly",
    "caster-materials-comparisons-maintenance": "side-by-side comparison of polyurethane rollerblade and soft twin-wheel replacement casters",
  };
  const action = actionByCluster[item.cluster] || "crisp replacement office chair casters arranged cleanly";
  const prompt = `${subject}, ${action}, ${chosen.angle}, set in a ${chosen.setting}, ${chosen.lighting}, color palette of ${chosen.palette}`;

  return {
    slug: item.slug,
    subject,
    action,
    setting: chosen.setting,
    lighting: chosen.lighting,
    palette: chosen.palette,
    angle: chosen.angle,
    signature: chosen.signature,
    prompt,
  };
}

async function optimizeWebpUnder100KB(buffer) {
  let width = 840;
  let quality = 74;
  let out = await sharp(buffer)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (out.length >= MAX_BYTES && quality > 28) {
    quality -= 8;
    if (quality <= 46 && width > 680) width = 680;
    out = await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (out.length >= MAX_BYTES) {
    out = await sharp(buffer)
      .resize({ width: 560, withoutEnlargement: true })
      .webp({ quality: 28, effort: 6 })
      .toBuffer();
  }

  const meta = await sharp(out).metadata();
  return {
    buffer: out,
    bytes: out.length,
    width: meta.width || width,
    height: meta.height || Math.round((width * 2) / 3),
  };
}

export async function generateImageForItem(item, index, usedPrompts) {
  if (!item || item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(
      `FORBIDDEN: Image generation is strictly prohibited unless type==="transactional" && requiresImage===true (${item?.slug})`
    );
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const stat = fs.statSync(outPath);
    if (stat.size > 0 && stat.size < MAX_BYTES) {
      const meta = await sharp(outPath).metadata();
      return {
        slug: item.slug,
        imagePath: `/images/articles/${item.slug}.webp`,
        bytes: stat.size,
        width: meta.width || 840,
        height: meta.height || 560,
        cached: true,
      };
    }
  }

  // HARD PROJECT-WIDE IMAGE CAP GUARD (MAX_TOTAL_IMAGES = 20)
  const existingDiskCount = countExistingImagesOnDisk();
  const existingLoggedSlugs = new Set(usedPrompts.map((u) => u.slug));
  if (
    existingDiskCount >= MAX_TOTAL_IMAGES ||
    (!existingLoggedSlugs.has(item.slug) && existingLoggedSlugs.size >= MAX_TOTAL_IMAGES)
  ) {
    throw new Error(
      `STRICT IMAGE CAP REACHED (${existingDiskCount}/${MAX_TOTAL_IMAGES} on disk, ${existingLoggedSlugs.size}/${MAX_TOTAL_IMAGES} logged): Blocking API call for ${item.slug}`
    );
  }

  const parts = buildUniquePromptParts(item, index, usedPrompts);

  let data = null;
  let lastErr = null;
  const delays = [3000, 8000, 15000, 25000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-ccm-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt: parts.prompt,
          size: "landscape",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok && json.b64_json) {
        data = json;
        break;
      }
      const errText = String(json.error || res.status);
      lastErr = new Error(`Image API failed for ${item.slug}: ${errText}`);
      if (/billing|insufficient_quota|invalid_api_key|model_not_found/i.test(errText)) {
        throw lastErr;
      }
      if (res.status < 500 && res.status !== 429) break;
    } catch (err) {
      lastErr = err;
      if (/billing|insufficient_quota|invalid_api_key|model_not_found/i.test(String(err))) throw err;
    }
    if (attempt < delays.length) {
      await new Promise((r) => setTimeout(r, delays[attempt]));
    }
  }

  if (!data?.b64_json) {
    throw lastErr || new Error(`Image API failed for ${item.slug}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const opt = await optimizeWebpUnder100KB(rawBuf);
  if (opt.bytes >= MAX_BYTES) {
    throw new Error(`Optimized image still >= 100 KB (${opt.bytes} bytes) for ${item.slug}`);
  }

  fs.writeFileSync(outPath, opt.buffer);

  const record = {
    slug: item.slug,
    subject: parts.subject,
    action: parts.action,
    setting: parts.setting,
    lighting: parts.lighting,
    palette: parts.palette,
    angle: parts.angle,
    signature: parts.signature,
    prompt: parts.prompt,
    model: data.model || "gpt-image-2.5-flare",
    quality: "low",
    output_format: "webp",
    bytes: opt.bytes,
    width: opt.width,
    height: opt.height,
    createdAt: new Date().toISOString(),
  };

  const existingIdx = usedPrompts.findIndex((u) => u.slug === item.slug);
  if (existingIdx >= 0) usedPrompts[existingIdx] = record;
  else usedPrompts.push(record);

  return {
    slug: item.slug,
    imagePath: `/images/articles/${item.slug}.webp`,
    bytes: opt.bytes,
    width: opt.width,
    height: opt.height,
    cached: false,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const slug = process.argv[2];
  if (!slug) {
    console.error("Usage: node scripts/generate-image.mjs <transactional-slug>");
    process.exit(1);
  }
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const idx = plan.findIndex((i) => i.slug === slug);
  if (idx < 0) {
    console.error(`Slug not found in data/seo-plan.json: ${slug}`);
    process.exit(1);
  }
  const used = loadUsedPrompts();
  const result = await generateImageForItem(plan[idx], idx, used);
  saveUsedPrompts(used);
  console.log(JSON.stringify(result, null, 2));
}
