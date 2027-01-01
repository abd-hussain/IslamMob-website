// Checks every page without any package:  node --test
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { notFoundPages, origin, pages as built, publicFiles, publish, render, renderNotFound, subPages } from "../build.mjs";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const files = fs.readdirSync(root, { recursive: true }).map(String).filter((f) => !/^(\.git|dist|docs|test)(\/|$)|node_modules/.test(f));
const all = files.filter((f) => f.endsWith(".html"));
const pages = all.filter((f) => !f.endsWith("404.html"));
const fileOf = (to) => (to.endsWith("/") ? `${to}index.html` : to).replace(/^\//, "");
const exists = (to) => fs.existsSync(path.join(root, fileOf(to)));
const homes = Object.keys(built).map((file) => path.normalize(file));

for (const [file, [words, page]] of Object.entries(subPages)) {
  test(`${file}: is up to date with its words (run node build.mjs)`, () => assert.equal(read(file), page(words)));
}

test("there is an Arabic and an English start page", () => assert.ok(pages.includes("index.html") && pages.includes(path.join("en", "index.html"))));

for (const [file, words] of Object.entries(built)) {
  test(`${file}: is up to date with its words (run node build.mjs)`, () => assert.equal(read(file), render(words)));
}

for (const [file, words] of Object.entries(notFoundPages)) {
  test(`${file}: up to date, not indexed, leads home`, () => {
    const html = read(file);
    assert.equal(html, renderNotFound(words));
    assert.match(html, /<meta name="robots" content="noindex">/);
    assert.match(html, new RegExp(`<html lang="${words.lang}" dir="${words.dir}">`));
    assert.ok(html.includes(`href="${words.path}"`));
    assert.doesNotMatch(html, /<(script|iframe|form)\b/i);
  });
}

const temporary = (run) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "islammob-site-"));
  try {
    run(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
};
const filesIn = (dir) => fs.readdirSync(dir, { recursive: true }).map(String)
  .filter((f) => fs.statSync(path.join(dir, f)).isFile()).map((f) => f.split(path.sep).join("/")).sort();

test("production publishes the approved files and nothing else", () => temporary((to) => {
  publish(to, { branch: "main" });
  assert.deepEqual(filesIn(to), [
    "404.html", "contact/index.html", "css/site.css", "en/404.html", "en/contact/index.html",
    "en/index.html", "en/privacy/index.html", "img/star.svg", "index.html", "privacy/index.html",
  ]);
}));

test("dev and unnamed branches are kept out of search", () => {
  for (const branch of ["dev", "a-preview", undefined]) {
    temporary((to) => {
      publish(to, { branch });
      assert.equal(fs.readFileSync(path.join(to, "_headers"), "utf8"), "/*\n  X-Robots-Tag: noindex\n");
    });
  }
});

test("a file nobody approved stays out, and a link is refused", () => temporary((copy) => temporary((to) => {
  for (const file of publicFiles) fs.cpSync(path.join(root, file), path.join(copy, file));
  fs.writeFileSync(path.join(copy, "en", "notes.txt"), "private");
  publish(to, { branch: "main", root: copy });
  assert.deepEqual(filesIn(to), [...publicFiles].sort());

  // A linked file.
  fs.rmSync(path.join(copy, "index.html"));
  fs.symlinkSync(path.join(copy, "en", "notes.txt"), path.join(copy, "index.html"));
  assert.throws(() => publish(to, { root: copy }), /not a regular file: index\.html/);
  fs.rmSync(path.join(copy, "index.html"));
  fs.cpSync(path.join(root, "index.html"), path.join(copy, "index.html"));

  // A linked folder.
  fs.renameSync(path.join(copy, "css"), path.join(copy, "elsewhere"));
  fs.symlinkSync(path.join(copy, "elsewhere"), path.join(copy, "css"));
  assert.throws(() => publish(to, { root: copy }), /not a regular file: css\/site\.css/);
})));

test("both languages have the same parts, with nothing left empty", () => {
  const shape = (value) => {
    if (Array.isArray(value)) return value.map(shape);
    if (typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, shape(inner)]));
    assert.ok(value.trim(), "an empty text");
    return "text";
  };
  assert.deepEqual(shape(built["index.html"]), shape(built["en/index.html"]));
});

