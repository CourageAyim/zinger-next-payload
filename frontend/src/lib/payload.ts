import type { Post } from "@/data/posts";
import type { Project } from "@/data/projects";
import type { Service } from "@/data/services";

function getFirstImage(raw: unknown): string | undefined {
  if (Array.isArray(raw)) {
    const first = raw[0];
    if (typeof first === "string") return first;
    if (isRecord(first)) {
      const url = getString(first.url);
      if (url) return url;
      const filename = getString(first.filename);
      if (filename) return filename;
    }
    return undefined;
  }

  if (isRecord(raw)) {
    const url = getString(raw.url);
    if (url) return url;
    const filename = getString(raw.filename);
    if (filename) return filename;
  }

  return undefined;
}

const PAYLOAD_URL = process.env.NEXT_PUBLIC_PAYLOAD_URL ?? process.env.PAYLOAD_URL ?? process.env.PAYLOAD_CMS_URL ?? "";

type PayloadRecord = Record<string, unknown>;
type PayloadListResponse<T> = { docs?: T[] };

function isRecord(value: unknown): value is PayloadRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getRecord(value: unknown): PayloadRecord | undefined {
  return isRecord(value) ? value : undefined;
}

function getString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function normalizeLocalizedValue(raw: unknown): { en: string; fr: string } {
  const record = getRecord(raw);
  if (record && typeof record === "object") {
    const en = getString(record.en) ?? getString(record.value) ?? getString(record.text) ?? "";
    const fr = getString(record.fr) ?? en;
    return { en, fr };
  }
  return {
    en: getString(raw) ?? "",
    fr: getString(raw) ?? "",
  };
}

function getPayloadUrl() {
  return PAYLOAD_URL.replace(/\/+$/, "");
}

async function fetchPayload<T>(endpoint: string): Promise<T | null> {
  if (!PAYLOAD_URL) return null;
  const url = `${getPayloadUrl()}${endpoint}`;
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

function normalizeStringList(raw: unknown, keys: string[] = ["text"]): string[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => {
      if (typeof item === "string") return item;
      const record = getRecord(item);
      if (!record) return undefined;
      for (const key of keys) {
        const value = getString(record[key]);
        if (value) return value;
      }
      return undefined;
    })
    .filter((value): value is string => typeof value === "string");
}

function normalizeLocalizedStringList(raw: unknown, itemKey = "s"): { en: string[]; fr: string[] } {
  const record = getRecord(raw);
  return {
    en: normalizeStringList(record?.en, [itemKey, "text"]),
    fr: normalizeStringList(record?.fr, [itemKey, "text"]),
  };
}

// ---------------------------------------------------------------------------
// Lexical richText → PostBodyBlock converter
// Payload stores all richText as a Lexical JSON tree. We walk that tree and
// produce the flat PostBodyBlock[] that BlogDetailClient knows how to render.
// ---------------------------------------------------------------------------

/** Recursively extract plain text from any Lexical node. */
function extractLexicalText(node: PayloadRecord | undefined): string {
  if (!node) return "";
  // Text leaf node
  if (typeof node.text === "string") return node.text;
  // Block nodes (paragraph, heading, etc.) contain their text in children
  if (Array.isArray(node.children)) {
    return (node.children as unknown[])
      .map((c) => extractLexicalText(getRecord(c)))
      .join("");
  }
  return "";
}

/**
 * Convert the Payload Lexical root object into PostBodyBlock[].
 * Only maps the types that BlogDetailClient can render:
 *   heading → h2,  paragraph → p,  list → ul,  quote → quote
 */
function lexicalToBodyBlocks(richText: unknown): Post["body"] {
  const root = getRecord(getRecord(richText)?.root);
  if (!root || !Array.isArray(root.children)) return [];

  const blocks: Post["body"] = [];

  for (const rawNode of root.children as unknown[]) {
    const node = getRecord(rawNode);
    if (!node) continue;
    const nodeType = getString(node.type);

    if (nodeType === "heading") {
      const text = extractLexicalText(node);
      if (text) blocks.push({ type: "h2", en: text, fr: text });
    } else if (nodeType === "paragraph") {
      const text = extractLexicalText(node);
      if (text) blocks.push({ type: "p", en: text, fr: text });
    } else if (nodeType === "list") {
      const items = Array.isArray(node.children)
        ? (node.children as unknown[])
            .map((li) => extractLexicalText(getRecord(li)))
            .filter(Boolean)
        : [];
      if (items.length) blocks.push({ type: "ul", en: items, fr: items });
    } else if (nodeType === "quote") {
      const text = extractLexicalText(node);
      if (text) blocks.push({ type: "quote", en: text, fr: text });
    }
    // block nodes (banner, code, media embed) are skipped
  }

  return blocks;
}

