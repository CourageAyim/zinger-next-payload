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
  const description = getRecord(record?.description);
  const image = getFirstImage(record?.projectImages);
  const technologies = Array.isArray(record?.technologies)
    ? record.technologies.map((item) => getString(getRecord(item)?.name) ?? "").filter(Boolean)
    : [];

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
      challenge: normalizeLocalizedValue(description?.challenge),
      solution: normalizeLocalizedValue(description?.solution),
      impact: normalizeLocalizedValue(description?.impact),
    },
    content: {
      client: { en: getString(record?.client) ?? "", fr: getString(record?.client) ?? "" },
      industry: { en: "", fr: "" },
      duration: { en: "", fr: "" },
      cost: { en: "", fr: "" },
      services: { en: [], fr: [] },
      overview: normalizeLocalizedValue(description?.overview),
      challenge: normalizeLocalizedValue(description?.challenge),
      solution: normalizeLocalizedValue(description?.solution),
      results: { en: [], fr: [] },
      testimonial: undefined,
      metrics: [],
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
  const image = getFirstImage(record?.featuredImage);
  return {
    slug: getString(record?.slug) ?? "",
    img: image ?? "",
    type: "article",
    category: "Development",
    title: {
      en: getString(record?.title) ?? "",
      fr: getString(record?.title) ?? "",
    },
    excerpt: {
      en: getString(record?.shortDescription) ?? "",
      fr: getString(record?.shortDescription) ?? "",
    },
    date: getString(record?.publishDate) ?? "",
    readMin: 5,
    featured: undefined,
    body: [],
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
