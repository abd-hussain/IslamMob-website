// The reviewer's confirmed words are in the plan and on the pages:  node --test
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const lines = read("docs/confirmed_texts.md").split("\n").filter((l) => l.startsWith("> ")).map((l) => l.slice(2));

test("the plan records all six pairs in the method table and privacy paragraph", () => {
  assert.equal(lines.length, 12);
  const plan = read("docs/plan.md");
  const table = plan.split("**2.1.0 wording for Marketing**")[1].split("And for every method")[0];
  const privacy = plan.split("\n").find(line => line.startsWith("**Privacy**"));
  for (let i = 0; i < lines.length; i += 2) {
    const [ar, en] = lines.slice(i, i + 2);
    assert.match(ar, /[\u0600-\u06ff]/);
    assert.match(en, /[a-z]/);
    if (i < 8) assert.ok(table.includes(`| ${ar} | ${en} |`), en);
    else assert.ok(privacy.includes(`«${ar}» and “${en}”`), en);
  }
});

for (const [language, file, question] of [
  [0, "index.html", "ماذا لو اختلفت"],
  [1, "en/index.html", "What if the times differ"],
]) {
  test(`${file}: all six texts occur in their intended sections`, () => {
    const page = read(file).replaceAll("&quot;", '"').replaceAll("&#39;", "'");
    const setup = page.split('<ol class="tiles steps">')[1].split("</li>")[0];
    const answer = page.split(`<summary>${question}`)[1].split("</details>")[0];
    const privacy = page.split('id="privacy">')[1].split("</ul>")[0];
    const [month, kuwait, manual, travel, save, ads] = lines.filter((_, i) => i % 2 === language);
    for (const [words, ...sections] of [
      [month, answer], [kuwait, setup], [manual, answer], [travel, setup],
      [save, setup, answer, privacy], [ads, privacy],
    ]) {
      for (const section of sections) assert.ok(section.includes(words), words);
      assert.equal(page.split(words).length - 1, sections.length, words);
    }
    for (const words of [save, ads]) assert.ok(privacy.includes(`<li>${words}</li>`));
  });
}