for (const page of pages) {
  const html = read(page), english = page.startsWith("en");
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);

  test(`${page}: language, direction, title and description`, () => {
    assert.match(html, english ? /<html lang="en" dir="ltr">/ : /<html lang="ar" dir="rtl">/);
    const description = html.match(/<meta name="description" content="([^"]+)">/)?.[1] ?? "";
    // The contact pages carry Marketing's own short title and description, checked word for word below.
    if (!page.includes("contact")) {
      assert.match(html, english ? /<title>IslamMob: [^<]+<\/title>/ : /<title>إسلام موب: [^<]+<\/title>/);
      assert.ok(description.length >= 50 && description.length <= 170, `description is ${description.length} long`);
    }
    assert.equal(html.match(/<h1/g)?.length, 1);
  });
  test(`${page}: hreflang names both languages and the default`, () => {
    const links = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map((m) => `${m[1]} ${m[2]}`);
    // The same page in the other language: "" for the start page, "privacy/" or "contact/".
    const folder = page.split(path.sep).join("/").replace(/^en\//, "").replace("index.html", "");
    assert.deepEqual(links, [`ar ${origin}/${folder}`, `en ${origin}/en/${folder}`, `x-default ${origin}/${folder}`]);
    // The visible language link goes to that same page.
    assert.ok(html.includes(`<a class="lang" href="${english ? "/" : "/en/"}${folder}"`));
  });
  test(`${page}: every link, picture and jump exists`, () => {
    // The page's own full addresses (canonical, hreflang) count as local ones.
    const local = origin ? html.replaceAll(`href="${origin}/`, 'href="/') : html;
    for (const [, to] of local.matchAll(/(?:href|src)="([^"]*)"/g)) {
      if (to.startsWith("mailto:")) assert.equal(to, "mailto:abd.alhaj.hussain@gmail.com");
      else if (to.startsWith("#")) assert.ok(ids.includes(to.slice(1)), `${to} is missing`);
      else {
        const [address, jump] = to.split("#");
        assert.ok(address.startsWith("/") && !address.startsWith("//") && exists(address), `${to} is missing or outside the site`);
        if (jump) assert.ok(read(fileOf(address)).includes(` id="${jump}"`), `${to} is missing`);
      }
    }
    assert.equal(new Set(ids).size, ids.length, "an id is used twice");
  });
  test(`${page}: no scripts, frames or outside files`, () => {
    assert.doesNotMatch(html, /<(script|iframe|object|embed|form|input|base)\b|\son\w+=|\s(style|srcset)=|http-equiv/i);
  });
  // Founder, 2026-12-28: no download buttons until the corrected app is in the stores. Remove only then.
  test(`${page}: no store links yet`, () => assert.doesNotMatch(html, /apps\.apple\.com|itunes\.apple\.com|play\.google\.com|market:\/\/|itms-apps|apple-itunes-app/i));
  test(`${page}: leads to the privacy and contact pages, and shows the address`, () => {
    for (const to of ["privacy/", "contact/"]) assert.ok(html.includes(`href="${english ? "/en/" : "/"}${to}"`), to);
    assert.ok(html.includes("mailto:abd.alhaj.hussain@gmail.com"));
  });
  if (homes.includes(page)) test(`${page}: four screens and four dots`, () => {
    assert.deepEqual(ids.filter((i) => i.startsWith("screen-")), ["screen-1", "screen-2", "screen-3", "screen-4"]);
    assert.equal(html.match(/href="#screen-\d"/g)?.length, 4);
  });
  // No Quran, hadith or dua text, and nothing the site may not claim.
  test(`${page}: no sacred text and no forbidden claims`, () => {
    assert.doesNotMatch(html, /[﴿﴾ﷺ]|سبحان|الحمد لله|الله أكبر|اللهم|Subhan|Alhamdulillah/i);
    assert.doesNotMatch(html, /القبلة|qibla|widget|Apple Watch|Live Activit|no ads|ad-free|بلا إعلانات|accurate|مواقيت دقيقة|never (fails|stops)|حصن المسلم|Hisn/i);
  });
}

