// What the method, Asr and Hijri wording must say, the production gate and contrast:  node --test
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { checkRelease } from "../build.mjs";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
// In the English page Arabic words sit inside <span lang="ar">.
const plain = (html) => html.replace(/<\/?span[^>]*>/g, "").replaceAll("&#39;", "'");
const firstStep = (file) => read(file).split('<ol class="tiles steps">')[1].split("</li>")[0];
const answerTo = (file, question) => read(file).split(`<summary>${question}`)[1].split("</details>")[0];

const needed = {
  "index.html": {
    step: [/عند الإعداد الأول/, /قولي العصر حسب البلد/, /في العراق ولبنان والبحرين يختار التطبيق طريقة سنّية، ويمكنك اختيار «الجعفري» من طرق الحساب/, /بعد السفر/],
    question: "ماذا لو اختلفت",
    answer: [/يدويًا/, /لمدينة واحدة/, /طريقة الأردن/, /المغرب قبل وقته/, /رمضان/, /بنصف ساعة/, /الشمالية/, /تغيير التوقيت/, /في العراق ولبنان والبحرين/, /حسب البلد عند الإعداد الأول، ويمكنك تغييره/],
  },
  "en/index.html": {
    step: [/At first setup/, /views on Asr by country/, /In Iraq, Lebanon and Bahrain the app chooses a Sunni method, and you can choose “Jaafari” from the calculation methods/, /after you travel/],
    question: "What if the times differ",
    answer: [/by hand/, /one fixed city/, /Jordan's method/, /Maghrib is three minutes before/, /Ramadan/, /half an hour/, /northern/, /clock change/, /In Iraq, Lebanon and Bahrain/, /by country at first setup, and you can change it/],
  },
};

for (const [file, { step, question, answer }] of Object.entries(needed)) {
  test(`${file}: method, country and Asr are told in step 1 and in the answer`, () => {
    for (const pattern of step) assert.match(plain(firstStep(file)), pattern);
    for (const pattern of answer) assert.match(plain(answerTo(file, question)), pattern);
    // The app picks the Asr view itself at first setup.
    assert.doesNotMatch(read(file), /تختار بينهما|and you choose\./);
  });
}

test("the Umm al-Qura label is about the date, not the prayer times", () => {
  assert.match(read("index.html"), /تخص التاريخ الهجري وحده، لا مواقيت الصلاة/);
  assert.match(plain(read("en/index.html")), /refers to the Hijri date only, not to the prayer times/);
});

// The two views on Asr are the Sunni ones only, and the page also offers «الجعفري».
test("the two views on Asr are said to be the Sunni schools'", () => {
  assert.match(read("index.html"), /وللعصر قولان عند المذاهب السنّية الأربعة:/);
  assert.match(read("en/index.html"), /Among the four Sunni schools there are two views on when Asr begins\. For the majority/);
});

// Six times in a row on a narrow phone, without cutting a prayer name in two.
test("the drawn times take the width of their names", () => {
  assert.match(read("css/site.css"), /\.times li \{ flex: 1 0 auto;/);
});

// The countdown must fit the drawn screen with 200% text on a 320px phone.
test("the large digits are limited by the screen width", () => {
  assert.match(read("css/site.css"), /\.digits \{ font-size: min\(3\.75rem, 18vw\);/);
});

test("production does not build while the wording is unapproved", () => {
  assert.throws(() => checkRelease("main", false), /not approved/);
  assert.doesNotThrow(() => checkRelease("main", true));
  for (const branch of ["dev", undefined]) assert.doesNotThrow(() => checkRelease(branch, false));
});

test("text colours have strong contrast", () => {
  const css = read("css/site.css");
  const light = (name) => {
    let hex = css.match(new RegExp(`--${name}: #([0-9a-f]+)`))[1];
    if (hex.length === 3) hex = [...hex].map((c) => c + c).join("");
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const pairs = [["ink", "page"], ["ink", "white"], ["ink", "tint"], ["ink", "soft"], ["muted", "page"], ["muted", "white"], ["muted", "tint"], ["teal", "page"], ["teal", "white"], ["white", "teal"]];
  for (const [text, back] of pairs) {
    const [low, high] = [light(text), light(back)].sort((a, b) => a - b);
    const ratio = (high + 0.05) / (low + 0.05);
    assert.ok(ratio >= 4.5, `${text} on ${back} is ${ratio.toFixed(2)}`);
  }
});
