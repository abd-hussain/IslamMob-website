# Website plan

## Pages and languages
Arabic first (`/`, right to left), English under `/en/`, each page with `hreflang`, title and description. Plain HTML and CSS, no JavaScript, cookies or trackers. Words come from `marketing` while `content` is on hold.

| Page | Words needed |
|---|---|
| `/` Home | Name, pitch, features, "free, with ads", download buttons |
| `/how/` How to use | First start (language, location, Quran download, notifications); adhan, calculation method, Asr school; the Quran |
| `/privacy/` | What is collected, why, who receives it, how to ask for deletion, date |
| `/contact/` | One sentence and an email address |

## Religious wording (decided)
- **Asr school:** explain both views. Most scholars (including Maliki, Shafi'i, Hanbali): العصر starts when an object's shadow equals its length, plus its noon shadow. Hanafi: twice its length, plus the noon shadow, so later. Never say "one hour": the gap varies by place and date. The app's "بساعة واحدة" sentence needs correcting.
- **Umrah:** if the site gives a ruling, name both views: obligatory once in a lifetime, or a confirmed Sunnah. Quote ﴿وَأَتِمُّوا الْحَجَّ وَالْعُمْرَةَ لِلَّهِ﴾ (البقرة: 196) with vowel marks and number.

The Islamic Reviewer checks words and screenshots.

## Download buttons (decided)
Published **only when the corrected app is in both stores** (2.1.0 shows Amman's Maghrib 3 minutes early). Until then: no button or store link; a test enforces this. Links (from the app's code, not opened):
- https://apps.apple.com/app/id6670502375
- https://play.google.com/store/apps/details?id=com.islammob.app

## Only true claims
- **May name:** prayer times, adhan reminders, Quran (printed Mushaf, downloaded once), tasbeeh, Hisn al-Muslim, azkar after prayer, Hajj and Umrah guide, istikhara, Hijri-month prayer times.
- **Leave out:** qibla (hidden), Apple Watch, widgets, Live Activities, hadith.
- **Don't promise:** "accurate" times, an adhan that never stops (reminders run out after about 5–14 days unopened), "no ads", "your data stays on your phone".

## Privacy page
Don't copy the app's "Privacy Policy" screen (it shows terms of use). Cover, checked against the store release and privacy forms:
- Contacts: version 2.1.0 uploads names, numbers and emails from the invite screen to Firebase.
- Location: for prayer times; Apple or Google receives it for address lookup.
- AdMob, Firebase Analytics, messaging, Firestore, Storage, Crashlytics (included).
- Email reports: what the user writes and attaches.
- YouTube (Hajj live view) and the host's visitor logs.

## Hosting (prices from memory)
| Choice | Price | Notes |
|---|---|---|
| Cloudflare Pages (recommended) | $0 | Private code allowed; `dev` preview |
| GitHub Pages | $0 public code; about $4/month private | No `dev` copy |
| Firebase Hosting | $0 within free limits | Adds to what we're leaving |

A domain is about $10–15 a year. Without one, GitHub Pages breaks today's `/css/...` links.

`dev` is hidden from search; only the founder releases `main`.

## Build order, with tests
1. Privacy and contact pages (stores need a privacy link).
2. Home without buttons, then How to use.
3. Canonical links, sitemap, `robots.txt`, share image; keyboard, 200% text, narrow phones.
4. Screenshots only from the redesigned app; teal `#0B5C60` once Home is confirmed.
5. Download buttons, once the founder confirms.
