# IslamMob website

The site people see when they type our domain: what the IslamMob phone app is, how to use it, and where to download it. Plain HTML and CSS, Arabic first, English under `/en/`. No scripts, trackers or cookies.

**Change words** in `words/ar.mjs` and `words/en.mjs`, then write the pages again. Don't edit the `.html` files by hand.

```bash
node build.mjs
```

See it on this Mac, at http://localhost:8080 (Arabic) and http://localhost:8080/en/ (English). Run `node build.mjs` first. Only this Mac can reach it, and it shows only what gets published. Stop it with Ctrl+C.

```bash
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

```bash
node --test
```

Branches: `dev` for development, `main` for production.

**Hosting.** `node build.mjs` also copies the site files, and nothing else, into `dist/`. In Cloudflare Pages set the build command to `node build.mjs` and the output folder to `dist`. A production (`main`) build fails on purpose while `wordingApproved` in `build.mjs` is `false`. Once the site has its address, set `origin` in `build.mjs` and build again.
