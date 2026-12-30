// The home pages say what docs/approved-texts.md says, paragraph by paragraph:  node --test
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

// The "> ar:" and "> en:" lines, by the heading above them.
const entries = [];
let heading;
for (const line of read("docs/approved-texts.md").split(/\r?\n/)) {
  if (line.startsWith("#")) heading = line.match(/^### ([12][A-E]|Hijri month line)\b/)?.[1];
  if (!line.startsWith(">")) continue;
  const [, lang, words] = line.match(/^> (ar|en): (\S.*)$/) ?? [];
  assert.ok(heading && words, line);
  entries.push({ heading, lang, words });
}

// A line lost from the document must not pass as "nothing to compare".
const counts = { "1A": 2, "1B": 1, "1C": 3, "1D": 1, "1E": 1, "2A": 1, "2B": 2, "2C": 1, "2D": 5, "Hijri month line": 1 };

test("every entry is there in both languages", () => {
  for (const lang of ["ar", "en"]) {
    const found = {};
    for (const e of entries.filter((e) => e.lang === lang)) found[e.heading] = (found[e.heading] ?? 0) + 1;
    assert.deepEqual(found, counts, lang);
  }
});

for (const [lang, file] of [["ar", "index.html"], ["en", "en/index.html"]]) {
  const page = read(file).replace(/<\/?span[^>]*>/g, "").replaceAll("&quot;", '"').replaceAll("&#39;", "'");
  const step = page.split('<ol class="tiles steps">')[1].split("</li>")[0];
  const answer = page.split(/<summary>(?:ماذا لو اختلفت|What if the times differ)/)[1].split("</details>")[0];
  const paragraphs = (html) => Array.from(html.matchAll(/<p>(.*?)<\/p>/g), (match) => match[1]);
  const of = (key) => entries.filter((e) => e.lang === lang && e.heading === key).map((e) => e.words);
  const sunni = of("1C").join(" ");

  test(`${file}: step 1 is the approved text`, () => {
    const [location, byHand] = of("1A");
    const notice = read("docs/confirmed_texts.md").split("## 5. ")[1].split("## 6. ")[0]
      .split("\n").filter(line => line.startsWith(`> ${lang}: `)).map(line => line.slice(6)).join(" ");
    assert.deepEqual(paragraphs(step), [notice, [location, ...of("1B"), byHand].join(" "), sunni, ...of("1D"), ...of("1E")]);
  });

  test(`${file}: the "times differ" answer is the approved text`, () => {
    const [known, saudi] = of("2B");
    const [byHand, official, missing, sunrise, early] = of("2D");
    assert.deepEqual(paragraphs(answer), [
      ...of("2A"), sunni, `${known} ${early}. ${saudi}`, ...of("2C"), [byHand, official, sunrise, missing].join(" "),
    ]);
  });

  test(`${file}: the Hijri month line is the approved text`, () => {
    assert.ok(page.includes(`<li>${of("Hijri month line")[0]}</li>`));
  });
}
