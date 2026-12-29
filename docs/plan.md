# Website plan

Present the phone app. The only tool is prayer times for each city, from the app's own calculation. Marketing supplies Arabic first (`/`, RTL), then English (`/en/`, LTR). Include language switch, title, description and reciprocal `hreflang` throughout. Plain HTML/CSS without scripts, cookies or trackers.

## Rules for all words and pictures

- **Sacred text is kept away from buttons, ads and donations.** This covers pages, screenshots and share images.
- **Hijri dates:** wherever an Umm al-Qura date is shown or described, add the small label «تقويم أم القرى» (“Umm al-Qura calendar”). A date a country announced is labelled «حسب إعلان بلدك» instead. On رمضان, شوال and ذو الحجة with a calculated start, add «بداية الشهر هنا محسوبة، والمعتمد ما تعلنه الجهة الرسمية في بلدك».
- Don't name qibla, Apple Watch, widgets, Live Activities, hadith library or planned features. Don't promise accuracy, uninterrupted adhan or device-only storage.
- Make no promise about ads, on worship screens or anywhere. Say the app is free with ads.

## Pages and words

**Home** `/` — Introduce IslamMob for daily worship. After Islamic review of released screens, describe prayer times, adhan reminders, Quran, post-prayer azkar, tasbeeh, istikhara and Hijri calendar. Post-prayer azkar, tasbeeh and istikhara are named now, though 2.1.0 still has known mistakes in them. Name Hisn al-Muslim only after all 136 chapters are checked, and the Hajj and Umrah guide only after the whole guide is checked.

**How to use** `/how/` — Choose language, set location, allow notifications, reopen before reminders expire (roughly 5–14 days) and after travel. Explain downloading and opening a Mushaf.

- Explain how to check the calculation method, and to change it only if the reader's official authority uses another. Include the reviewer's lines on travel, a country picked by hand, added minutes, closing the app completely, Kuwait (`kuwait_words.md`) and sunrise. Where the app picks a Sunni method (Iraq, Lebanon, Bahrain, Kuwait, Azerbaijan), say that «الجعفري» can be chosen, and beside it that العصر stays on a Sunni rule.
- **العصر, both views.** The majority (Malikis, Shafi‘is, Hanbalis), with Abu Hanifa's students Abu Yusuf and Muhammad ibn al-Hasan al-Shaybani, start العصر when a shadow equals the object's length, beyond its noon shadow: «الشافعي» in the app. Abu Hanifa's known view is twice the length, beyond the noon shadow: «الحنفي». Wherever the two views are given, say they are «عند المذاهب السنّية الأربعة» (“among the four Sunni schools”). The gap between them varies. **Never say the choice changes العصر by one hour.**
- **Umrah**, only where a page speaks of it: Shafi‘is and Hanbalis cite ﴿وَأَتِمُّوا الْحَجَّ وَالْعُمْرَةَ لِلَّهِ﴾ (البقرة: 196) for an obligation once in a lifetime for whoever is able. Malikis and most Hanafis hold it a confirmed Sunnah, and read the verse as requiring completion once begun. The Islamic Reviewer checks the final words. Keep the verse away from buttons.

### Calculation methods and known differences

Keep these names (the store text uses them) and show the differences beside each, wherever it is named. Differences are for version 2.1.0, and are checked again against the released app (button condition 6).

| Method | Recorded difference | Not verified |
|---|---|---|
| Umm al-Qura, «جامعة أم القرى بمكة المكرمة» | Saudi Arabia in Ramadan: العشاء 90 minutes after المغرب, the calendar 120 (minute settings unchanged) | Dated app and official times for one city; other cities and months |
| Egypt's Survey Authority, «الهيئة المصرية العامة للمساحة» | Cairo: الظهر 2 minutes late | Comparison date, both times and settings; other prayers |
| Jordan's Ministry of Awqaf, «وزارة الأوقاف الأردنية» | Amman: المغرب 3 minutes early, الشروق 7 minutes late | Comparison date, both times and settings; other dates |

The Cairo and Amman minute figures need a dated record before production (`main`): date, city, app version, settings, app time, official time and source. Without it they are not published there.

For every method, also say:

- Prayer times may be a full hour wrong after a clock change (**not verified**).
- The month screen uses one clock for all days, so days across a clock change are an hour wrong (read in code, not run). For the public words, use the approved Google Play month-times sentence, in both languages. **Not quoted here yet:** no file the website can read holds it (searched 29 December 2026). `marketing` supplies it; don't write a new one. The method words are not final without it.
- Summer times in northern countries can be wrong.
- A country picked by hand uses one fixed city, Jordan's method and «الشافعي» for العصر (read in code, not run). With it, require «وإن لم يكن بلدك في القائمة فلا تعتمد على المواقيت» and “If your country is not on the list, do not rely on the times”.
- A country picked by hand uses the phone's clock, so faraway countries show wrong times (read in code, not run).
- Italy, Afghanistan and Kosovo get Jordan's method and «الشافعي» even with location on (read in code, not run). So does Kuwait (`kuwait_words.md`).
- After travel, the old method and time zone can stay (read in code, not run).
- «قد يظهر المغرب أبكر من الموعد الرسمي بعدة دقائق في بعض البلدان» and “In some countries, Maghrib may appear several minutes before the official time”.

