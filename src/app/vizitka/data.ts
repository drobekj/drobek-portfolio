import { existsSync } from "node:fs";
import { join } from "node:path";

export const projects = [
  { slug: "prstoklady", title: "Prstoklady počítá matematika", subtitle: "Score Fingering Lab", file: "fingering-fixed.png", alt: "Ruce na klávesách a notový zápis" },
  { slug: "stromek", title: "Jak matematik kupuje stromek", subtitle: "Adventní vibe coding", file: "Adventní matematický strom radosti.webp", alt: "Matematický náčrt vánočního stromku" },
  { slug: "organy", title: "Chytřejší práce varhaníka", subtitle: "Organy App", file: "kostel-14.webp", alt: "Interiér kostela a varhany", credit: "Werner Ullmann" },
  { slug: "lapse", title: "Matematika, která vydělává", subtitle: "Lapse Modelling", file: "lapse-fixed.png", alt: "Graf s modrou a zlatou křivkou" },
] as const;
export function asset(name: string) {
  return existsSync(join(process.cwd(), "public", "vizitka-assets", name))
    ? "/vizitka-assets/" + name.split("/").map(encodeURIComponent).join("/") : null;
}
