# Website plan

Present the phone app only. Marketing supplies Arabic first (`/`, RTL), then English (`/en/`, LTR). Include language switch, title, description and reciprocal `hreflang` throughout. Plain HTML/CSS without scripts, cookies or trackers.

## Pages and words

**Home** `/` — Introduce IslamMob for daily worship, free with ads. After Islamic review of released screens, describe prayer times, adhan reminders, Quran, post-prayer azkar, tasbeeh, Hisn al-Muslim, Hajj/Umrah guide, istikhara and Hijri calendar. Label Hijri dates «تقويم أم القرى» (add “Umm al-Qura calendar” in English).

Don't name qibla, Apple Watch, widgets, Live Activities, hadith library or planned features. Don't promise accuracy, uninterrupted adhan, no ads or device-only storage.

**How to use** `/how/` — Choose language, set location, allow notifications, reopen before reminders expire (roughly 5–14 days). Explain downloading and opening a Mushaf. Name each print and riwayah after founder confirmation.

- Explain how to check the calculation method. Include Umm al-Qura, Egypt’s Survey Authority and Jordan’s Ministry of Awqaf. Beside every method named anywhere, publish the released version’s differences confirmed by `islamic`. For «الشروق», «المغرب» and «الظهر» include date, city, version, settings, app time and official timetable time with source.
- العصر starts when shadow growth beyond noon’s shadow reaches one object length («الشافعي», majority including Abu Yusuf and Muhammad) or two («الحنفي», Abu Hanifa’s well-known view). The gap varies. Verify Mobile replaced «بساعة واحدة».
- Umrah — Shafi‘is and Hanbalis cite ﴿وَأَتِمُّوا الْحَجَّ وَالْعُمْرَةَ لِلَّهِ﴾ (البقرة: 196) for obligation once per lifetime if able. Hanafis and Malikis consider Umrah a confirmed Sunnah, reading the command as requiring completion once begun.

**Privacy** `/privacy/` — The app’s privacy screen shows terms. Verify against releases and store disclosures. With permission, 2.1.0 uploads names, numbers and emails to Firestore from invitations, including unselected contacts. Retention and deletion instructions await the founder’s uploaded-contacts decision. Include purposes, recipients, effective date, location/address lookup, AdMob, Firebase Analytics, messaging, storage, crash reports, YouTube, email attachments and hosting logs.

**Contact** `/contact/` — Invite reports via confirmed, visible email link.

## Build order

1. Privacy and Contact.
2. Home without downloads, then How to use.
3. Canonicals, sitemap, robots.txt, share image. Check keyboard, narrow phones and 200% text.
4. Real screenshots of the released redesign in the founder’s confirmed style. Verify prayer and religious text corrections in both releases. Islamic Reviewer checks both languages and images. Separate sacred text from buttons, ads and donations.
5. Home downloads in both languages only after founder confirms corrected releases in both stores. Until then exclude buttons, banners and store links. Verify destinations first (from code, not opened).
   - iPhone https://apps.apple.com/app/id6670502375
   - Android https://play.google.com/store/apps/details?id=com.islammob.app

## Hosting and checks

Pending founder choice. Offline estimates include Cloudflare Pages ($0 with previews), GitHub Pages ($0 public repository, adjust project paths), optional domain ($10–15/year). Exclude `dev` from search. Only founder publishes `main`.

`node --test` checks homepages, basic metadata, root-relative paths and selected script/store patterns. Manually check `hreflang`, page-relative links, all scripts, remote images and CSS, and `itms-apps`.
