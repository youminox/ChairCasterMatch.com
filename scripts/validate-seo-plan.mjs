#!/usr/bin/env node
/**
 * Deep SEO & Anti-Cannibalization Auditor for ChairCasterMatch.com data/seo-plan.json
 * Verifies:
 * 1. Exact 1,000 transactional + 1,500 informational = 2,500 total URLs
 * 2. Exact 20 requiresImage === true (ALL transactional, ZERO informational)
 * 3. 0 duplicate slugs, primaryKeywords, normalized SERP signatures, titles, metaDescriptions
 * 4. 0 orphan pages (inDegree >= 1 for all 2,500 slugs via relatedClusterSlugs)
 * 5. No years like /2026/ in slugs and valid evergreen URL hygiene
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const EXPECTED_TRANS = 1000;
const EXPECTED_INFO = 1500;
const EXPECTED_TOTAL = 2500;
const EXPECTED_IMAGES = 20;

const errors = [];

const trans = plan.filter((i) => i.type === "transactional");
const info = plan.filter((i) => i.type === "informational");
const imgItems = plan.filter((i) => i.requiresImage === true);
const infoWithImg = info.filter((i) => i.requiresImage === true || i.uniqueVisualBrief !== null);

if (plan.length !== EXPECTED_TOTAL) errors.push(`Expected ${EXPECTED_TOTAL} total items, got ${plan.length}`);
if (trans.length !== EXPECTED_TRANS) errors.push(`Expected ${EXPECTED_TRANS} transactional, got ${trans.length}`);
if (info.length !== EXPECTED_INFO) errors.push(`Expected ${EXPECTED_INFO} informational, got ${info.length}`);
if (imgItems.length !== EXPECTED_IMAGES) errors.push(`Expected ${EXPECTED_IMAGES} requiresImage:true, got ${imgItems.length}`);
if (infoWithImg.length > 0) errors.push(`Found ${infoWithImg.length} informational items with requiresImage or visualBrief`);

const slugs = new Set();
const kws = new Set();
const kwSigs = new Set();
const titles = new Set();
const metas = new Set();
const inDegree = new Map();

for (const item of plan) inDegree.set(item.slug, 0);

function normalizeSerpSig(kw) {
  const stop = new Set(["the", "a", "an", "of", "for", "on", "to", "in", "with", "and", "or"]);
  return kw
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !stop.has(w))
    .sort()
    .join(" ");
}

for (const item of plan) {
  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  if (/202[0-9]/.test(item.slug)) errors.push(`Year in evergreen slug: ${item.slug}`);
  if (!/^[a-z0-9-]+$/.test(item.slug)) errors.push(`Invalid slug format: ${item.slug}`);

  const kw = String(item.primaryKeyword || "").toLowerCase().trim();
  if (kws.has(kw)) errors.push(`Duplicate primaryKeyword: ${kw}`);
  kws.add(kw);

  const sig = `${item.type}::${normalizeSerpSig(kw)}`;
  if (kwSigs.has(sig)) errors.push(`SERP overlap signature collision: ${sig} (${item.slug})`);
  kwSigs.add(sig);

  const t = String(item.title || "").trim();
  if (titles.has(t)) errors.push(`Duplicate title: ${t}`);
  titles.add(t);

  const m = String(item.metaDescription || "").trim();
  if (metas.has(m)) errors.push(`Duplicate metaDescription: ${m}`);
  metas.add(m);

  if (item.type === "transactional" && item.minWords < 1100) {
    errors.push(`Transactional minWords < 1100: ${item.slug}`);
  }
  if (item.type === "informational" && item.minWords < 850) {
    errors.push(`Informational minWords < 850: ${item.slug}`);
  }

  for (const rel of item.relatedClusterSlugs || []) {
    if (!inDegree.has(rel)) {
      errors.push(`Broken relatedClusterSlug "${rel}" in ${item.slug}`);
    } else if (rel !== item.slug) {
      inDegree.set(rel, inDegree.get(rel) + 1);
    }
  }
}

let orphans = 0;
for (const [slug, deg] of inDegree.entries()) {
  if (deg < 1) {
    orphans++;
    if (orphans <= 10) errors.push(`Orphan page (inDegree=0): ${slug}`);
  }
}

if (errors.length > 0) {
  console.error(`SEO PLAN VALIDATION FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 30)) console.error(" -", e);
  process.exit(1);
}

const byCluster = new Map();
for (const item of plan) {
  const c = byCluster.get(item.cluster) || { trans: 0, info: 0, img: 0 };
  if (item.type === "transactional") c.trans++;
  else c.info++;
  if (item.requiresImage) c.img++;
  byCluster.set(item.cluster, c);
}

console.log(`SEO PLAN VALIDATION PASS:`);
console.log(` - Total URLs: ${plan.length} (${trans.length} transactional + ${info.length} informational)`);
console.log(` - Images (requiresImage:true): ${imgItems.length} (100% transactional, 0 informational)`);
console.log(` - Cannibalization (slug/kw/SERP/title/meta): 0 duplicates`);
console.log(` - Orphan Pages: 0 (min in-degree: ${Math.min(...inDegree.values())})`);
for (const [cid, counts] of byCluster.entries()) {
  console.log(`   * ${cid}: ${counts.trans} trans | ${counts.info} info | ${counts.img} img`);
}
