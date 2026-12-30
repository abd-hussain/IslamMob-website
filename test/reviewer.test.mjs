// The pages and our saved lines against the Islamic Reviewer's own file, test/reviewer-texts.md:  node --test
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const unescape = (html) => html.replace(/<\/?span[^>]*>/g, "").replaceAll("&quot;", '"').replaceAll("&#39;", "'");
const quoted = (file) => read(file).split("\n").filter((l) => l.startsWith("> ")).map((l) => l.slice(2));

// { T1: { ar: ["…"], en: ["…"] }, …, C8 }, from the headings and "ar:" lines of a file.
function texts(file, heading) {
  const found = {};
  let name;
  for (const line of read(file).split("\n")) {
    if (line.startsWith("#")) name = line.match(heading)?.[1];
    const [, lang, words] = line.match(/^(?:> )?(ar|en): (.+)$/) ?? [];
    if (lang && name) ((found[name] ??= {})[lang] ??= []).push(words.replace(/\s{2,}\(.*\)$/, ""));
  }
  return found;
}
const theirs = texts("test/reviewer-texts.md", /^### ([TBC]\d+)\./);
const ours = texts("docs/approved-texts.md", /^### (B\d)\./);

test("the reviewer's file is whole and unchanged", () => {
  assert.equal(createHash("sha256").update(read("test/reviewer-texts.md")).digest("hex").slice(0, 12), "8641a7e43049");
  const names = (letter, count) => Array.from({ length: count }, (_, i) => `${letter}${i + 1}`);
  assert.deepEqual(Object.keys(theirs), [...names("T", 25), ...names("B", 4), ...names("C", 8)]);
});

// T2 (Kuwait) and T24 (the "Save" notice) were replaced later: their words are in kuwait_words.md and
// confirmed_texts.md. Every other T text is the reviewer's, in the reviewer's order.
for (const [i, lang, file, question] of [
  [0, "ar", "index.html", "ماذا لو اختلفت"],
  [1, "en", "en/index.html", "What if the times differ"],
]) {
  test(`${file}: the reviewer's T texts, each in its place`, () => {
    const t = (...numbers) => numbers.map((n) => theirs[`T${n}`][lang][0]).join(" ");
    const kuwait = quoted("docs/kuwait_words.md")[i];
    const save = read("docs/confirmed_texts.md").split("## 5. ")[1].split("## 6. ")[0]
      .split("\n").filter((l) => l.startsWith(`> ${lang}: `)).map((l) => l.slice(6)).join(" ");
    const page = unescape(read(file));
    const paragraphs = (html) => Array.from(html.matchAll(/<p>(.*?)<\/p>/g), (match) => match[1]);

    const step = page.split('<ol class="tiles steps">')[1].split("</li>")[0];
    // The "Save" notice stands first in step 1, in its own paragraph, before the setup.
    assert.deepEqual(paragraphs(step), [save, `${t(1)} ${kuwait} ${t(3)}`, t(4, 5, 6), t(7), t(8)]);

    const answer = page.split(`<summary>${question}`)[1].split("</details>")[0];
    // T19 has no full stop of its own.
    assert.deepEqual(paragraphs(answer), [
      `${t(9, 10)} ${save} ${t(11, 12, 13, 14)}`, t(4, 5, 6), t(15, 16), t(17), `${t(18, 19)}. ${t(20, 21, 22)}`,
    ]);

    assert.ok(page.includes(`<li>${t(23)}</li>`), "T23");
    assert.ok(page.includes(`<li>${t(25)}</li>`), "T25");
    // Part C is the app's Hajj guide: never on a page.
    for (const [name, words] of Object.entries(theirs)) {
      if (name.startsWith("C")) for (const line of words[lang]) assert.ok(!page.includes(line), name);
    }
  });
}

test("our lines saved for other pages are the reviewer's", () => {
  for (const [mine, from] of [["B1", "T10"], ["B2", "T14"], ["B3", "B1"], ["B5", "B3"], ["B6", "B4"]]) {
    assert.deepEqual(ours[mine], theirs[from], mine);
  }
  assert.deepEqual(ours.B4.ar, theirs.B2.ar);
  // The one gap among them: nobody has written the English for an announced date.
  assert.deepEqual(theirs.B2.en, ["Umm al-Qura calendar", "MISSING"]);
  assert.deepEqual(ours.B4.en, ["Umm al-Qura calendar", "NOT FOUND (no approved English)"]);
});
