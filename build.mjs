// Writes the pages from words/ and copies what gets published into dist/. No packages:  node build.mjs
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import ar from "./words/ar.mjs";
import en from "./words/en.mjs";

const email = "abd.alhaj.hussain@gmail.com";
// The site's address, such as "https://name.pages.dev". Set it once hosting is connected:
// search engines want full addresses in hreflang and canonical.
export const origin = "";
// The Islamic Reviewer has not yet approved the wording on method, Asr and the Hijri month.
// Set to true only when those exact words are in words/. Until then production does not build.
export const wordingApproved = false;
export function checkRelease(branch, approved = wordingApproved) {
  if (branch === "main" && !approved) throw new Error("Not for production: the religious wording is not approved yet.");
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const list = (items, f) => items.map(f).join("\n");
// Arabic inside an English page is marked, so screen readers pronounce it.
const arabic = /«?[\u0600-\u06FF]+(?: [\u0600-\u06FF]+)*»?/g;
const bar = (width) => `<span class="bar w${width}"></span>`;

// Round example numbers, so nobody takes them for today's times.
const times = ["05:00", "06:30", "12:00", "15:00", "17:30", "19:00"];
const next = 3;

const screens = {
  times: (s) => `<div class="screen-head">
  <p class="screen-title">${esc(s.times)}</p>
  <p>${esc(s.next)}: <strong>${esc(s.nextName)}</strong></p>
  <p class="digits" dir="ltr">1:25</p>
  <p>${esc(s.left)}</p>
</div>
<ul class="times">
${list(s.prayers, (p, i) => `  <li${i === next ? ' class="next" aria-current="true"' : ""}><span>${esc(p)}</span> <span dir="ltr">${times[i]}</span></li>`)}
</ul>
<p class="note">${esc(s.example)}</p>`,
  quran: (s) => `<p class="screen-title">${esc(s.quran)}</p>
<div class="leaf" aria-hidden="true">${[9, 8, 9, 7, 9, 8, 9, 6].map(bar).join("")}</div>
<p class="note">${esc(s.quranNote)}</p>
<p class="row"><span>${esc(s.page)} 1</span> <span>${esc(s.bookmark)}</span></p>`,
  azkar: (s) => `<p class="screen-title">${esc(s.azkar)}</p>
<ul class="cards">
${list([[3, 3], [1, 1], [12, 33], [0, 33]], ([done, all]) => `  <li><span aria-hidden="true">${bar(9)}${bar(6)}</span><span class="count" dir="ltr">${done}/${all}</span></li>`)}
</ul>
<p class="note">${esc(s.azkarNote)}</p>`,
  tasbeeh: (s) => `<p class="screen-title">${esc(s.tasbeeh)}</p>
<div class="ring"><p class="digits" dir="ltr">12</p><p>${esc(s.of)} 33</p></div>
<p class="note">${esc(s.tasbeehNote)}</p>`,
};

const mail = `<a href="mailto:${email}" dir="ltr">${email}</a>`;
// Arabic inside an English page is marked.
const textIn = (w) => (value) => (w.lang === "ar" ? esc(value) : esc(value).replace(arabic, '<span lang="ar">$&</span>'));

// Everything around the <main> of a page. `page` is "home", "policy" or "contact".
function layout(w, page, main) {
  const here = page === "home" ? w : w[page];
  const [arPath, enPath] = [ar, en].map((words) => (page === "home" ? words : words[page]).path);
  const otherLink = `href="${w.lang === "ar" ? enPath : arPath}" hreflang="${w.other.lang}" lang="${w.other.lang}"`;
  const home = page === "home" ? "" : w.path;
  const current = (name) => (page === name ? ' aria-current="page"' : "");
  // The contact page already shows the address, so its footer doesn't repeat it.
  const contact = page === "contact" ? "" : `\n  <h2>${esc(w.contactTitle)}</h2>\n  <p>${esc(w.contactText)} ${mail}</p>`;
  return `<!DOCTYPE html>
<!-- Made by build.mjs from words/${w.lang}.mjs. Don't edit by hand. -->
<html lang="${w.lang}" dir="${w.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(here.title)}</title>
<meta name="description" content="${esc(here.description)}">
<meta name="theme-color" content="#0B5C60">
${origin ? `<link rel="canonical" href="${origin}${here.path}">\n` : ""}<link rel="alternate" hreflang="ar" href="${origin}${arPath}">
<link rel="alternate" hreflang="en" href="${origin}${enPath}">
<link rel="alternate" hreflang="x-default" href="${origin}${arPath}">
<link rel="stylesheet" href="/css/site.css">
</head>
<body>
<a class="skip" href="#main">${esc(w.skip)}</a>
<header class="top">
<div class="wrap">
  <a class="brand" href="${w.path}">${esc(w.name)}</a>
  <a class="lang" ${otherLink}>${w.other.name}</a>
  <nav aria-label="${esc(w.menuLabel)}">
    <ul>
      <li><a href="${home}#how">${esc(w.menu.how)}</a></li>
      <li><a href="${home}#questions">${esc(w.menu.questions)}</a></li>
      <li><a href="${w.contact.path}"${current("contact")}>${esc(w.menu.contact)}</a></li>
      <li class="later">${esc(w.timesMenu)}</li>
    </ul>
  </nav>
</div>
</header>
${main}
<footer>
<div class="wrap narrow">${contact}
  <ul class="links">
    <li><a href="${w.policy.path}"${current("policy")}>${esc(w.policy.heading)}</a></li>
    <li><a href="${w.contact.path}"${current("contact")}>${esc(w.contact.heading)}</a></li>
    <li><a ${otherLink}>${w.other.name}</a></li>
  </ul>
</div>
</footer>
</body>
</html>
`;
}

export function renderPolicy(w) {
  const p = w.policy, text = textIn(w);
  return layout(w, "policy", `<main id="main" class="wrap narrow page">
<h1>${esc(p.heading)}</h1>
<p class="note">${esc(p.updated)}</p>
<p>${text(p.intro)}</p>
${list(p.sections, (section) => `<h2>${text(section.title)}</h2>\n${list(section.text, (t) => `<p>${text(t)}</p>`)}`)}
</main>`);
}

// Preview just the 3.0.0 addition, separate from the released 2.1.0 policy.
export function renderPrivacyPreview(w) {
  const p = w.invitationPolicy;
  return `<!DOCTYPE html>
<html lang="${w.lang}" dir="${w.dir}">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(w.policy.title)} 3.0.0</title>
<link rel="stylesheet" href="../../css/site.css">
<main class="wrap narrow page">
<a href="privacy-${w.other.lang}.html" lang="${w.other.lang}">${esc(w.other.name)}</a>
<h1>${esc(w.policy.heading)} 3.0.0</h1>
<h2>${esc(p.title)}</h2>
<p>${esc(p.text)}</p>
<p><strong lang="en">AppsFlyer:</strong> ${esc(p.appsFlyer)}</p>
</main>
</html>
`;
}

export function renderContact(w) {
  const c = w.contact, text = textIn(w);
  return layout(w, "contact", `<main id="main" class="wrap narrow page">
<h1>${esc(c.heading)}</h1>
<p class="address">${esc(c.write)} ${mail}</p>
${list(c.text, (t) => `<p>${text(t)}</p>`)}
<p><a href="${w.policy.path}">${esc(w.policy.heading)}</a></p>
</main>`);
}

export function render(w) {
  const s = w.screen;
  const text = textIn(w);
  return layout(w, "home", `<main id="main">
<section class="hero">
<div class="wrap">
  <div class="intro">
    <h1>${esc(w.headline)}</h1>
    <p class="lead">${esc(w.lead)}</p>
    <p>${esc(w.facts)}</p>
    <p class="soon">${esc(w.soon)}</p>
    <p class="note">${esc(w.timesSoon)}</p>
  </div>
  <div class="showcase">
    <div class="phone" data-nosnippet>
      <div class="screens" tabindex="0" role="group" aria-label="${esc(w.screensLabel)}">
${list(w.features, (f, i) => `<div class="screen screen-${f.id}" id="screen-${i + 1}">
${screens[f.id](s)}
</div>`)}
      </div>
    </div>
    <nav class="dots" aria-label="${esc(w.dotsLabel)}">
${list(w.features, (f, i) => `      <a href="#screen-${i + 1}"><span class="hidden">${esc(f.title)}</span></a>`)}
    </nav>
    <p class="note">${esc(w.drawing)}</p>
  </div>
</div>
</section>
${list(w.features, (f) => `<section class="feature" aria-labelledby="${f.id}">
<div class="wrap">
  <div>
    <h2 id="${f.id}">${esc(f.title)}</h2>
    <p>${esc(f.text)}</p>
  </div>
  <div class="phone" data-nosnippet role="img" aria-label="${esc(`${w.drawingLabel}: ${f.title}`)}">
    <div class="screen screen-${f.id}">
${screens[f.id](s)}
    </div>
  </div>
</div>
</section>`)}
<section class="plain">
<div class="wrap">
  <h2>${esc(w.alsoTitle)}</h2>
  <ul class="tiles">
${list(w.also, (a) => `    <li>${text(a)}</li>`)}
  </ul>
</div>
</section>
<section class="plain" aria-labelledby="how">
<div class="wrap">
  <h2 id="how">${esc(w.howTitle)}</h2>
  <ol class="tiles steps">
${list(w.steps, (step) => `    <li><h3>${esc(step.title)}</h3>${[step.text].flat().map((p) => `<p>${text(p)}</p>`).join("")}</li>`)}
  </ol>
</div>
</section>
<section class="plain" aria-labelledby="questions">
<div class="wrap narrow">
  <h2 id="questions">${esc(w.questionsTitle)}</h2>
${list(w.questions, ({ q, a }) => `  <details><summary>${esc(q)}</summary>${[a].flat().map((p) => `<p>${text(p)}</p>`).join("")}</details>`)}
</div>
</section>
<section class="plain" aria-labelledby="privacy">
<div class="wrap narrow">
  <h2 id="privacy">${esc(w.privacyTitle)}</h2>
  <ul>
${list(w.privacy, (p) => `    <li>${esc(p)}</li>`)}
  </ul>
  <p><a href="${w.policy.path}">${esc(w.privacyNote)}</a></p>
</div>
</section>
</main>`);
}

export function renderNotFound(w) {
  const n = w.notFound;
  return `<!DOCTYPE html>
<!-- Made by build.mjs from words/${w.lang}.mjs. Don't edit by hand. -->
<html lang="${w.lang}" dir="${w.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${esc(n.title)}</title>
<link rel="stylesheet" href="/css/site.css">
</head>
<body>
<main class="wrap narrow missing">
  <h1>${esc(n.heading)}</h1>
  <p>${esc(n.text)}</p>
  <p><a href="${w.path}">${esc(n.home)}</a></p>
  <p><a href="${w.other.path}" hreflang="${w.other.lang}" lang="${w.other.lang}">${w.other.name}</a></p>
</main>
</body>
</html>
`;
}

// Local preview only until 3.0.0. The short entry page stands in for the future guide.
const showSunniChoice = new Set(["IQ", "LB", "BH", "KW"]);
const noOfficialTimetable = new Set(["YE", "LB", "LY", "SD", "MR", "SO", "DJ", "KM"]);

export function renderCountryPreview(w, guide = false) {
  const c = w.countries;
  const title = guide ? w.menu.how : c.title;
  const other = w.other;
  const row = (name, body) => `  <details>
    <summary><h2><strong>${esc(name)}</strong><span>${esc(c.pending)}</span></h2></summary>
    ${body}
  </details>`;
  const section = (heading, text, advice = false) => `<section>
        <h3>${esc(heading)}</h3>
        <p>${esc(text)}</p>${advice ? `\n        <p class="advice">${esc(c.advice)}</p>` : ""}
      </section>`;
  const country = ([code, name]) => {
    const choice = showSunniChoice.has(code) ? `${c.sunniChoice} ${c.settingsPending}` : c.settingsPending;
    const sections = [section(c.choice, choice)];
    if (c.notes[code]) sections.push(section(c.know, c.notes[code]));
    sections.push(section(c.source, noOfficialTimetable.has(code) ? c.missing : c.pending, true));
    return row(name, `<div class="country-info">
      ${sections.join("\n      ")}
    </div>`);
  };
  return `<!DOCTYPE html>
<html lang="${w.lang}" dir="${w.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${esc(title)} · ${esc(w.name)}</title>
<link rel="stylesheet" href="../../css/site.css">
<link rel="stylesheet" href="countries.css">
</head>
<body>
<header>
<div class="wrap narrow">
  <nav>
    ${guide ? "" : `<a class="back" href="how-${w.lang}.html">${esc(w.menu.how)}</a>`}
    <a href="${guide ? "how" : "countries"}-${other.lang}.html" lang="${other.lang}" hreflang="${other.lang}">${esc(other.name)}</a>
  </nav>
  <h1>${esc(title)}</h1>
  ${guide ? "" : `<p>${esc(c.subtitle)}</p>`}
</div>
</header>
<main class="wrap narrow">
${guide ? `<a href="countries-${w.lang}.html">${esc(c.title)}</a>` : `<p>${esc(c.warning)}</p>
<p><strong>${esc(c.pending)}:</strong> ${esc(c.reason)}</p>
<div class="countries">
${list(Object.entries(c.names), country)}
${row(c.other, `<p>${esc(c.otherAdvice)}</p>`)}
</div>
<footer>${esc(c.version)}</footer>`}
</main>
</body>
</html>
`;
}

export const pages = { "index.html": ar, "en/index.html": en };
// The other pages: the file, its words and what writes it.
export const subPages = {
  "privacy/index.html": [ar, renderPolicy],
  "en/privacy/index.html": [en, renderPolicy],
  "contact/index.html": [ar, renderContact],
  "en/contact/index.html": [en, renderContact],
};
// Cloudflare Pages serves the nearest 404.html; without one it answers every address with the home page.
export const notFoundPages = { "404.html": ar, "en/404.html": en };

// Only these files are published: never docs/, test/, words/ or this file. Add a new file here.
export const publicFiles = [
  "404.html", "contact/index.html", "css/site.css", "en/404.html", "en/contact/index.html",
  "en/index.html", "en/privacy/index.html", "img/star.svg", "index.html", "privacy/index.html",
];

// A link could lead to any file on the build machine, so every part of the path is checked.
function mustBeRegular(root, file) {
  const parts = file.split("/");
  parts.forEach((_, i) => {
    const stat = fs.lstatSync(path.join(root, ...parts.slice(0, i + 1)));
    const right = i === parts.length - 1 ? stat.isFile() : stat.isDirectory();
    if (!right) throw new Error(`Not published, not a regular file: ${file}`);
  });
}

export function publish(to, { branch, root = import.meta.dirname } = {}) {
  for (const file of publicFiles) mustBeRegular(root, file);
  fs.rmSync(to, { recursive: true, force: true });
  for (const file of publicFiles) {
    fs.mkdirSync(path.join(to, path.dirname(file)), { recursive: true });
    fs.copyFileSync(path.join(root, file), path.join(to, file));
  }
  // Only production may be found by search engines. Cloudflare Pages reads _headers.
  if (branch !== "main") fs.writeFileSync(path.join(to, "_headers"), "/*\n  X-Robots-Tag: noindex\n");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  // Cloudflare Pages names the branch it is building.
  checkRelease(process.env.CF_PAGES_BRANCH);
  const write = (file, html) => {
    fs.mkdirSync(path.join(import.meta.dirname, path.dirname(file)), { recursive: true });
    fs.writeFileSync(path.join(import.meta.dirname, file), html);
  };
  for (const [file, words] of Object.entries(pages)) write(file, render(words));
  for (const [file, [words, page]] of Object.entries(subPages)) write(file, page(words));
  for (const [file, words] of Object.entries(notFoundPages)) write(file, renderNotFound(words));
  for (const w of [ar, en]) {
    write(`docs/preview/privacy-${w.lang}.html`, renderPrivacyPreview(w));
    write(`docs/preview/how-${w.lang}.html`, renderCountryPreview(w, true));
    write(`docs/preview/countries-${w.lang}.html`, renderCountryPreview(w));
  }
  publish(path.join(import.meta.dirname, "dist"), { branch: process.env.CF_PAGES_BRANCH });
}