And for every method, these three sentences, in this order and word for word:

1. Follow the official authority for prayer and fasting:
   - «اعتمد للصلاة والصيام على مواقيت الجهة الدينية الرسمية التي تتبعها.»
   - “For prayer and fasting, rely on the times of the official religious authority you follow.”
2. Wait for Maghrib:
   - «وإذا كان المغرب في التطبيق أبكر منها، فانتظر الموعد الرسمي قبل أن تصلي أو تفطر.»
   - “If the app shows Maghrib earlier, wait for the official time before you pray or break your fast.”
3. Pray Fajr before the official sunrise:
   - «وإذا كان الشروق في التطبيق متأخرًا عنها، فصلِّ الفجر قبل الموعد الرسمي للشروق.»
   - “If the app shows sunrise later, pray Fajr before the official sunrise time.”

For «الشروق», «المغرب» and «الظهر», publish a dated example: date, city, app version, settings, app time, official time and source. No number goes up as an example until all of these are recorded.

**Privacy** `/privacy/` — Verify against releases and store disclosures; the app's own privacy screen shows terms. Until the corrected app is released, say plainly that 2.1.0, with permission, uploads names, numbers and emails from invitations to Firestore, including contacts not selected. Say that 2.1.0 sends the calculation method and العصر school to Google on «حفظ». Say that Google's ads may use the phone's location, and that ads and statistics can estimate it even when the place is chosen by hand. At the release, rewrite these for the released app (button conditions 6 and 7). Include purposes, recipients, effective date, location/address lookup (Apple or Google), AdMob, Firebase Analytics, performance monitoring, messaging, storage, crash reports, YouTube, email attachments and hosting logs. Retention and deletion instructions wait for the founder's decision on contacts already uploaded.

**Contact** `/contact/` — Invite reports by a visible email link to abd.alhaj.hussain@gmail.com, shown here and on the privacy page.

**City prayer times** — They go live only when they match the released app: the same minutes for the same city, date and settings. Beside each timetable show the method, العصر rule and any high-latitude rule. Show a clear “not yet confirmed” note for the countries listed below.

## Download buttons

**Off until the corrected app is live in both stores.** Until then: no buttons, banners or store links, in either language. “Corrected” means المغرب and the other wrong prayer times **and every agreed religious text correction** below. A correction the founder agrees later is added here.

### Religious text corrections the release must hold

The founder's decisions hold the exact choice; the Islamic Reviewer holds the exact words and checks each in the released app.