// The order of the app's first start: language and location, Mushaf, notifications.
test("the three steps are in the app's order", () => {
  for (const [file, order] of [["index.html", ["موقعك", "المصحف", "بالإشعارات"]], ["en/index.html", ["location", "Mushaf", "notifications"]]]) {
    const titles = [...read(file).matchAll(/<li><h3>([^<]+)<\/h3>/g)].map((m) => m[1]);
    assert.equal(titles.length, 3);
    order.forEach((word, i) => assert.ok(titles[i].includes(word), `${file}: step ${i + 1} should be about ${word}`));
  }
});

// Not named until the Islamic Reviewer has checked the whole guide.
test("no Hajj guide or broadcast", () => {
  for (const file of all) assert.doesNotMatch(read(file), /الحج|العمرة|البث|Hajj|Umrah|broadcast/i, file);
});

test("the privacy summary names everything it must", () => {
  const needed = {
    "index.html": [/الموقع الجغرافي/, /Apple/, /AdMob/, /Firebase/, /YouTube/, /2\.1\.0/, /جهات الاتصال/, /من لم تختره/, /كوكيز/],
    "en/index.html": [/Location/, /Apple/, /AdMob/, /Firebase/, /YouTube/, /2\.1\.0/, /Contacts/, /did not select/, /cookies/],
  };
  for (const [file, patterns] of Object.entries(needed)) {
    const summary = read(file).match(/id="privacy">[\s\S]*?<\/ul>/)[0];
    for (const pattern of patterns) assert.match(summary, pattern, file);
  }
});

