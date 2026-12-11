import fs from "node:fs";
import path from "node:path";

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleProduct {
  name: string;
  badge?: string;
  bestFor: string;
  stemSpec?: string;
  wheelDiameter?: string;
  seatHeightDelta?: string;
  loadCapacity?: string;
  keySpecs: string[];
  pros: string[];
  cons: string[];
  analysis: string;
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  priceRange?: string;
}

export interface ArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleSection {
  id?: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    label: string;
    text: string;
  };
  table?: ArticleTable;
}

export interface CasterSpecBadge {
  stemSize: string;
  mountType: string;
  wheelProfile: string;
  seatHeightDelta: string;
  floorMatch: string;
}

export interface ArticleData {
  slug: string;
  type: "informational" | "transactional";
  cluster: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords?: string[];
  searchIntentSummary: string;
  amazonProductFocus: string;
  casterSpecBadge?: CasterSpecBadge;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  wordCount: number;
  requiresImage?: boolean;
  image?: string | null;
  imageAlt?: string | null;
  imageWidth?: number | null;
  imageHeight?: number | null;
  directAnswer: string;
  comparisonTable?: ArticleTable;
  products?: ArticleProduct[];
  sections: ArticleSection[];
  buyersGuide?: {
    heading: string;
    paragraphs: string[];
  };
  faqs: ArticleFaq[];
  relatedSlugs?: string[];
}

export interface ArticleIndexEntry {
  slug: string;
  type: "informational" | "transactional";
  cluster: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  wordCount: number;
  requiresImage: boolean;
  image: string | null;
  imageWidth: number | null;
  imageHeight: number | null;
  imageAlt: string | null;
  readTime: string;
  updatedAt: string;
}

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_FILE = path.join(ROOT, "data", "article-index.json");
const PUBLIC_DIR = path.join(ROOT, "public");

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 64);
}

let cachedIndex: ArticleIndexEntry[] | null = null;
let cachedIndexMap: Map<string, ArticleIndexEntry> | null = null;
let cachedClusterMap: Map<string, ArticleIndexEntry[]> | null = null;

function hasValidLocalWebp(imgPath?: string | null): boolean {
  if (!imgPath || typeof imgPath !== "string") return false;
  const clean = imgPath.replace(/^\/+/, "");
  const abs = path.join(PUBLIC_DIR, clean);
  if (!fs.existsSync(abs)) return false;
  try {
    const stat = fs.statSync(abs);
    return stat.size > 0 && stat.size < 100 * 1024;
  } catch {
    return false;
  }
}

export function getAllArticleSlugs(): string[] {
  const idx = getAllArticleIndex();
  if (idx.length > 0) return idx.map((a) => a.slug);
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""))
    .sort();
}

export function getArticleBySlug(slug: string): ArticleData | null {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as ArticleData;
  } catch {
    return null;
  }
}

export function getAllArticleIndex(): ArticleIndexEntry[] {
  if (cachedIndex) return cachedIndex;

  if (fs.existsSync(INDEX_FILE)) {
    try {
      const raw = JSON.parse(fs.readFileSync(INDEX_FILE, "utf8")) as ArticleIndexEntry[];
      if (Array.isArray(raw) && raw.length > 0) {
        cachedIndex = raw.map((a) => {
          const validImage =
            a.type === "transactional" && a.requiresImage && hasValidLocalWebp(a.image)
              ? a.image
              : null;
          return {
            ...a,
            requiresImage: Boolean(a.requiresImage && validImage),
            image: validImage,
            imageWidth: validImage ? a.imageWidth || 840 : null,
            imageHeight: validImage ? a.imageHeight || 560 : null,
            imageAlt: validImage ? a.imageAlt || a.title : null,
          };
        });
        return cachedIndex;
      }
    } catch {
      // fall through to directory scan
    }
  }

  if (!fs.existsSync(ARTICLES_DIR)) {
    cachedIndex = [];
    return cachedIndex;
  }

  const files = fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .sort();

  const list: ArticleIndexEntry[] = [];
  for (const f of files) {
    const slug = f.replace(/\.json$/, "");
    const a = getArticleBySlug(slug);
    if (!a) continue;
    const validImage =
      a.type === "transactional" && Boolean(a.requiresImage) && hasValidLocalWebp(a.image)
        ? a.image || null
        : null;
    list.push({
      slug: a.slug,
      type: a.type,
      cluster: a.cluster,
      title: a.title,
      metaDescription: a.metaDescription,
      primaryKeyword: a.primaryKeyword,
      wordCount: a.wordCount,
      requiresImage: Boolean(a.requiresImage && validImage),
      image: validImage,
      imageWidth: validImage ? a.imageWidth || 840 : null,
      imageHeight: validImage ? a.imageHeight || 560 : null,
      imageAlt: validImage ? a.imageAlt || a.title : null,
      readTime: a.readTime,
      updatedAt: a.updatedAt,
    });
  }
  cachedIndex = list;
  return list;
}

export function getArticleIndexMap(): Map<string, ArticleIndexEntry> {
  if (cachedIndexMap) return cachedIndexMap;
  cachedIndexMap = new Map(getAllArticleIndex().map((e) => [e.slug, e]));
  return cachedIndexMap;
}

export function getArticlesByCluster(cluster: string): ArticleIndexEntry[] {
  if (!cachedClusterMap) {
    cachedClusterMap = new Map<string, ArticleIndexEntry[]>();
    for (const entry of getAllArticleIndex()) {
      const list = cachedClusterMap.get(entry.cluster);
      if (list) list.push(entry);
      else cachedClusterMap.set(entry.cluster, [entry]);
    }
  }
  return cachedClusterMap.get(cluster) || [];
}

/**
 * STRICT HOME GALLERY RULE:
 * Returns ONLY transactional articles where requiresImage === true AND a verified local .webp < 100 KB exists.
 */
export function getFeaturedTransactionalArticlesWithImages(limit = 20): ArticleIndexEntry[] {
  return getAllArticleIndex()
    .filter((a) => a.type === "transactional" && a.requiresImage && Boolean(a.image))
    .slice(0, limit);
}

export function getFeaturedInformationalArticles(limit = 6): ArticleIndexEntry[] {
  const all = getAllArticleIndex().filter((a) => a.type === "informational");
  const seen = new Set<string>();
  const picked: ArticleIndexEntry[] = [];
  for (const a of all) {
    if (!seen.has(a.cluster)) {
      seen.add(a.cluster);
      picked.push(a);
      if (picked.length >= limit) break;
    }
  }
  if (picked.length < limit) {
    for (const a of all) {
      if (!picked.includes(a)) {
        picked.push(a);
        if (picked.length >= limit) break;
      }
    }
  }
  return picked;
}
