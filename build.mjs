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

export function render(w) {
  const s = w.screen;
  const text = (value) => (w.lang === "ar" ? esc(value) : esc(value).replace(arabic, '<span lang="ar">$&</span>'));
  const otherLink = `href="${w.other.path}" hreflang="${w.other.lang}" lang="${w.other.lang}"`;
  return `<!DOCTYPE html>
<!-- Made by build.mjs from words/${w.lang}.mjs. Don't edit by hand. -->
<html lang="${w.lang}" dir="${w.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(w.title)}</title>
<meta name="description" content="${esc(w.description)}">
<meta name="theme-color" content="#0B5C60">
${origin ? `<link rel="canonical" href="${origin}${w.path}">\n` : ""}<link rel="alternate" hreflang="ar" href="${origin}/">
<link rel="alternate" hreflang="en" href="${origin}/en/">
<link rel="alternate" hreflang="x-default" href="${origin}/">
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
      <li><a href="#how">${esc(w.menu.how)}</a></li>
      <li><a href="#questions">${esc(w.menu.questions)}</a></li>
      <li><a href="#contact">${esc(w.menu.contact)}</a></li>
      <li class="later">${esc(w.timesMenu)}</li>
    </ul>
  </nav>
</div>
</header>
<main id="main">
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
  <p class="note">${esc(w.privacyNote)}</p>
</div>
</section>
</main>
<footer id="contact">
<div class="wrap narrow">
  <h2>${esc(w.contactTitle)}</h2>
  <p>${esc(w.contactText)} <a href="mailto:${email}" dir="ltr">${email}</a></p>
  <p><a ${otherLink}>${w.other.name}</a></p>
</div>
</footer>
</body>
</html>
`;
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

export const pages = { "index.html": ar, "en/index.html": en };
// Cloudflare Pages serves the nearest 404.html; without one it answers every address with the home page.
export const notFoundPages = { "404.html": ar, "en/404.html": en };

// Only these files are published: never docs/, test/, words/ or this file. Add a new file here.
export const publicFiles = ["404.html", "css/site.css", "en/404.html", "en/index.html", "img/star.svg", "index.html"];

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
  const write = (file, html) => fs.writeFileSync(path.join(import.meta.dirname, file), html);
  for (const [file, words] of Object.entries(pages)) write(file, render(words));
  for (const [file, words] of Object.entries(notFoundPages)) write(file, renderNotFound(words));
  publish(path.join(import.meta.dirname, "dist"), { branch: process.env.CF_PAGES_BRANCH });
}
