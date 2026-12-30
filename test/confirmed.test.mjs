// The reviewer's confirmed words are in the plan and on the pages:  node --test
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
// Keep the reviewer's Markdown intact, including the separate opening and closing of text 2.
const original = read("docs/confirmed_texts.md");
const texts = ["ar", "en"].map(lang => {
  const parts = original.split("\n").filter(line => line.startsWith(`> ${lang}: `)).map(line => line.slice(6));
  assert.equal(parts.length, 10);
  const [month, middle, opening, closing, manual, travel, save, warning, ads, summer] = parts;
  return [month, [opening, middle, closing].join(" "), manual, travel, save + " " + warning, ads, summer];
});
const lines = texts[0].flatMap((ar, i) => [ar, texts[1][i]]);

test("the plan records all six pairs in the method table and privacy paragraph", () => {
  assert.equal(lines.length, 14);
  const plan = read("docs/plan.md");
  const table = plan.split("**2.1.0 wording for Marketing**")[1].split("And for every method")[0];
  const privacy = plan.split("\n").find(line => line.startsWith("**Privacy**"));
  for (let i = 0; i < lines.length; i += 2) {
    const [ar, en] = lines.slice(i, i + 2);
    assert.match(ar, /[\u0600-\u06ff]/);
    assert.match(en, /[a-z]/);
    if (i < 8) assert.ok(table.includes(`| ${ar} | ${en} |`), en);
    else if (i === 12) assert.ok(plan.includes(ar) && plan.includes(en));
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
    const [month, kuwait, manual, travel, save, ads, summer] = texts[language];
    assert.ok(answer.indexOf(summer) < answer.indexOf(manual));
    assert.ok(setup.indexOf(save) < setup.indexOf(kuwait));
    for (const [words, ...sections] of [
      [month, answer], [summer, answer], [kuwait, setup], [manual, answer], [travel, setup],
      [save, setup, answer, privacy], [ads, privacy],
    ]) {
      for (const section of sections) assert.ok(section.includes(words), words);
      assert.equal(page.split(words).length - 1, sections.length, words);
    }
    for (const words of [save, ads]) assert.ok(privacy.includes(`<li>${words}</li>`));
  });
}

// Replaced on 30 December: the first "Save" notice and the Kuwait minute figures.
const replaced = /يرسل التطبيق ما اخترته إلى Google|sends your choices to Google|أربع\s+دقائق|دقيقتين\s+أو\s+ثلاثًا|four\s+minutes\s+earlier|two\s+or\s+three\s+minutes\s+earlier/i;

test("the old Google notice and Kuwait figures are recognised", () => {
  for (const old of [
    "يرسل التطبيق ما اخترته إلى Google: كل إعدادات حساب المواقيت",
    "the app sends your choices to Google: all the calculation settings",
    "فتغيير الطريقة إلى «الكويت» يقدّم المغرب أربع دقائق والعشاء دقيقتين أو ثلاثًا تقريبًا",
    "Switching to Kuwait moves Maghrib four minutes earlier and Isha about two or three minutes earlier",
  ]) assert.match(old, replaced);
  for (const now of lines) assert.doesNotMatch(now, replaced);
});

test("no page, word file or document brings them back", () => {
  const files = fs.readdirSync(root, { recursive: true }).map(String)
    .filter((f) => /\.(html|md|mjs)$/.test(f) && !/^(\.git|dist|test)(\/|$)|node_modules/.test(f));
  for (const file of ["index.html", "en/index.html", "words/ar.mjs", "words/en.mjs", "docs/plan.md", "docs/kuwait_words.md"]) {
    assert.ok(files.includes(file), file);
  }
  for (const file of files) assert.doesNotMatch(read(file), replaced, file);
});
