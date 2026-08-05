import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { StaticImageData } from "next/image";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function imageUrl(src: string | StaticImageData | { src?: string } | Record<string, unknown> | undefined) {
  if (!src) return "";
  if (typeof src === "string") return src;
  if (typeof src === "object" && src !== null) {
    if ("src" in src && typeof src.src === "string") return src.src;
    if ("url" in src && typeof src.url === "string") return src.url;
  }
  return "";
}
