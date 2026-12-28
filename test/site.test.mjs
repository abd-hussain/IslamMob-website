// Checks every page without any package:  node --test
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

const root = path.resolve(import.meta.dirname, "..");
const pages = fs.readdirSync(root, { recursive: true }).map(String).filter((f) => f.endsWith(".html") && !/node_modules|^docs/.test(f));

test("there is an Arabic and an English start page", () => assert.ok(pages.includes("index.html") && pages.includes(path.join("en", "index.html"))));
for (const page of pages) {
  const html = fs.readFileSync(path.join(root, page), "utf8"), english = page.startsWith("en");
  test(`${page}: language, direction, title and description`, () => {
    assert.match(html, english ? /<html lang="en" dir="ltr">/ : /<html lang="ar" dir="rtl">/);
    assert.match(html, /<title>[^<]+<\/title>/); assert.match(html, /<meta name="description" content="[^"]+">/); assert.equal(html.match(/<h1/g)?.length, 1);
  });
  test(`${page}: every link and picture exists`, () => {
    for (const [, to] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) assert.ok(fs.existsSync(path.join(root, to.endsWith("/") ? `${to}index.html` : to)), `${to} is missing`);
  });
  test(`${page}: no trackers`, () => assert.doesNotMatch(html, /<script[^>]+src="https?:/));
  // Founder, 2026-12-28: no download buttons until the corrected app is in the stores. Remove only then.
  test(`${page}: no store links yet`, () => assert.doesNotMatch(html, /apps\.apple\.com|itunes\.apple\.com|play\.google\.com|market:\/\//i));
}
