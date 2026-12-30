// A page that says the app chooses the method by country must go straight on to the Kuwait words:  node --test
// The words and why: docs/kuwait_words.md. They are about version 2.1.0 only.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const [arabic, english, sunniArabic, sunniEnglish] = read("docs/kuwait_words.md").split("\n").filter((l) => l.startsWith("> ")).map((l) => l.slice(2));
const isPage = (file) => file.endsWith(".html") && !file.split(path.sep).some((part) => ["dist", "docs", "node_modules"].includes(part));
const pages = fs.readdirSync(root, { recursive: true }).map(String).filter(isPage);

const byCountry = [
  /طريقة (?:ال)?حساب (?!العصر |صلاة العصر ).*(?:حسب (?:البلد|بلدك|الدولة)|لبلدك)/,
  /(?<!\bAsr )(?!\bmethod for Asr\b)\bmethod\b.*\b(?:by country|for your country)\b/i,
];
const text = (html) => html.replace(/<\/?(span|strong|em|b|a)\b[^>]*>/g, "").replace(/<[^>]+>/g, " ")
  .replaceAll("&quot;", '"').replaceAll("&#39;", "'").replace(/\s+/g, " ").trim();

// The "by country" sentences that are not directly followed by the Kuwait words.
function missing(html, words) {
  const sentences = text(html).split(/(?<=[.!?؟]) /);
  return sentences.filter((s, i) => byCountry.some((p) => p.test(s)) && !sentences.slice(i + 1).join(" ").startsWith(words));
}

// Every sentence about the app's Sunni method that leaves out Kuwait. The reviewer keeps
// Azerbaijan in a sentence of its own, so that one sentence alone is let through.
const azerbaijan = ["وكذلك في أذربيجان يختار التطبيق طريقة رابطة العالم الإسلامي،", "In Azerbaijan, too, the app chooses a Sunni method,"];
const oldSunni = (html) => text(html).split(/(?<=[.!?؟]) /)
  .filter((s) => /طريقة سنّية|\bSunni method\b/.test(s) && !/الكويت|\bKuwait\b/.test(s) && !azerbaijan.some((a) => s.startsWith(a)));

test("docs hold the instruction and its warning in both languages", () => {
  assert.ok(arabic.includes("قارن أولًا وقتَي المغرب والعشاء في التطبيق بالتقويم الرسمي لمنطقتك، فقد يظهران أبكر عند الانتقال من طريقة الأردن إلى «الكويت»."));
  assert.ok(english.includes("First compare the app’s Maghrib and Isha times with your local official timetable, as switching from Jordan’s method to “Kuwait” may show both prayers earlier."));
  for (const file of ["docs/plan.md", "docs/kuwait_words.md", "index.html", "en/index.html"]) {
    assert.doesNotMatch(text(read(file)), /أربع دقائق|دقيقتين أو ثلاثًا|four minutes earlier|two or three minutes earlier/i, file);
  }
  assert.match(arabic, /^في الكويت، يستخدم الإصدار 2\.1\.0 .*فيمكنك اختيار «الكويت» من «طريقة الحساب».*تتبعها\.$/);
  assert.match(english, /^In Kuwait, version 2\.1\.0 .*choose "Kuwait" under "Calculation Method".*you follow\.$/);
});

test("the Sunni sentence names Kuwait, and the three-country one is caught", () => {
  assert.match(sunniArabic, /^في العراق ولبنان والبحرين والكويت /);
  assert.match(sunniEnglish, /^In Iraq, Lebanon, Bahrain and Kuwait /);
  assert.deepEqual(oldSunni(`<p>${sunniArabic}</p><p>${sunniEnglish}</p>`), []);
  for (const old of [sunniArabic.replace(" والكويت", ""), sunniEnglish.replace("Bahrain and Kuwait", "and Bahrain")]) {
    assert.deepEqual(oldSunni(`<p>${old}</p>`), [old]);
  }
});

test("only source pages are checked in their own language", () => {
  assert.ok(isPage(path.join("en", "index.html")));
  assert.ok(!isPage(path.join("dist", "en", "index.html")));
});

test("another country and the Asr rule alone do not require the Kuwait words", () => {
  assert.deepEqual(missing("With Jordan's method even for another country.", english), []);
  assert.deepEqual(missing("The app chooses the Asr school by country.", english), []);
  assert.deepEqual(missing("The app chooses the Asr method by country.", english), []);
  assert.deepEqual(missing("يختار التطبيق طريقة حساب العصر حسب البلد.", arabic), []);
  assert.deepEqual(missing("يختار التطبيق مذهب العصر حسب البلد.", arabic), []);
});

test("the check finds a sentence without the words, or with them in the wrong place", () => {
  for (const [sentence, words] of [
    ["يختار التطبيق طريقة الحساب حسب البلد.", arabic],
    ["يختار التطبيق طريقة الحساب لبلدك.", arabic],
    ["يختار التطبيق طريقة الحساب حسب الدولة.", arabic],
    ["يختار التطبيق طريقة حساب مواقيت الصلاة حسب البلد.", arabic],
    ["The app chooses a calculation method by country.", english],
    ["The app chooses a method by country.", english],
    ["The app chooses a method for your country.", english],
  ]) {
    assert.deepEqual(missing(`<p>${sentence}</p>`, words), [sentence]);
    assert.deepEqual(missing(`<p>${sentence}</p><p>X.</p><p>${words}</p>`, words), [sentence]);
    assert.deepEqual(missing(`<p>${sentence} ${words.slice(0, -20)}</p>`, words), [sentence]);
    assert.deepEqual(missing(`<p>${sentence} ${words}</p>`, words), []);
    assert.deepEqual(missing(`<p>${sentence}</p>\n<p>${words}</p>`, words), []);
  }
});

for (const page of pages) {
  test(`${page}: every Sunni method sentence names Kuwait`, () => {
    assert.deepEqual(oldSunni(read(page)), []);
  });
  test(`${page}: the Kuwait words follow every "chooses by country" sentence`, () => {
    assert.deepEqual(missing(read(page), page.startsWith("en") ? english : arabic), []);
  });
}

// The check above can't tell that the words are there at all, or that Kuwait left the exceptions.
for (const [file, paragraph, sunni, exceptions] of [
  ["index.html", arabic, sunniArabic, /مثل إيطاليا وأفغانستان وكوسوفو\./],
  [path.join("en", "index.html"), english, sunniEnglish, /such as Italy, Afghanistan and Kosovo\./],
]) {
  test(`${file}: step 1 and the answer hold the words`, () => {
    const page = read(file);
    const step = text(page.split('<ol class="tiles steps">')[1].split("</li>")[0]);
    const answer = text(page.split(/<summary>(?:ماذا لو اختلفت|What if the times differ)/)[1].split("</details>")[0]);
    assert.ok(step.includes(paragraph));
    assert.ok(step.includes(sunni));
    assert.ok(answer.includes(sunni));
    assert.match(step, exceptions);
  });
}