// What docs/plan.md says the privacy page must name. It says nothing about how long contacts are kept,
// or that they were erased. The one removal promise allowed is the founder's 30 days, word for word
// (pages.test.mjs requires it); it is set aside here so any other such claim still fails.
test("the privacy page names what 2.1.0 sends, and promises nothing about old uploads", () => {
  const needed = {
    "privacy/index.html": [/2\.1\.0/, /من لم تختره/, /Apple أو Google/, /جميع إعدادات حساب المواقيت/, /مذهبك الديني/, /المنطقة الزمنية/, /خطوط العرض المرتفعة/, /AdMob/, /موقع هاتفك/, /Analytics/, /Crashlytics/, /Performance/, /Cloud Messaging/, /قائمة المصاحف/, /YouTube/, /ترفقه من صور/, /كوكيز/],
    "en/privacy/index.html": [/2\.1\.0/, /did not select/, /Apple or Google/, /all your prayer calculation settings/, /religious school/, /time zone/, /high-latitude/, /AdMob/, /phone's location/, /Analytics/, /Crashlytics/, /Performance/, /Cloud Messaging/, /list of Mushafs/, /YouTube/, /pictures you attach/, /cookies/],
  };
  for (const [file, patterns] of Object.entries(needed)) {
    const main = read(file).split("<main")[1].split("</main>")[0].replaceAll("&#39;", "'").replace(/<\/?span[^>]*>/g, "");
    for (const pattern of patterns) assert.match(main, pattern, file);
    const rest = main.replace(/<p>(لطلب حذف رقمك، أرسله[^<]*30 يومًا من وصول طلبك\.)<\/p>/, "");
    assert.doesNotMatch(rest, /erase|delet|retain|kept for|not shared|only on your (phone|device)|نحذف|حذف|نحتفظ|لا نشارك|على جهازك فقط/i, file);
  }
});

// The text a visitor reads, without tags.
const plain = (html) => html.replace(/<[^>]+>/g, "").replaceAll("&#39;", "'").replaceAll("&quot;", '"');
const mainOf = (file) => plain(read(file).split("<main")[1].split("</main>")[0]);

// Marketing's words, draft 2 of 30 December, section 3.
test("the contact pages use Marketing's words", () => {
  const words = {
    "contact/index.html": ["تواصل معنا", "أبلغ عن مشكلة أو أرسل اقتراحًا.", [
      "راسلنا: abd.alhaj.hussain@gmail.com",
      "إذا بدا لك وقت صلاة خاطئًا، فأرسل مدينتك والتاريخ ووقت التطبيق والوقت الرسمي.",
      "في التطبيق: «الاعدادات»، ثم «الإبلاغ عن مشكلة أو اقتراحها في التطبيق». ويرسل الإصدار 2.1.0 نسخة من الرسالة إلى عنوان ثانٍ.",
    ]],
    "en/contact/index.html": ["Contact IslamMob", "Report a problem or send a suggestion.", [
      "Write to us: abd.alhaj.hussain@gmail.com",
      "If a prayer time looks wrong, send your city, date, the app's time and the official time.",
      'In the app: "Settings", then "Report or Suggest issue in the app". Version 2.1.0 also copies the message to a second address.',
    ]],
  };
  for (const [file, [title, description, lines]] of Object.entries(words)) {
    assert.ok(read(file).includes(`<title>${title}</title>`), file);
    assert.ok(read(file).includes(`<meta name="description" content="${description}">`), file);
    for (const line of lines) assert.ok(mainOf(file).includes(line), `${file}: ${line}`);
  }
});

test("the privacy page names the second address, ad identifiers, the font and how to stop contact uploads", () => {
  const needed = {
    "privacy/index.html": [
      "أسماءها وأرقامها وعناوين بريدها",
      "ويرسل الإصدار 2.1.0 نسخة من الرسالة إلى عنوان ثانٍ.",
      "معرّف الإعلانات ومعرّفات الجهاز",
      "Google Fonts",
      "فأوقف إذن جهات الاتصال للتطبيق من إعدادات هاتفك",
    ],
    "en/privacy/index.html": [
      "names, numbers and email addresses",
      "Version 2.1.0 also copies the message to a second address.",
      "advertising ID, device identifiers",
      "Google Fonts",
      "turn off the app's contacts permission in your phone's settings",
    ],
  };
  for (const [file, lines] of Object.entries(needed)) {
    for (const line of lines) assert.ok(mainOf(file).includes(line), `${file}: ${line}`);
  }
  // Ad identifiers belong under Ads.
  for (const [file, title, words] of [["privacy/index.html", "الإعلانات", "معرّف الإعلانات"], ["en/privacy/index.html", "Ads", "advertising ID"]]) {
    const ads = read(file).split(`<h2>${title}</h2>`)[1]?.split("<h2>")[0] ?? "";
    assert.ok(ads.includes(words), file);
  }
});

test("no page shows any other email address", () => {
  for (const file of all) {
    for (const [address] of read(file).matchAll(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g)) assert.equal(address, "abd.alhaj.hussain@gmail.com", file);
  }
});

test("Arabic on the English pages is marked as Arabic", () => {
  for (const file of ["en/index.html", "en/404.html", "en/privacy/index.html", "en/contact/index.html"]) {
    const body = read(file).split("<body>")[1];
    const rest = body.replace(/<(span|a)\b[^>]*\slang="ar"[^>]*>[^<]*<\/\1>/g, "");
    assert.doesNotMatch(rest, /[\u0600-\u06FF]/, file);
  }
});

test("drawn phones stay out of search snippets, and the lower ones are named pictures", () => {
  for (const file of ["index.html", "en/index.html"]) {
    const phones = read(file).match(/<div class="phone"[^>]*>/g);
    assert.equal(phones.length, 5);
    for (const phone of phones) assert.match(phone, /data-nosnippet/);
    for (const phone of phones.slice(1)) assert.match(phone, /role="img" aria-label="[^"]+"/);
  }
});

test("stylesheets and drawings load nothing from outside", () => {
  for (const file of files.filter((f) => /\.(css|svg)$/.test(f))) {
    const text = read(file);
    assert.doesNotMatch(text, /@import|<script|url\((?!\s*["']?\/(?!\/))|href=/i, file);
    for (const [, to] of text.matchAll(/url\(\s*["']?(\/[^"')]+)/g)) assert.ok(exists(to), `${file}: ${to} is missing`);
  }
});
