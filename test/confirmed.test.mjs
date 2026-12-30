// The reviewer's confirmed words are in the plan and on the pages:  node --test
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const lines = read("docs/confirmed_texts.md").split("\n").filter((l) => l.startsWith("> ")).map((l) => l.slice(2));
const [arabic, english, adsArabic, adsEnglish] = lines;

test("texts 1 and 6 are recorded in both languages and are word for word in the plan", () => {
  assert.equal(lines.length, 4);
  const plan = read("docs/plan.md");
  assert.ok(plan.includes(`| ${arabic} | ${english} |`));
  assert.ok(plan.includes(`«${adsArabic}» and “${adsEnglish}”`));
});

for (const [file, question, words] of [
  ["index.html", "ماذا لو اختلفت", arabic],
  ["en/index.html", "What if the times differ", english],
]) {
  test(`${file}: text 1 is once on the page, in the answer about different times`, () => {
    const page = read(file);
    const answer = page.split(`<summary>${question}`)[1].split("</details>")[0];
    assert.ok(answer.includes(words));
    assert.equal(page.split(words).length - 1, 1);
  });
}

for (const [file, words] of [["index.html", adsArabic], ["en/index.html", adsEnglish]]) {
  test(`${file}: text 6 is once on the page`, () => {
    assert.equal(read(file).split(words).length - 1, 1);
  });
}
