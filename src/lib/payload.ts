import type { Post } from "@/data/posts";
import type { Project } from "@/data/projects";
import type { Service } from "@/data/services";

const PAYLOAD_URL = process.env.PAYLOAD_URL ?? process.env.PAYLOAD_CMS_URL ?? "";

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
  return {
    en: getString(record?.en) ?? "",
    fr: getString(record?.fr) ?? "",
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

function normalizeBodyBlocks(raw: unknown): Post["body"] {
  if (!Array.isArray(raw)) return [];
  return raw.map((block) => {
    const record = getRecord(block);
    if (!record) return { type: "p", en: "", fr: "" };
    const type = getString(record.type) as Post["body"][number]["type"] | undefined;
    const en = record.en;
    const fr = record.fr;
    const normaliseText = (value: unknown) => {
      if (typeof value === "string") return value;
      if (Array.isArray(value)) return value.map((item) => String(item));
      if (isRecord(value)) {
        const text = getString(value.text);
        if (text) return text;
        const items = value.items;
        if (Array.isArray(items)) return items.map((item) => String(item));
      }
      return "";
    };
    return {
      type: type || "p",
      en: normaliseText(en),
      fr: normaliseText(fr),
    } as Post["body"][number];
  });
}

function normalizeProject(raw: unknown): Project {
  const record = getRecord(raw);
  const content = getRecord(record?.content);
  const summary = getRecord(record?.summary);

  return {
    slug: getString(record?.slug) ?? "",
    img: (record?.img as Project["img"]) ?? "",
    title: getString(record?.title) ?? "",
    category: (getString(record?.category) as Project["category"]) ?? "SaaS",
    tags: normalizeStringList(record?.tags, ["tag"]),
    techStack: normalizeStringList(record?.techStack, ["tech"]),
    serviceSlugs: normalizeStringList(record?.serviceSlugs, ["slug"]),
    tagline: normalizeLocalizedValue(record?.tagline),
    summary: {
      challenge: normalizeLocalizedValue(summary?.challenge),
      solution: normalizeLocalizedValue(summary?.solution),
      impact: normalizeLocalizedValue(summary?.impact),
    },
    content: {
      client: normalizeLocalizedValue(content?.client),
      industry: normalizeLocalizedValue(content?.industry),
      duration: normalizeLocalizedValue(content?.duration),
      cost: normalizeLocalizedValue(content?.cost),
      services: normalizeLocalizedStringList(content?.services, "s"),
      overview: normalizeLocalizedValue(content?.overview),
      challenge: normalizeLocalizedValue(content?.challenge),
      solution: normalizeLocalizedValue(content?.solution),
      results: normalizeLocalizedStringList(content?.results, "r"),
      testimonial: getRecord(content?.testimonial)
        ? {
            quote: normalizeLocalizedValue(getRecord(content?.testimonial)?.quote),
            author: getString(getRecord(content?.testimonial)?.author) ?? "",
            role: normalizeLocalizedValue(getRecord(content?.testimonial)?.role),
          }
        : undefined,
      metrics: Array.isArray(content?.metrics)
        ? content.metrics.map((metric) => {
            const metricRecord = getRecord(metric);
            return {
              value: getString(metricRecord?.value) ?? "",
              label: normalizeLocalizedValue(metricRecord?.label),
            };
          })
        : [],
    },
  };
}

function normalizeService(raw: unknown): Service {
  const record = getRecord(raw);
  const content = getRecord(record?.content);

  return {
    slug: getString(record?.slug) ?? "",
    img: (record?.img as Service["img"]) ?? "",
    titleKey: getString(record?.titleKey) ?? "",
    descKey: getString(record?.descKey) ?? "",
    benefits: normalizeStringList(record?.benefits, ["text", "benefit"]),
    content: {
      tagline: normalizeLocalizedValue(content?.tagline),
      overview: normalizeLocalizedValue(content?.overview),
      whatYouGet: normalizeLocalizedStringList(content?.whatYouGet, "s"),
      process: Array.isArray(content?.process)
        ? content.process.map((step) => {
            const stepRecord = getRecord(step);
            return {
              title: normalizeLocalizedValue(stepRecord?.title),
              desc: normalizeLocalizedValue(stepRecord?.desc),
            };
          })
        : [],
      techStack: normalizeStringList(content?.techStack, ["tech"]),
      faqs: Array.isArray(content?.faqs)
        ? content.faqs.map((faq) => {
            const faqRecord = getRecord(faq);
            return {
              q: normalizeLocalizedValue(faqRecord?.q),
              a: normalizeLocalizedValue(faqRecord?.a),
            };
          })
        : [],
    },
  };
}

function normalizePost(raw: unknown): Post {
  const record = getRecord(raw);
  return {
    slug: getString(record?.slug) ?? "",
    img: (record?.img as Post["img"]) ?? "",
    type: (getString(record?.type) as Post["type"]) ?? "article",
    category: (getString(record?.category) as Post["category"]) ?? "Development",
    title: normalizeLocalizedValue(record?.title),
    excerpt: normalizeLocalizedValue(record?.excerpt),
    date: getString(record?.date) ?? "",
    readMin: Number(record?.readMin ?? 0),
    featured: typeof record?.featured === "boolean" ? record.featured : undefined,
    body: normalizeBodyBlocks(record?.body),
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
