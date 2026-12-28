import { en } from "./en";
import { id } from "./id";

export type Dictionary = typeof id;
export type Lang = "id" | "en";

export const langs = ["id", "en"] as const satisfies readonly Lang[];
export const privacyPaths = { id: "/privasi", en: "/en/privacy" };
export const defaultLang: Lang = "en";
export const blogLang: Lang = "id";

const dictionaries: Record<Lang, Dictionary> = { id, en };

function missing(base: unknown, other: unknown, at: string): string[] {
  if (typeof base !== typeof other || Array.isArray(base) !== Array.isArray(other)) return [at];
  if (typeof base === "string") return (other as string).trim() ? [] : [at];
  if (Array.isArray(base)) return base.length === (other as unknown[]).length ? base.flatMap((v, i) => missing(v, (other as unknown[])[i], `${at}[${i}]`)) : [at];
  if (base && typeof base === "object") {
    const keys = new Set([...Object.keys(base), ...Object.keys(other as object)]);
    return [...keys].flatMap((k) => missing((base as Record<string, unknown>)[k], (other as Record<string, unknown>)[k], `${at}.${k}`));
  }
  return [];
}

for (const lang of langs) {
  const gaps = missing(id, dictionaries[lang], lang);
  if (gaps.length) throw new Error(`Untranslated text: ${gaps.join(", ")}`);
}

export const t = (lang: Lang) => dictionaries[lang];

export const localize = (lang: Lang, path: string) =>
  lang === "id" ? path : path === "/" ? "/en" : path.startsWith("/#") ? `/en${path.slice(1)}` : `/en${path}`;

export const other = (lang: Lang): Lang => (lang === "id" ? "en" : "id");
