// The pages and the plan say what docs/approved-texts.md says:  node --test
// docs/approved-texts.md is our working copy. test/reviewer.test.mjs compares it and the pages with the
// Islamic Reviewer's own file.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const unescape = (html) => html.replaceAll("&quot;", '"').replaceAll("&#39;", "'");

// "> ar:" is on the home page now, "ar:" is saved for elsewhere, "was ar:" was replaced. Same for "en".
const saved = [];
let heading;
for (const line of read("docs/approved-texts.md").split(/\r?\n/)) {
  if (line.startsWith("#")) heading = line.match(/^### (B[1-7]|[12][A-E]|Hijri month line)\b/)?.[1];
  const [, mark = "", lang, text] = line.match(/^(> |was )?(ar|en): (\S.*)$/) ?? [];
  if (!lang) {
    assert.ok(!line.startsWith(">"), line);
    continue;
  }
  assert.ok(heading, line);
  // "(only for …)" after two spaces is our note, not the reviewer's words.
  saved.push({ heading, lang, mark: mark.trim(), words: text.replace(/\s{2,}\(.*\)$/, "") });
}
const entries = saved.filter((e) => e.mark === ">");
const elsewhere = saved.filter((e) => e.mark === "");
const replaced = saved.filter((e) => e.mark === "was");

// A line lost from the document must not pass as "nothing to compare".
const counts = { "1A": 2, "1B": 1, "1C": 3, "1D": 1, "1E": 1, "2A": 1, "2B": 2, "2C": 1, "2D": 5, "Hijri month line": 1 };

test("every home page entry is there in both languages", () => {
  for (const lang of ["ar", "en"]) {
    const found = {};
    for (const e of entries.filter((e) => e.lang === lang)) found[e.heading] = (found[e.heading] ?? 0) + 1;
    assert.deepEqual(found, counts, lang);
  }
});

// NOT FOUND marks wording nobody has approved. It is listed here so a gap can't appear or close unseen.
const missing = ({ words }) => words.startsWith("NOT FOUND");

test("every text saved for elsewhere is there, and the gaps are the known ones", () => {
  const found = {};
  for (const e of elsewhere) found[`${e.heading} ${e.lang}`] = (found[`${e.heading} ${e.lang}`] ?? 0) + 1;
  assert.deepEqual(found, {
    "B1 ar": 1, "B1 en": 1, "B2 ar": 1, "B2 en": 1, "B3 ar": 1, "B3 en": 1,
    "B4 ar": 2, "B4 en": 2, "B5 ar": 1, "B5 en": 1, "B6 ar": 1, "B6 en": 1,
  });
  assert.deepEqual(elsewhere.filter(missing).map((e) => `${e.heading} ${e.lang}`), ["B4 en"]);
  assert.match(read("docs/approved-texts.md"), /### B7\.[^#]*NOT FOUND: an approved Arabic or English page sentence/);
});

// The plan quotes these. It splits some over two bullets and leaves a closing full stop outside the
// quotation, so it is compared sentence by sentence. The other entries are not quoted in the plan.
for (const [key, list] of [["2D", entries], ["B1", elsewhere], ["B2", elsewhere], ["B3", elsewhere], ["B4", elsewhere]]) {
  test(`docs/plan.md quotes ${key} as approved`, () => {
    const plan = read("docs/plan.md");
    const quoted = list.filter((e) => e.heading === key && !missing(e));
    assert.ok(quoted.length, key);
    for (const { words } of quoted) {
      for (const sentence of words.split(/(?<=\.) /)) assert.ok(plan.includes(sentence.replace(/\.$/, "")), sentence);
    }
  });
}

// Many of these lines are on no page and in no quotation, so only a fingerprint shows that one changed.
// Change one only with the reviewer's new words, then put the new fingerprint here.
const fingerprint = (list) => createHash("sha256").update(list.join("\n")).digest("hex").slice(0, 12);

test("no saved line changes unseen, B5 and B6 included", () => {
  const groups = {};
  for (const { heading, lang, mark, words } of [...elsewhere, ...replaced]) {
    (groups[mark === "was" ? "replaced" : heading] ??= []).push(`${lang}: ${words}`);
  }
  assert.deepEqual(Object.fromEntries(Object.entries(groups).map(([key, list]) => [key, fingerprint(list)])), {
    B1: "fff5b2f718f0", B2: "db4f965f39ad", B3: "c2354772fea9",
    B4: "712b6b0f2d75", B5: "fbf5976fbe39", B6: "bcdf17d31732", replaced: "80fdfa03abcb",
  });
});

const one = (key, lang) => elsewhere.find((e) => e.heading === key && e.lang === lang).words;

test("the plan's Umrah line has B6's ayah, letter for letter", () => {
  const ayah = one("B6", "ar").match(/﴿[^﴾]+﴾ \([^)]+\)/)[0];
  const line = read("docs/plan.md").split("\n").find((l) => l.startsWith("- **Umrah**"));
  assert.ok(line.includes(ayah), ayah);
});

test("the plan's country list is B7's", () => {
  const b7 = read("docs/approved-texts.md").split("### B7.")[1].split("\n")
    .find((l) => l.startsWith("Iraq,")).replace(/, plus one line for non-Arab countries\.$/, "");
  const plan = read("docs/plan.md").match(/not yet confirmed is published: (.+?), plus one line/)[1];
  assert.deepEqual(plan.split(/, | and /), b7.split(", "));
});

test("the corrected app's Saudi note is not on the 2.1.0 pages", () => {
  for (const [lang, file] of [["ar", "index.html"], ["en", "en/index.html"]]) {
    assert.ok(!read(file).includes(one("B5", lang).replace(/\.$/, "")), file);
  }
});

// A faulty English phrase from the app, which the plan quotes to have it corrected. Its « never closes.
const sample = "“Abu Hurayrah «fe”";

// Every «…» and “…” in the plan, outermost only. A line with an unclosed one fails, the sample apart.
function quotations(text) {
  const found = [];
  for (const line of text.replaceAll(sample, "").split("\n")) {
    let depth = 0;
    let start = 0;
    for (let i = 0; i < line.length; i++) {
      if ("«“".includes(line[i])) {
        if (!depth++) start = i + 1;
      } else if ("»”".includes(line[i])) {
        assert.ok(depth, line);
        if (!--depth) found.push(line.slice(start, i));
      }
    }
    assert.equal(depth, 0, line);
  }
  return found;
}

// A quotation counts only as a whole saved line, or whole sentences of one. A piece of a sentence doesn't.
function wholeSentences(lines) {
  const runs = new Set();
  for (const line of lines) {
    const parts = line.split(/(?<=[.!?؟]) /);
    for (let from = 0; from < parts.length; from++) {
      for (let to = from + 1; to <= parts.length; to++) runs.add(parts.slice(from, to).join(" ").replace(/\.$/, ""));
    }
  }
  return runs;
}

test("a cut quotation is not a match", () => {
  const runs = wholeSentences(["Pray on time. Do not rely on these times.", "صلِّ في وقتها. لا تعتمد على هذه المواقيت."]);
  for (const whole of ["Pray on time", "Do not rely on these times", "Pray on time. Do not rely on these times", "لا تعتمد على هذه المواقيت"]) {
    assert.ok(runs.has(whole), whole);
  }
  for (const cut of ["rely on these times", "Do not rely", "on time. Do not rely on these times", "تعتمد على هذه المواقيت", "لا تعتمد"]) {
    assert.ok(!runs.has(cut), cut);
  }
});

// The table's cells carry no quotation marks, so the quotation check below never sees them.
test("every row of the plan's 2.1.0 table is whole saved sentences, each in its own language", () => {
  const table = read("docs/plan.md").split("**2.1.0 wording for Marketing**")[1].split("\nUse `confirmed_texts.md`")[0];
  const rows = table.split("\n").filter((l) => l.startsWith("|")).slice(2); // after the header and the ruler
  assert.equal(rows.length, 7);
  // A cell swapped or cut to other saved sentences would still pass below.
  assert.equal(fingerprint(rows), "54a5bf6c78e3");
  for (const [i, lang] of ["ar", "en"].entries()) {
    const originals = wholeSentences([...entries, ...elsewhere].filter((e) => e.lang === lang).map((e) => e.words));
    for (const row of rows) {
      const cell = row.split("|")[i + 1].trim();
      assert.ok(originals.has(cell.replace(/\.$/, "")), `${lang}: ${cell}`);
    }
  }
});

// test/unmatched-quotations.json: labels, app texts and notes that only the plan holds, so nothing here proves
// them right. A new or changed quotation fails. Add one to the list only after checking where it comes from.
test("the plan has no new quotation without a saved original", () => {
  assert.deepEqual(quotations("say “tap “Save” now” and «اضغط «حفظ»»"), ["tap “Save” now", "اضغط «حفظ»"]);
  assert.deepEqual(quotations(`(${sample}); «a»`), ["a"]);
  assert.throws(() => quotations("“Abu Bakr «fe”"));
  const known = new Set(JSON.parse(read("test/unmatched-quotations.json")));
  const originals = wholeSentences([
    ...[...entries, ...elsewhere].map((e) => e.words),
    ...["docs/confirmed_texts.md", "docs/kuwait_words.md"]
      .flatMap((f) => read(f).split("\n").filter((l) => l.startsWith("> ")).map((l) => l.replace(/^> (?:(?:ar|en): )?/, ""))),
  ]);
  const unmatched = quotations(read("docs/plan.md")).filter((q) => !originals.has(q.replace(/\.$/, "")));
  const added = [...new Set(unmatched.filter((q) => !known.has(q)))];
  assert.equal(added.length, 0, `no saved original:\n${JSON.stringify(added, null, 2)}`);
});

test("no page, word file or the plan brings back a replaced wording", () => {
  assert.equal(replaced.length, 16);
  for (const file of ["index.html", "en/index.html", "words/ar.mjs", "words/en.mjs", "docs/plan.md"]) {
    const text = unescape(read(file));
    for (const { words } of replaced) assert.ok(!text.includes(words), `${file}: ${words}`);
  }
});

// All that a reader sees of a piece of HTML, headings and any loose words included.
const visible = (html) => unescape(html.replace(/<\/?span[^>]*>/g, "").replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
// The Arabic and English names in a heading such as: ## A1. Step «…» / "…"
const titles = (key) => read("docs/approved-texts.md").match(new RegExp(`^## ${key}\\..*?«(.+)» / "(.+)"$`, "m")).slice(1);

for (const [lang, file, i] of [["ar", "index.html", 0], ["en", "en/index.html", 1]]) {
  const raw = read(file);
  const page = unescape(raw.replace(/<\/?span[^>]*>/g, ""));
  const step = page.split('<ol class="tiles steps">')[1].split("</li>")[0];
  const [stepTitle, question] = [titles("A1")[i], titles("A2")[i]];
  const rawStep = raw.split('<ol class="tiles steps">')[1].split("</li>")[0];
  const rawAnswer = raw.split("<details>").find((block) => visible(block).startsWith(question)).split("</details>")[0];
  const answer = unescape(rawAnswer.replace(/<\/?span[^>]*>/g, ""));
  const paragraphs = (html) => Array.from(html.matchAll(/<p>(.*?)<\/p>/g), (match) => match[1]);
  const of = (key) => entries.filter((e) => e.lang === lang && e.heading === key).map((e) => e.words);
  const sunni = of("1C").join(" ");

  test(`${file}: step 1 is the approved text`, () => {
    const [location, byHand] = of("1A");
    const notice = read("docs/confirmed_texts.md").split("## 5. ")[1].split("## 6. ")[0]
      .split("\n").filter(line => line.startsWith(`> ${lang}: `)).map(line => line.slice(6)).join(" ");
    const expected = [notice, [location, ...of("1B"), byHand].join(" "), sunni, ...of("1D"), ...of("1E")];
    assert.deepEqual(paragraphs(step), expected);
    assert.equal(visible(rawStep), [stepTitle, ...expected].join(" "));
  });

  test(`${file}: the "times differ" answer is the approved text`, () => {
    const [known, saudi] = of("2B");
    const [byHand, early, official, missing, sunrise] = of("2D");
    const expected = [
      ...of("2A"), sunni, `${known} ${saudi}`, ...of("2C"), [byHand, `${early}.`, official, sunrise, missing].join(" "),
    ];
    assert.deepEqual(paragraphs(answer), expected);
    assert.equal(visible(rawAnswer), [question, ...expected].join(" "));
  });

  test(`${file}: the Hijri month line is the approved text`, () => {
    assert.ok(page.includes(`<li>${of("Hijri month line")[0]}</li>`));
  });
}
