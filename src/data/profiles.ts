import { getCollection } from "astro:content";
import { localize, t, type Lang } from "../i18n";
import { businessUnits } from "./businessUnits";

const collections = { id: "unit", en: "unitEn" } as const;

export async function getProfiles(lang: Lang) {
  const entries = await getCollection(collections[lang]);
  for (const entry of entries) {
    if (!businessUnits.some(({ slug }) => slug === entry.id)) throw new Error(`Unknown business unit: ${entry.id}`);
  }
  const ids = new Set((await getCollection("unit")).map((entry) => entry.id));
  return businessUnits
    .filter((unit) => ids.has(unit.slug))
    .map((unit) => {
      const entry = entries.find(({ id }) => id === unit.slug);
      if (!entry) throw new Error(`Untranslated unit profile: ${lang} ${unit.slug}`);
      const text = t(lang).units[unit.slug];
      if (!text) throw new Error(`Untranslated unit text: ${lang} ${unit.slug}`);
      return { entry, unit, text, path: localize(lang, `/unit/${unit.slug}`), pair: { id: `/unit/${unit.slug}`, en: localize("en", `/unit/${unit.slug}`) } };
    });
}
