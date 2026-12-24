import { christmasUntil, iconMeanings, sections } from "./menu.js";

const xmas = new Date() < new Date(`${christmasUntil}T23:59:59+05:30`);
document.documentElement.classList.toggle("xmas", xmas);

// Photos whose plate is cut off in the original artwork, at the side or at the bottom.
const CUT_SIDE = ["korean-spicy-chicken-wings", "kungpao-chicken", "malaysian-crispy-fish", "grilled-tteokbokki", "cheese-corn-dog", "laping", "salmon-nigiri"];
const CUT_BOTTOM = ["malaysian-crispy-fish", "grilled-tteokbokki", "cheese-corn-dog", "laping", "datshi-with-tingmo"];
// Shown for sections that have no dish photo: the peaks from the logo.
const PEAKS = `<svg viewBox="0 0 48 32" aria-hidden="true"><path d="M0 32 18 2l10 17 6-8 14 21z" fill="#1f204f"/><path d="m18 6-7 12 4-2 3 4 3-4 4 2zM34 14.500l-4 5.500 4-1 3 2z" fill="#b9c8e8"/></svg>`;

const $ = (s) => document.querySelector(s);
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const label = (s) => esc(s.nav ?? s.title);

const icons = (list = []) =>
  list.map((i) => `<img class="icon" src="img/icon-${i}.webp" alt="${esc(iconMeanings[i])}">`).join("");
// Name with its icons kept on the same line as the last word.
const named = (d) => {
  const words = esc(d.name ?? d.title).split(" ");
  const last = words.pop();
  return `${words.join(" ")} <span class="keep">${last}${icons(d.icons)}</span>`;
};
const photo = (name, cls) => `<img class="${cls}" src="img/${name}.webp" alt="" loading="lazy">`;
const price = (p) => (p ? `<span class="price">${p}</span>` : "");

function dish(d, columns) {
  if (d.pieces) return `<li><h4>${named(d)}</h4><span>${d.pieces}</span></li>`;
  const prices = d.prices
    ? `<p class="prices">${d.prices.map((p, i) => (p ? `<span>${columns[i]} <b>${p}</b></span>` : "")).join("")}</p>`
    : "";
  const cls = [d.photoSide, CUT_SIDE.includes(d.photo) && "bleed", CUT_BOTTOM.includes(d.photo) && "sit"].filter(Boolean).join(" ");
  return `<li class="${cls}">${d.photo ? photo(d.photo, "photo") : ""}
    <div class="head"><h4>${named(d)}</h4>${price(d.price)}</div>
    ${d.text ? `<p class="text">${esc(d.text)}</p>` : ""}${prices}</li>`;
}

const intro = (x, tag) =>
  x.title ? `<div class="intro"><div class="head"><${tag}>${named(x)}</${tag}>${price(x.price)}</div>${x.note ? `<p class="note">${esc(x.note)}</p>` : ""}</div>` : "";
const card = (g, picture) =>
  `<div class="card">${picture ? photo(picture, "wide") : ""}<ul class="${g.items[0].pieces ? "pieces" : ""}">${g.items.map((d) => dish(d, g.columns)).join("")}</ul></div>`;

const section = (s) => `<section id="${slug(s.title)}">${intro(s, "h2")}${
  (s.groups ?? [s]).map((g, i) => `<div class="${g !== s && g.title ? "group" : ""}">${g === s ? "" : intro(g, "h3")}${card(g, g.photo ?? (i === 0 && s.photo))}</div>`).join("")
}</section>`;

const thumb = (s) => s.photo ?? (s.groups ?? [s]).flatMap((g) => [g.photo, ...g.items.map((d) => d.photo)]).find(Boolean);
const tile = (s) => {
  const t = thumb(s);
  return `<a href="#${slug(s.title)}"><span>${t ? `<img src="img/thumb/${t}.webp" alt="" loading="lazy">` : PEAKS}</span>${label(s)}</a>`;
};

const key = Object.keys(iconMeanings).filter((i) => iconMeanings[i]);
$("main").innerHTML =
  `<nav class="tiles" aria-label="Menu sections">${sections.map(tile).join("")}</nav>` +
  (key.length ? `<p class="key">${key.map((i) => `<span><img class="icon" src="img/icon-${i}.webp" alt="">${esc(iconMeanings[i])}</span>`).join("")}</p>` : "") +
  sections.map(section).join("");

if (xmas) {
  $("header").insertAdjacentHTML("afterend", `<div class="snow" aria-hidden="true"><i></i><i></i></div>`);
  $("h1").insertAdjacentHTML("afterend", `<p class="greeting">Merry Christmas</p>`);
  $("footer").innerHTML = `<p class="greeting">Merry Christmas &amp;<br>a Happy New Year</p>`;
}

// Section list, opened from the button at the bottom of the screen.
const dialog = $("dialog");
$(".sheet").innerHTML = sections.map((s) => `<a href="#${slug(s.title)}">${label(s)}</a>`).join("");
const links = [...document.querySelectorAll(".sheet a")];
$(".browse").onclick = () => dialog.showModal();
dialog.onclick = (e) => {
  if (e.target === dialog || e.target.closest("a, .close")) dialog.close();
};

// The button names the section being read.
const all = [...document.querySelectorAll("section")];
let current;
function mark() {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const i = atEnd ? all.length - 1 : all.findLastIndex((s) => s.getBoundingClientRect().top <= innerHeight / 3);
  if (i === current) return;
  links[current]?.removeAttribute("aria-current");
  current = i;
  links[i]?.setAttribute("aria-current", "true");
  $(".browse span").textContent = i < 0 ? "Menu" : sections[i].nav ?? sections[i].title;
}
addEventListener("scroll", mark, { passive: true });
// The menu is drawn after the page loads, so jump to a linked section now that it exists.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
mark();
