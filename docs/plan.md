# Website plan

Present the phone app only. Marketing supplies Arabic first (`/`, RTL) and English (`/en/`, LTR). Each page needs a language switch, title, description and reciprocal `hreflang`. Use plain HTML and CSS without scripts, cookies or trackers.

## Pages and words

- **Home** `/` — IslamMob, purpose, free with ads, prayer times, adhan reminders, Quran and azkar. Use real screenshots of released screens in the founder’s confirmed style. Omit hidden qibla and planned features.
- **How to use** `/how/` — Choose language, set location, allow notifications, check calculation method and العصر school. Explain reminder limits and reopening the app. Show how to download and open a Mushaf. Name each copy’s print and riwayah once the founder supplies both. Never guess.
- **Privacy** `/privacy/` — State plainly that with contacts permission, version 2.1.0 uploads address book names, numbers and emails to Firebase Firestore from the invitation screen, including people the user never selects. Cover location and address lookup, AdMob, Firebase analytics, messaging, crash reports and storage, YouTube, email attachments and hosting logs. Verify against released builds and store disclosures. Give purposes, recipients, retention, deletion request steps and effective date.
- **Contact** `/contact/` — Short invitation to report issues and a visible, clickable email address once confirmed.

## Review before publication

The Islamic Reviewer checks both languages and screenshots. Verify mobile corrections in the released app.

- **العصر** — Measure shadow growth beyond the noon shadow. «الشافعي» means one object length (majority, including Abu Yusuf and Muhammad). «الحنفي» means twice its length (Abu Hanifa’s well-known view). The gap varies by date and place. Mobile must replace «بساعة واحدة».
- **Umrah** — Shafi‘i and Hanbali schools cite ﴿وَأَتِمُّوا الْحَجَّ وَالْعُمْرَةَ لِلَّهِ﴾ (البقرة: 196) as evidence for obligation once in a lifetime for those able. Hanafi and Maliki schools consider Umrah a confirmed Sunnah and read the command as requiring completion once begun.
- Label Hijri dates «تقويم أم القرى» (Umm al-Qura calendar). Keep sacred text away from buttons, ads and donations.
- Show verified differences beside method names. Recheck 2.1.0 findings before publication. Umm al-Qura Ramadan العشاء runs 30 minutes early, Egypt’s Survey Authority comparison shows Cairo الظهر two minutes late, and Jordan’s Awqaf comparison shows Amman الشروق seven minutes late and المغرب three minutes early. Avoid accuracy guarantees.

## Downloads on Home

Keep buttons, banners and store links off both languages until the founder confirms the corrected app is live in **both stores**. Version 2.1.0 shows Amman’s المغرب three minutes early. Verify destinations before enabling.

- App Store for iPhone — https://apps.apple.com/app/id6670502375
- Google Play for Android — https://play.google.com/store/apps/details?id=com.islammob.app

## Hosting and checks

Offline estimates pending hosting and address decisions. Recommend Cloudflare Pages ($0 with development previews). GitHub Pages ($0 for public code) needs project-relative paths at the default address. Optional domain about $10–15/year.

Keep `dev` out of search. Only the founder publishes `main`. Run `node --test` for metadata, local links, external scripts and premature store links. Check keyboard navigation, narrow phones, 200% text, canonical URLs and sitemap.