- **Morning and evening azkar:** evening wording in the evening chapter; every vowel mark in the reviewer's table, and «وَمَلَائِكَتَكَ»; short grading notes; the English source of «سُبْحَانَ اللهِ وَبِحَمْدِهِ» (Muslim 2692); the replacement text for «حَسْبِيَ اللهُ».
- **After prayer:** vowel marks («مِنَ», «النَّارِ», «شَاءَ»); البسملة, آية الكرسي and the last three surahs copied from Tanzil with names and ayah numbers; the grading, timing, repeat and Latin-letters notes; the Friday title; remove «ٱللَّهُمَّ تَقَبَّلْ».
- **Adhan dua and tashahhud:** «وأن محمدًا», «وبمحمدٍ رسولًا», «وابعثه», «عِبَادِ اللهِ».
- **Tasbeeh:** the tahlil; every reward with its source and grading, including «عشرًا»; all wording checked.
- **Hisn al-Muslim:** all 136 chapters checked, with grading notes where scholars differ; chapter 27 sources and meanings; the broken «ﷺ» and words of respect; alternative duas without counters; the closing statement about the book; the English on returning a non-Muslim's greeting.
- **Hajj and Umrah:** every ayah copied from Tanzil; both Umrah views named; the English corrections (the Prophet's words, Saa'i, four Umrahs, sanctity, Haram boundary, Talbiyah, ذو الحليفة, shaving supplication); Umrah timing limits and both pillar classifications; the miqat sentence after a scholar's answer.
- **Istikhara:** explanation moved into a labelled note; disliked times; the note on «فما خاب من استخار»; both views on when the dua is said; remove «وهذا هو دعاء الاستخارة»; the two transliteration spellings; «الاستخارة»; softer consultation and outcome wording; the whole dua visible.
- **Reminders and sharing:** sharing from Hisn al-Muslim sends exactly the dua on screen, with its count and source; the al-Kahf reminder with the «ما بين الجمعتين» wording, its source and gradings; both views on the Friday hour; the Friday dua reminder «إن في الجمعة لساعةً لا يوافقها مسلمٌ يسأل الله فيها خيرًا إلا أعطاه إياه» «رواه مسلم (852)»; the night reminder «أقربُ ما يكون الرَّبُّ من العبدِ في جوفِ اللَّيلِ الآخِر», with «فإن استطعت أن تكون ممن يذكر الله في تلك الساعة فكن» and «رواه الترمذي (3579) وقال: حسن صحيح غريب»; each in both languages; no «لا تنسَ فتح التطبيق لقراءة الأذكار والأدعية بعد صلاتك» message, and no «الختمة» or «الأذكار» in notification texts; the complete sourced «مَنْ دَلَّ عَلَى خَيْرٍ»; no promise of reward for sharing the app.
- **Times, dates and names:** the العصر sentence without “one hour”; Hijri label and calculated-date, sunset and Arafah notes; the «منتصف الليل» note «من المغرب إلى الفجر» (not for the two methods under calculation texts) and the Saudi العشاء note; calculation method names; surah names, numbers and Makkah/Madinah pictures.
- **Terms and Quran copies:** no ownership claim over Quran or hadith; Tanzil named where used; every Mushaf copy checked and any wrong one removed.
- **Calculation and qibla texts:** no «لا أحد», «منتصف الليل» shown as the rule in use, with the note that scholars differ; «تغيير طريقة الحساب قد يغيّر مواقيت الصلاة كلها، ومنها المغرب»; the Sunni and «الجعفري» line in Iraq, Lebanon, Bahrain, Kuwait and Azerbaijan, with the العصر limit; for «الجعفري» and «معهد الجيوفيزياء، جامعة طهران», the night starts at sunset, «من غروب الشمس إلى الفجر»; the Tehran method is marked «(طريقة شيعية)», with the same العصر note as «الجعفري»; «يُحسب اتجاه القبلة من موقعك»; «محسوبة بأقصر طريق إلى الكعبة»; near the Grand Mosque «استقبل الكعبة نفسها».
- **Adhan and recordings:** «الصلاة خير من النوم» for الفجر only, and one الفجر recording without it; shortened adhans end after a complete phrase; early reminders use a different sound and vibration and say, for example, «بقي 15 دقيقة على المغرب، لم يدخل الوقت بعد»; the adhan screen adds «وإذا سافرت فافتح التطبيق لتتحدّث المواقيت»; the istikhara recording's words checked.

### Other conditions for the buttons

1. Prayer times are judged by each country's official authority. An unsafe time (before it begins or after it has ended) is never excused.
2. A check of every current Quran copy is recorded.
3. The scholar has answered on the miqat sentence «فإن أحرم بعده فعليه الفدية».
4. A clear list of countries not yet confirmed is published: Iraq, Bahrain, Qatar, Yemen, Syria, Lebanon, Libya, Sudan, Mauritania, Somalia, Djibouti, Comoros, Tunisia (including summer), Palestine, Morocco, Kuwait, Algeria, United Arab Emirates, Jordan and Oman, plus one line for non-Arab countries. Remove a country only when the released app matches its official timetable.
5. The founder confirms the corrected release is in both stores.
6. Every word on the site, in both languages, that describes only 2.1.0 is replaced with words checked against the released app: the setup steps, the Kuwait paragraph (`kuwait_words.md`), the known differences and the dated examples.
7. The released app no longer uploads contacts (checked in the released app), and the privacy words describe that release. They still say that 2.1.0 uploaded contacts, and that a phone not yet updated still can.

These don't hold the buttons: the istikhara story of the burned hand, and the English “His Throne” for «كُرْسِيُّهُ».

Verify destinations first (from code, not opened):

- iPhone https://apps.apple.com/app/id6670502375
- Android https://play.google.com/store/apps/details?id=com.islammob.app

## Waiting for the founder

- **WAITING — web address:** a free address first; the exact one is known once Cloudflare Pages is connected.
- **WAITING — Mushaf print and riwayah:** the founder gives them for each copy; the site then names them. Don't guess.
- **WAITING — contacts already uploaded:** what happens to them decides the privacy page's retention and deletion words.

Already answered, so not open: hosting is Cloudflare Pages (free); the contact email is above; the privacy page says the contacts upload plainly; both Umrah views are named with who holds them; the site makes no promise about ads on worship screens.

## Build order

1. Privacy and Contact.
2. Home without downloads, then How to use.
3. Canonicals, sitemap, robots.txt, share image. Check keyboard, narrow phones and 200% text.
4. City prayer times, live only when they match the released app.
5. Real screenshots of the released redesign in the founder's confirmed style. Islamic Reviewer checks both languages and images.
6. Download buttons, when every condition above is met.

## Hosting and checks

Cloudflare Pages in the founder's own account; only the founder signs in and connects it. Exclude `dev` from search. Only the founder publishes `main`.

`node --test` checks the pages, links, wording, the no-store-links rule and this plan's main rules. Manually check remote images and CSS, and `itms-apps` in anything that isn't a page.
