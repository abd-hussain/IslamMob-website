// Checks every page without any package:  node --test
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { pages as built, render } from "../build.mjs";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const files = fs.readdirSync(root, { recursive: true }).map(String).filter((f) => !/^(\.git|docs|test)(\/|$)|node_modules/.test(f));
const pages = files.filter((f) => f.endsWith(".html"));
const exists = (to) => fs.existsSync(path.join(root, to.endsWith("/") ? `${to}index.html` : to));

test("there is an Arabic and an English start page", () => assert.ok(pages.includes("index.html") && pages.includes(path.join("en", "index.html"))));

for (const [file, words] of Object.entries(built)) {
  test(`${file}: is up to date with its words (run node build.mjs)`, () => assert.equal(read(file), render(words)));
}

test("both languages have the same parts, with nothing left empty", () => {
  const shape = (value) => {
    if (Array.isArray(value)) return value.map(shape);
    if (typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, shape(inner)]));
    assert.ok(value.trim(), "an empty text");
    return "text";
  };
  assert.deepEqual(shape(built["index.html"]), shape(built["en/index.html"]));
});

for (const page of pages) {
  const html = read(page), english = page.startsWith("en");
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);

  test(`${page}: language, direction, title and description`, () => {
    assert.match(html, english ? /<html lang="en" dir="ltr">/ : /<html lang="ar" dir="rtl">/);
    assert.match(html, english ? /<title>IslamMob: [^<]+<\/title>/ : /<title>إسلام موب: [^<]+<\/title>/);
    const description = html.match(/<meta name="description" content="([^"]+)">/)?.[1] ?? "";
    assert.ok(description.length >= 50 && description.length <= 170, `description is ${description.length} long`);
    assert.equal(html.match(/<h1/g)?.length, 1);
  });
  test(`${page}: hreflang names both languages and the default`, () => {
    const links = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map((m) => `${m[1]} ${m[2]}`);
    assert.deepEqual(links, ["ar /", "en /en/", "x-default /"]);
  });
  test(`${page}: every link, picture and jump exists`, () => {
    for (const [, to] of html.matchAll(/(?:href|src)="([^"]*)"/g)) {
      if (to.startsWith("mailto:")) assert.equal(to, "mailto:abd.alhaj.hussain@gmail.com");
      else if (to.startsWith("#")) assert.ok(ids.includes(to.slice(1)), `${to} is missing`);
      else assert.ok(to.startsWith("/") && !to.startsWith("//") && exists(to), `${to} is missing or outside the site`);
    }
    assert.equal(new Set(ids).size, ids.length, "an id is used twice");
  });
  test(`${page}: no scripts, frames or outside files`, () => {
    assert.doesNotMatch(html, /<(script|iframe|object|embed|form|input|base)\b|\son\w+=|\s(style|srcset)=|http-equiv/i);
  });
  // Founder, 2026-12-28: no download buttons until the corrected app is in the stores. Remove only then.
  test(`${page}: no store links yet`, () => assert.doesNotMatch(html, /apps\.apple\.com|itunes\.apple\.com|play\.google\.com|market:\/\/|itms-apps|apple-itunes-app/i));
  test(`${page}: four screens and four dots`, () => {
    assert.deepEqual(ids.filter((i) => i.startsWith("screen-")), ["screen-1", "screen-2", "screen-3", "screen-4"]);
    assert.equal(html.match(/href="#screen-\d"/g)?.length, 4);
  });
  // No Quran, hadith or dua text, and nothing the site may not claim.
  test(`${page}: no sacred text and no forbidden claims`, () => {
    assert.doesNotMatch(html, /[﴿﴾ﷺ]|سبحان|الحمد لله|الله أكبر|اللهم|Subhan|Alhamdulillah/i);
    assert.doesNotMatch(html, /القبلة|qibla|widget|Apple Watch|Live Activit|no ads|ad-free|بلا إعلانات|accurate|مواقيت دقيقة|never (fails|stops)|حصن المسلم|Hisn/i);
  });
}

test("stylesheets and drawings load nothing from outside", () => {
  for (const file of files.filter((f) => /\.(css|svg)$/.test(f))) {
    const text = read(file);
    assert.doesNotMatch(text, /@import|<script|url\((?!\s*["']?\/(?!\/))|href=/i, file);
    for (const [, to] of text.matchAll(/url\(\s*["']?(\/[^"')]+)/g)) assert.ok(exists(to), `${file}: ${to} is missing`);
  }
});
