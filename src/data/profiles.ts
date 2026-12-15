import { getCollection } from "astro:content";
import { businessUnits } from "./businessUnits";

export async function getProfiles() {
  const entries = await getCollection("unit");
  return entries.map((entry) => {
    const unit = businessUnits.find(({ slug }) => slug === entry.id);
    if (!unit) throw new Error(`Unknown business unit: ${entry.id}`);
    return { entry, unit, path: `/unit/${entry.id}` };
  });
}
