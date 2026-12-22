// Catches mistakes in public/menu.js. Vercel runs this before publishing, so a broken menu never replaces the live one.
import { existsSync } from "node:fs";
import { christmasUntil, iconMeanings, sections } from "./public/menu.js";

const errors = [];
let dishes = 0;
if (!/^\d{4}-\d\d-\d\d$/.test(christmasUntil) || isNaN(new Date(christmasUntil))) errors.push("christmasUntil must be a date like 2027-01-01");
const isPrice = (p) => Number.isInteger(p) && p > 0;

function check(x, where) {
  for (const i of x.icons ?? []) if (!(i in iconMeanings)) errors.push(`${where}: unknown icon "${i}"`);
  if (x.photo)
    for (const f of [`${x.photo}.webp`, `thumb/${x.photo}.webp`])
      if (!existsSync(new URL(`public/img/${f}`, import.meta.url))) errors.push(`${where}: missing photo public/img/${f}`);
  if ("price" in x && !isPrice(x.price)) errors.push(`${where}: price must be a number`);
}

for (const s of sections) {
  check(s, s.title);
  for (const g of s.groups ?? [s]) {
    check(g, `${s.title} / ${g.title ?? ""}`);
    if (!g.items?.length) errors.push(`${s.title}: a list has no dishes`);
    for (const d of g.items ?? []) {
      dishes++;
      const where = `${s.title} / ${d.name}`;
      if (!d.name) errors.push(`${s.title}: a dish has no name`);
      check(d, where);
      if ([d.price, d.prices, d.pieces].filter((v) => v !== undefined).length !== 1)
        errors.push(`${where}: needs exactly one of price, prices or pieces`);
      if (d.prices) {
        if (d.prices.length !== g.columns?.length) errors.push(`${where}: number of prices doesn't match the columns`);
        if (!d.prices.some(isPrice) || !d.prices.every((p) => p === null || isPrice(p))) errors.push(`${where}: prices must be numbers or null`);
      }
    }
  }
}

if (errors.length) {
  console.error("Menu has problems:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log(`Menu OK: ${sections.length} sections, ${dishes} entries.`);
