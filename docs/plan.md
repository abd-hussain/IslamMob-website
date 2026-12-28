# Website plan

## Pages and languages
Arabic first (`/`, right to left), English under `/en/`. Each page has both, `hreflang`, its own title and description. Plain HTML and CSS, no JavaScript, cookies or trackers.

| Page | Words needed (from `content` / `marketing`) |
|---|---|
| `/` Home | Name, one-line pitch, feature list, screenshot captions, "free, with ads", two download buttons |
| `/how/` How to use | First start (language, location, Quran download, notifications); choosing adhan and calculation method; opening the Quran |
| `/privacy/` | What the app collects, why, who receives it, how to ask for deletion, date |
| `/contact/` | One sentence and an email address |

Download links, taken from the app's code (not opened live):
- https://apps.apple.com/app/id6670502375
- https://play.google.com/store/apps/details?id=com.islammob.app

## Only true claims
- **May name:** prayer times, adhan reminders, Quran (printed Mushaf, downloaded once), tasbeeh, Hisn al-Muslim, azkar after prayer, Hajj and Umrah guide, istikhara, Hijri-month prayer times.
- **Leave out:** qibla (hidden), Apple Watch, widgets, Live Activities, hadith.
- **Don't promise:** "accurate" times (fixes pending), adhan that never stops (reminders run out after about 5–14 days unopened), "no ads", "your data stays on your phone".
- The Islamic Reviewer checks all words and screenshots.

## Privacy page
The app's "Privacy Policy" screen actually shows terms of use, so it can't be copied. The page must cover, checked against version 2.1.0:
- Contacts: the invite screen uploads names, numbers and emails to Firebase.
- Location: used for prayer times; the phone's address lookup (Apple/Google) receives it.
- Google AdMob (ads), Firebase Analytics, messaging, Firestore and Storage; Crashlytics is included.
- Email reports: whatever the user writes and attaches.
- YouTube (Hajj live view).
- The website host's visitor logs.

Before publishing: verify this list against the store release and both stores' privacy forms.

## Hosting (prices from memory, confirm before buying)
| Choice | Price | Notes |
|---|---|---|
| Cloudflare Pages (recommended) | $0 | Private repo allowed; separate preview for `dev` |
| GitHub Pages | $0 public repo; about $4/month private | One site per repo, so no `dev` copy |
| Firebase Hosting | $0 within free limits | Adds to what we are moving away from |

Domain: about $10–15 a year. None was found in the code. Without one, GitHub Pages serves from a sub-folder, so today's `/css/...` links would break.

`dev` is a preview, hidden from search; `main` is the public site. Only the founder releases.

## Build order, each with tests
1. Privacy and contact pages (stores need a privacy link).
2. Home with download links, then How to use.
3. Search and access: canonical and `hreflang` with the full domain, sitemap, `robots.txt`, share image; check keyboard, 200% text, narrow phones.
4. Screenshots from the redesigned app; before that, no screenshots rather than old or invented ones.

Look: the app's teal `#0B5C60`, flat, once the Home design is confirmed.
