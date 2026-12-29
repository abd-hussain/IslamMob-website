// The plan's rules that the website's words are written from:  node --test
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

const plan = fs.readFileSync(path.resolve(import.meta.dirname, "../docs/plan.md"), "utf8");

// From a heading to the next heading of the same or a higher level, so smaller headings stay inside.
const section = (title) => {
  const lines = plan.split("\n");
  const start = lines.findIndex((line) => /^##+ /.test(line) && line.replace(/^#+ /, "").startsWith(title));
  assert.notEqual(start, -1, `no heading: ${title}`);
  const level = lines[start].indexOf(" ");
  const end = lines.findIndex((line, i) => i > start && /^#+ /.test(line) && line.indexOf(" ") <= level);
  return lines.slice(start + 1, end === -1 ? undefined : end).join("\n");
};

const has = (text, phrases) => {
  for (const phrase of phrases) assert.ok(text.includes(phrase), `missing: ${phrase}`);
};

test("download buttons wait for both stores and the religious corrections", () => {
  has(section("Download buttons"), [
    "Off until the corrected app is live in both stores",
    "no buttons, banners or store links",
    "المغرب",
    "every agreed religious text correction",
  ]);
});

// Phrases from each correction heading, so none can be emptied or dropped unseen.
const corrections = {
  "Morning and evening azkar": ["evening wording", "vowel mark", "Muslim 2692", "«حَسْبِيَ اللهُ»"],
  "After prayer": ["«النَّارِ»", "Tanzil", "remove «ٱللَّهُمَّ تَقَبَّلْ»"],
  "Adhan dua and tashahhud": ["«وأن محمدًا»", "«وبمحمدٍ رسولًا»", "«وابعثه»", "«عِبَادِ اللهِ»"],
  "Tasbeeh": ["tahlil", "«عشرًا»", "all wording checked"],
  "Hisn al-Muslim": ["all 136 chapters", "grading notes", "without counters"],
  "Hajj and Umrah": ["Tanzil", "both Umrah views", "miqat sentence"],
  "Istikhara": ["disliked times", "«فما خاب من استخار»", "«وهذا هو دعاء الاستخارة»"],
  "Reminders and sharing": [
    "sharing from Hisn al-Muslim sends exactly the dua on screen, with its count and source",
    "al-Kahf", "Muslim 852", "«مَنْ دَلَّ عَلَى خَيْرٍ»",
  ],
  "Times, dates and names": ["“one hour”", "Hijri label", "«منتصف الليل»", "surah names"],
  "Terms and Quran copies": ["no ownership claim", "Mushaf copy checked"],
};

test("every correction heading is there, with what it holds", () => {
  const lines = section("Religious text corrections").split("\n").filter((line) => line.startsWith("- **"));
  const headings = lines.map((line) => line.match(/^- \*\*(.+?):\*\*/)[1]);
  assert.deepEqual(headings, Object.keys(corrections));
  lines.forEach((line, i) => has(line, corrections[headings[i]]));
});

test("each condition for the buttons is there", () => {
  const conditions = section("Other conditions for the buttons").split("\n").filter((line) => /^\d+\. /.test(line));
  const expected = [
    ["official authority", "before it begins or after it has ended", "never excused"],
    ["every current Quran copy is recorded"],
    ["scholar has answered", "«فإن أحرم بعده فعليه الفدية»"],
    ["countries not yet confirmed", "one line for non-Arab countries", "matches its official timetable"],
    ["founder confirms", "both stores"],
    ["in both languages, that describes only 2.1.0 is replaced", "released app", "Kuwait paragraph"],
    ["released app no longer uploads contacts", "privacy words describe that release", "not yet updated still can"],
  ];
  assert.equal(conditions.length, expected.length);
  expected.forEach((phrases, i) => has(conditions[i], phrases));
});

test("every unconfirmed country is named", () => {
  const list = section("Other conditions for the buttons").match(/not yet confirmed is published: (.+?), plus one line/)?.[1];
  assert.ok(list, "no country list");
  has(list, ["Tunisia (including summer)"]);
  assert.deepEqual(list.replace(" (including summer)", "").split(/, | and /), [
    "Iraq", "Bahrain", "Qatar", "Yemen", "Syria", "Lebanon", "Libya", "Sudan", "Mauritania", "Somalia",
    "Djibouti", "Comoros", "Tunisia", "Palestine", "Morocco", "Kuwait", "Algeria", "United Arab Emirates",
    "Jordan", "Oman",
  ]);
});

test("every method comes with the official-times, Maghrib and sunrise sentences", () => {
  has(section("Calculation methods"), [
    "«اعتمد للصلاة والصيام على مواقيت الجهة الدينية الرسمية التي تتبعها.»",
    "“For prayer and fasting, rely on the times of the official religious authority you follow.”",
    "«وإذا كان المغرب في التطبيق أبكر منها، فانتظر الموعد الرسمي قبل أن تصلي أو تفطر.»",
    "“If the app shows Maghrib earlier, wait for the official time before you pray or break your fast.”",
    "«وإذا كان الشروق في التطبيق متأخرًا عنها، فصلِّ الفجر قبل الموعد الرسمي للشروق.»",
    "“If the app shows sunrise later, pray Fajr before the official sunrise time.”",
  ]);
});

test("Italy, Afghanistan and Kosovo get Jordan's method even with location on", () => {
  has(section("Calculation methods"), [
    "Italy, Afghanistan and Kosovo get Jordan's method and «الشافعي» even with location on",
  ]);
});

test("city prayer times go live only when they match the released app", () => {
  has(section("Pages and words"), ["They go live only when they match the released app"]);
  has(section("Build order"), ["live only when they match the released app"]);
});

test("both views on العصر, and never a change of one hour", () => {
  has(plan, ["Abu Yusuf and Muhammad ibn al-Hasan", "twice the length", "Never say the choice changes العصر by one hour"]);
  assert.doesNotMatch(plan, /بساعة واحدة/);
});

test("each named method has its differences and what is not verified", () => {
  for (const name of ["Umm al-Qura", "Egypt's Survey Authority", "Jordan's Ministry of Awqaf"]) {
    const row = plan.split("\n").find((line) => line.startsWith(`| ${name}`));
    assert.ok(row, name);
    assert.equal(row.split("|").filter((cell) => cell.trim()).length, 3, name);
  }
});

test("the Hijri label and the sacred text rule are there", () => {
  has(section("Rules for all words and pictures"), ["«تقويم أم القرى»", "Sacred text is kept away from buttons, ads and donations"]);
});

test("what waits for the founder is marked", () => {
  has(section("Waiting for the founder"), ["web address", "print and riwayah", "contacts already uploaded"]);
});
