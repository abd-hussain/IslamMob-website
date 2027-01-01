import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { pages, publicFiles, renderCountryPreview } from "../build.mjs";

const read = file => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const order = {
  ar: "الأردن|الإمارات العربية المتحدة|البحرين|تونس|الجزائر|جزر القمر|جيبوتي|المملكة العربية السعودية|السودان|سوريا|الصومال|العراق|عُمان|فلسطين|قطر|الكويت|لبنان|ليبيا|مصر|المغرب|موريتانيا|اليمن|بلدان أخرى",
  en: "Algeria|Bahrain|Comoros|Djibouti|Egypt|Iraq|Jordan|Kuwait|Lebanon|Libya|Mauritania|Morocco|Oman|Palestine|Qatar|Saudi Arabia|Somalia|Sudan|Syria|Tunisia|United Arab Emirates|Yemen|Other countries",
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
    const rows = [...html.matchAll(/<details>\s*<summary><h2><strong>([^<]+)<\/strong><span>([^<]+)<\/span><\/h2><\/summary>([\s\S]*?)<\/details>/g)];
    assert.equal(html.match(/<details\b/g).length, 23);
    assert.deepEqual(rows.map(([, name, status]) => [name, status]), order[lang].split("|").map(name => [name, pending]));
    const c = w.countries;
    assert.ok(rows.pop()[3].includes(c.otherAdvice));
    const missing = lang === "ar"
      ? ["اليمن", "لبنان", "ليبيا", "السودان", "موريتانيا", "الصومال", "جيبوتي", "جزر القمر"]
      : ["Yemen", "Lebanon", "Libya", "Sudan", "Mauritania", "Somalia", "Djibouti", "Comoros"];
    for (const [, name, , body] of rows) {
      assert.ok(body.includes(c.choice) && body.includes(c.settingsPending), name);
      assert.ok(body.includes(c.source) && body.includes(c.advice), name);
      assert.equal(body.includes(c.missing), missing.includes(name), name);
      assert.ok(body.includes(`<h3>${c.source}</h3>\n        <p>${missing.includes(name) ? c.missing : pending}</p>`), name);
      assert.ok(!body.includes(c.reason), name);
      assert.doesNotMatch(body, /<a\b|\[|\]|2\.1\.0|الشـ?افعي|Shafi|Hanafi|الحنفي/);
    }
    assert.match(html, /<footer>[^<]*3\.0\.0[^<]*<\/footer>/);
  });

  test(lang + " uses both approved sentences only for Iraq, Lebanon, Bahrain and Kuwait", () => {
    const approved = read("docs/approved-texts.md").split("### 1C.")[1].split("###")[0];
    const [method, , limit] = approved.split("\n").filter(line => line.startsWith(`> ${lang}: `))
      .map(line => line.slice(6));
    assert.ok(method && limit);
    const names = lang === "ar" ? ["العراق", "لبنان", "البحرين", "الكويت"] : ["Iraq", "Lebanon", "Bahrain", "Kuwait"];
    for (const [, name, body] of html.matchAll(/<summary><h2><strong>([^<]+)<\/strong>([\s\S]*?)<\/details>/g)) {
      if (names.includes(name)) assert.ok(body.includes(`<p>${method} ${limit} `), name);
      else assert.ok(!body.includes(method) && !body.includes(limit), name);
    }
  });

  test(lang + " notes follow the country even when the list order changes", () => {
    const notes = lang === "ar"
      ? { فلسطين: "قد يختلف وقت الفجر عن الموعد الرسمي.", تونس: "الصيف", "المملكة العربية السعودية": "العشاء في رمضان" }
      : { Palestine: "Fajr may differ from the official time.", Tunisia: "summer", "Saudi Arabia": "Isha in Ramadan" };
    for (const row of html.matchAll(/<details>\s*<summary><h2><strong>([^<]+)<\/strong>([\s\S]*?)<\/details>/g)) {
      const [, name, content] = row;
      assert.equal(content.includes(w.countries.know), Object.hasOwn(notes, name), name);
      if (notes[name]) assert.ok(content.includes(notes[name]), name);
    }
  });
}

test("country previews stay outside the published site", () => {
  for (const file of publicFiles) {
    assert.doesNotMatch(file, /preview|countries/);
    if (file.endsWith(".html")) assert.doesNotMatch(read(file), /countries-|docs\/preview|اختر بلدك|Choose your country/);
  }
});