function normalizeProject(raw: unknown): Project {
  const record = getRecord(raw);
  const summary = getRecord(record?.summary);
  const content = getRecord(record?.content);
  const image = getFirstImage(record?.projectImages);
  const technologies = Array.isArray(record?.technologies)
    ? record.technologies.map((item) => getString(getRecord(item)?.name) ?? "").filter(Boolean)
    : [];
  const results = normalizeStringList(content?.results, ["result"]);
  const metrics = Array.isArray(content?.metrics)
    ? content.metrics.map((item) => {
        const m = getRecord(item);
        return {
          value: getString(m?.value) ?? "",
          label: normalizeLocalizedValue(m?.label),
        };
      })
    : [];
  const services = normalizeStringList(content?.services, ["service"]);
  const testimonialRecord = getRecord(content?.testimonial);
  const testimonial = testimonialRecord?.quote
    ? {
        quote: normalizeLocalizedValue(testimonialRecord.quote),
        author: getString(testimonialRecord.author) ?? "",
        role: normalizeLocalizedValue(testimonialRecord.role),
      }
    : undefined;

  return {
    slug: getString(record?.slug) ?? "",
    img: image ?? "",
    title: getString(record?.title) ?? "",
    category: (getString(record?.category) as Project["category"]) ?? "SaaS",
    tags: technologies,
    techStack: technologies,
    serviceSlugs: [],
    tagline: {
      en: getString(record?.title) ?? "",
      fr: getString(record?.title) ?? "",
    },
    summary: {
      challenge: normalizeLocalizedValue(summary?.challenge),
      solution: normalizeLocalizedValue(summary?.solution),
      impact: normalizeLocalizedValue(summary?.impact),
    },
    content: {
      client: { en: getString(record?.client) ?? "", fr: getString(record?.client) ?? "" },
      industry: normalizeLocalizedValue(content?.industry),
      duration: normalizeLocalizedValue(content?.duration),
      cost: normalizeLocalizedValue(content?.cost),
      services: { en: services, fr: services },
      overview: normalizeLocalizedValue(content?.overview),
      challenge: normalizeLocalizedValue(content?.challenge),
      solution: normalizeLocalizedValue(content?.solution),
      results: { en: results, fr: results },
      testimonial,
      metrics,
    },
  };
}

function normalizeService(raw: unknown): Service {
  const record = getRecord(raw);
  const image = getFirstImage(record?.featuredImage);

  return {
    slug: getString(record?.slug) ?? "",
    img: image ?? "",
    titleKey: getString(record?.title) ?? "",
    descKey: getString(record?.shortDescription) ?? "",
    benefits: [],
    content: {
      tagline: {
        en: getString(record?.shortDescription) ?? "",
        fr: getString(record?.shortDescription) ?? "",
      },
      overview: {
        en: getString(record?.shortDescription) ?? "",
        fr: getString(record?.shortDescription) ?? "",
      },
      whatYouGet: { en: [], fr: [] },
      process: [],
      techStack: [],
      faqs: [],
    },
  };
}

function normalizePost(raw: unknown): Post {
  const record = getRecord(raw);

  // Posts collection stores the image in "heroImage", not "featuredImage"
  const image = getFirstImage(record?.heroImage);

  // SEO description is nested under meta.description in the Posts collection
  const meta = getRecord(record?.meta);
  const excerpt = getString(meta?.description) ?? "";

  // Category comes from the first related Categories document
  const firstCategory = Array.isArray(record?.categories)
    ? getRecord((record.categories as unknown[])[0])
    : undefined;
  const category =
    (getString(firstCategory?.title) as Post["category"]) ?? "Development";

  // publishedAt (not publishDate) holds the ISO date string
  const rawDate = getString(record?.publishedAt);
  const date = rawDate
    ? new Date(rawDate).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";

  return {
    slug: getString(record?.slug) ?? "",
    img: image ?? "",
    type: "article",
    category,
    title: {
      en: getString(record?.title) ?? "",
      fr: getString(record?.title) ?? "",
    },
    excerpt: { en: excerpt, fr: excerpt },
    date,
    readMin: 5,
    featured: Boolean(record?.featured),
    // Walk the Lexical JSON tree → PostBodyBlock[]
    body: lexicalToBodyBlocks(record?.content),
  };
}

export async function fetchProjectsFromPayload(): Promise<Project[] | null> {
  const result = await fetchPayload<PayloadListResponse<PayloadRecord>>("/api/projects?limit=0");
  if (!result?.docs) return null;
  return result.docs.map(normalizeProject);
}

export async function fetchProjectFromPayload(slug: string): Promise<Project | null> {
  const result = await fetchPayload<PayloadListResponse<PayloadRecord>>(
    `/api/projects?where[slug][equals]=${encodeURIComponent(slug)}&limit=1`,
  );
  return result?.docs?.length ? normalizeProject(result.docs[0]) : null;
}

export async function fetchPostsFromPayload(): Promise<Post[] | null> {
  const result = await fetchPayload<PayloadListResponse<PayloadRecord>>("/api/posts?limit=0");
  if (!result?.docs) return null;
  return result.docs.map(normalizePost);
}

export async function fetchPostFromPayload(slug: string): Promise<Post | null> {
  const result = await fetchPayload<PayloadListResponse<PayloadRecord>>(
    `/api/posts?where[slug][equals]=${encodeURIComponent(slug)}&limit=1`,
  );
  return result?.docs?.length ? normalizePost(result.docs[0]) : null;
}

export async function fetchServicesFromPayload(): Promise<Service[] | null> {
  const result = await fetchPayload<PayloadListResponse<PayloadRecord>>("/api/services?limit=0");
  if (!result?.docs) return null;
  return result.docs.map(normalizeService);
}

export async function fetchServiceFromPayload(slug: string): Promise<Service | null> {
  const result = await fetchPayload<PayloadListResponse<PayloadRecord>>(
    `/api/services?where[slug][equals]=${encodeURIComponent(slug)}&limit=1`,
  );
  return result?.docs?.length ? normalizeService(result.docs[0]) : null;
}
