import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { pages, publicFiles, renderCountryPreview } from "../build.mjs";

const read = file => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const order = {
  ar: "الأردن|الإمارات العربية المتحدة|البحرين|تونس|الجزائر|جزر القمر|جيبوتي|المملكة العربية السعودية|السودان|سوريا|الصومال|العراق|عُمان|فلسطين|قطر|الكويت|لبنان|ليبيا|مصر|المغرب|موريتانيا|اليمن|بلدان أخرى",
  en: "Jordan|United Arab Emirates|Bahrain|Tunisia|Algeria|Comoros|Djibouti|Saudi Arabia|Sudan|Syria|Somalia|Iraq|Oman|Palestine|Qatar|Kuwait|Lebanon|Libya|Egypt|Morocco|Mauritania|Yemen|Other countries",
};

for (const w of Object.values(pages)) {
  const { lang } = w;
  const html = read(`docs/preview/countries-${lang}.html`);
  const guide = read(`docs/preview/how-${lang}.html`);
  test(`${lang} preview opens from the guide, switches language and returns`, () => {
    assert.equal(guide, renderCountryPreview(w, true));
    assert.equal(html, renderCountryPreview(w));
    assert.ok(guide.includes(`href="countries-${lang}.html"`));
    assert.ok(html.includes(`href="how-${lang}.html"`));
    assert.ok(html.includes(`href="countries-${lang === "ar" ? "en" : "ar"}.html"`));
    assert.match(html, lang === "ar" ? /lang="ar" dir="rtl"/ : /lang="en" dir="ltr"/);
    assert.match(html, /name="robots" content="noindex"/);
    assert.doesNotMatch(html, /<script|<form|https?:|للرسم فقط|قورنت|>Compared<|2026|2027/i);
  });

  test(`${lang} warnings and all 23 closed rows show the pending status`, () => {
    const pending = lang === "ar" ? "لم تُؤكَّد بعد" : "Not yet confirmed";
    assert.match(html, lang === "ar"
      ? /قد تختلف المواقيت عن مواقيت الجهة الدينية الرسمية التي تتبعها، فقارنها بها\./
      : /Prayer times may differ from those of the official religious authority you follow\./);
    assert.match(html, lang === "ar"
      ? /لم نُكمل مقارنتها بجدول رسمي\./
      : /We haven’t finished comparing these times with an official timetable\./);
    const rows = [...html.matchAll(/<details>\s*<summary><span><strong>([^<]+)<\/strong><span>([^<]+)<\/span><\/span><\/summary>\s*<p>[^<]+<\/p>\s*<\/details>/g)];
    assert.equal(html.match(/<details\b/g).length, 23);
    assert.deepEqual(rows.map(([, name, status]) => [name, status]), order[lang].split("|").map(name => [name, pending]));
  });
}

test("country previews stay outside the published site", () => {
  for (const file of publicFiles) {
    assert.doesNotMatch(file, /preview|countries/);
    if (file.endsWith(".html")) assert.doesNotMatch(read(file), /countries-|docs\/preview|اختر بلدك|Choose your country/);
  }
});
