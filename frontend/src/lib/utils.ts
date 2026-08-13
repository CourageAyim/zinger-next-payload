import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { StaticImageData } from "next/image";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function imageUrl(src: string | StaticImageData | { src?: string } | Record<string, unknown> | undefined) {
  if (!src) return "";
  let url = "";
  if (typeof src === "string") {
    url = src;
  } else if (typeof src === "object" && src !== null) {
    if ("url" in src && typeof src.url === "string") {
      url = src.url;
    } else if ("src" in src && typeof src.src === "string") {
      url = src.src;
    }
  }

  if (url.startsWith("/")) {
    if (url.startsWith("/api/media/") || url.startsWith("/media/")) {
      const payloadUrl = process.env.NEXT_PUBLIC_PAYLOAD_URL || "http://localhost:3001";
      return `${payloadUrl}${url}`;
    }
  }

  return url;
}

