# Website plan

Present the phone app. The only tool is prayer times for each city, from the app's own calculation. Marketing supplies Arabic first (`/`, RTL), then English (`/en/`, LTR). Include language switch, title, description and reciprocal `hreflang` throughout. Plain HTML/CSS without scripts, cookies or trackers.

## Rules for all words and pictures

- **Sacred text is kept away from buttons, ads and donations.** This covers pages, screenshots and share images.
- **Hijri dates:** wherever an Umm al-Qura date is shown or described, add the small label «تقويم أم القرى» (“Umm al-Qura calendar”). A date a country announced is labelled «حسب إعلان بلدك» instead. Palestine (founder, 30 December): use Palestine's announced date wherever the app uses Palestine's prayer times, including on phones whose country says Israel. The released app must do this; it is **not verified** as done. On رمضان, شوال and ذو الحجة with a calculated start, add «بداية الشهر هنا محسوبة، والمعتمد ما تعلنه الجهة الرسمية في بلدك» (“The start of the month here is calculated. The date to rely on is the one your country's official authority announces.”).
- Don't name qibla, Apple Watch, widgets, Live Activities, hadith library or planned features. Don't promise accuracy, uninterrupted adhan or device-only storage.
- Make no promise about ads, on worship screens or anywhere. Say the app is free with ads.

## Pages and words

**Home** `/` — Introduce IslamMob for daily worship. After Islamic review of released screens, describe prayer times, adhan reminders, Quran, post-prayer azkar, tasbeeh, istikhara and Hijri calendar. Post-prayer azkar, tasbeeh and istikhara are named now, though 2.1.0 still has known mistakes in them. Leave Hajj and Umrah off both home pages. Name Hisn al-Muslim only after all 136 chapters are checked and corrected in the released app, and mention the Hajj guide elsewhere only after the whole guide is checked and corrected in the released app.

Keep a short warning on Home and link directly to the full prayer-time warnings in How to use.

- «قد يظهر المغرب أبكر من الموعد الرسمي بعدة دقائق في بعض البلدان. اعتمد للصلاة والصيام على مواقيت الجهة الدينية الرسمية التي تتبعها.» [طريقة الاستخدام](/how/)
- “In some countries, Maghrib may appear several minutes before the official time. For prayer and fasting, rely on the times of the official religious authority you follow.” [How to use](/en/how/)

**How to use** `/how/` — Choose language, set location, allow notifications, close completely and reopen regularly to renew reminders (actual duration **not verified**), and check settings after travel. Explain downloading and opening a Mushaf. From `website_facts_2.1.0.md` (mobile `docs/checks/`, read from code, not tried on a phone): azkar after prayer appear as a list, tap each to count; the tasbeeh screen turns counting sound and vibration on or off. Don't describe the azkar finish card.

- Explain how to check the calculation method, and to change it only if the reader's official authority uses another. Include the reviewer's lines on travel, a country picked by hand, added minutes, closing the app completely, Kuwait (`kuwait_words.md`) and sunrise. Where the app picks a Sunni method (Iraq, Lebanon, Bahrain, Kuwait, Azerbaijan), say that «الجعفري» can be chosen, and beside it that العصر stays on a Sunni rule.
- **العصر, both views.** The majority (Malikis, Shafi‘is, Hanbalis), with Abu Hanifa's students Abu Yusuf and Muhammad ibn al-Hasan al-Shaybani, start العصر when a shadow equals the object's length, beyond its noon shadow: «الشافعي» in the app. Abu Hanifa's known view is twice the length, beyond the noon shadow: «الحنفي». Wherever the two views are given, say they are «عند المذاهب السنّية الأربعة» (“among the four Sunni schools”). Use “Among the four Sunni schools there are two views on when Asr begins.” in setup and the times answer (reviewer, 29 December, 04-32-41). The gap between them varies. **Never say the choice changes العصر by one hour.**
- **Umrah**, only where a page speaks of it: Shafi‘is and Hanbalis cite ﴿وَأَتِمُّوا الْحَجَّ وَالْعُمْرَةَ لِلَّهِ﴾ (البقرة: 196) for an obligation once in a lifetime for whoever is able. Malikis and most Hanafis hold it a confirmed Sunnah, and read the verse as requiring completion once begun. The Islamic Reviewer specified “Malikis and most Hanafis” on 29 December in report 16-08-16, point 3. Final wording still needs review. Keep the verse away from buttons.

### Calculation methods and known differences

Keep these names (the store text uses them) and show the differences beside each, wherever it is named. Differences are for version 2.1.0, and are checked again against the released app (button condition 6).

| Method | Difference found in 2.1.0 | Not verified | May be published |
|---|---|---|---|
| Umm al-Qura, «جامعة أم القرى بمكة المكرمة» | In Saudi Arabia in Ramadan with Umm al-Qura and with the minute settings unchanged, the app shows العشاء 90 minutes after المغرب. The Umm al-Qura calendar shows 120 minutes after المغرب. | Dated app and official times for one city; other cities and months | Yes: this difference (approved words are in `words/`), keeping Saudi Arabia, Ramadan, the method, the unchanged minute settings and the calendar together. No claim about other months |
| Egypt's Survey Authority, «الهيئة المصرية العامة للمساحة» | Cairo: الظهر 2 minutes late | Comparison date, both times and settings; other prayers | The method name and the warnings below. **Not** “2 minutes late” until the dated record exists |
| Jordan's Ministry of Awqaf, «وزارة الأوقاف الأردنية» | Amman: المغرب 3 minutes early, الشروق 7 minutes late | Comparison date, both times and settings; other dates | The method name and the warnings below. **Not** “3 minutes early” or “7 minutes late” until the dated record exists |

The Cairo and Amman minute figures need a dated record before production (`main`): date, city, app version, settings, app time, official time and source. Without it they are not published there.

The following are 2.1.0 risks. Exact behaviour on a phone is **not verified** here. Use the conditional warnings below, never a guarantee. Code observations and unfinished mobile timetable drafts cannot establish official agreement.

For every method, also say:

- «بعد تغيير الساعة قد تخطئ المواقيت ساعة كاملة أو أكثر. وقد يظهر الخطأ مسبقًا في جدول الشهر للأيام التالية لتغيير الساعة.» / “After a clock change, times may be off by an hour or more. The monthly timetable can already show the wrong hour for dates after the next clock change.” (not verified on a phone)
- The month screen may use one clock for all days across a clock change (not verified on a phone). Use the approved Google Play month-times sentence, in both languages, below. Don't write a new one.
- مواقيت الصيف في البلاد الشمالية قد تكون خاطئة (لم نتحقق من ذلك). / Summer times in northern countries can be wrong (not verified).
- A country picked by hand (read in code, not run): use text 3 of `confirmed_texts.md` whole, in both languages. With it, require «وإن لم يكن بلدك في القائمة فلا تعتمد على المواقيت» and “If your country is not on the list, do not rely on the times”.
- Italy, Afghanistan and Kosovo get Jordan's method and «الشافعي» even with location on (read in code, not run). So does Kuwait (`kuwait_words.md`).
- After travel, the saved method, Asr school and time zone stay (read in code, not run).
- «قد يظهر المغرب أبكر من الموعد الرسمي بعدة دقائق في بعض البلدان» and “In some countries, Maghrib may appear several minutes before the official time”.

**2.1.0 wording for Marketing** (29 December). The Islamic Reviewer's website check `17-52-08/check-islamic-islamic.md`, points 1–6, gives the following text from Marketing's drafts and the reviewer. Use this month warning with the separate travel paragraph. The original combined warning is also recorded in `03-36-49/check-islamic-islamic.md`, lines 31–34.

| العربية | English |
|---|---|
| بعد تغيير الساعة قد تخطئ المواقيت ساعة كاملة أو أكثر. وقد يظهر الخطأ مسبقًا في جدول الشهر للأيام التالية لتغيير الساعة. | After a clock change, times may be off by an hour or more. The monthly timetable can already show the wrong hour for dates after the next clock change. |
| الدقائق التي تضيفها يدويًا تدخل في التنبيهات وجدول المواقيت، لكن وقت الصلاة القادمة في الشاشة الرئيسية وأعلى شاشة الصلاة قد لا يشملها. | Minutes you add by hand are used in the reminders and the prayer timetable, but the next prayer time on Home and at the top of the Prayer screen may not include them. |
| افتح «حساب مواقيت الصلاة» في الإعدادات، وتأكد من «طريقة الحساب»، خاصة إذا اخترت بلدك يدويًا، ولا تغيّرها إلا إذا كانت جهتك تعتمد غيرها. | Open "Prayer Calculation Settings" in Settings and check "Calculation Method", especially if you picked your country by hand. Change it only if your authority uses another. |
| ثم اضغط «حفظ»، وأغلق التطبيق تمامًا وافتحه من جديد. | Then tap "Save", close the app completely and open it again. |
| في الكويت، يستخدم الإصدار 2.1.0 طريقة حساب الأردن تلقائيًا، حتى مع تفعيل الموقع. إن كنت تتبع المواقيت الرسمية في الكويت، فيمكنك اختيار «الكويت» من «طريقة الحساب» في «حساب مواقيت الصلاة»، ثم الضغط على «حفظ». قارن أولًا وقتَي المغرب والعشاء في التطبيق بالتقويم الرسمي لمنطقتك، فقد يظهران أبكر عند الانتقال من طريقة الأردن إلى «الكويت». وإن ظهر أحدهما في التطبيق أبكر من موعده الرسمي، فانتظر الموعد الرسمي قبل أن تصلي أو تفطر. ولم نتأكد بعد من مطابقة مواقيت التطبيق للتقويم الرسمي، فاعتمد في الصلاة والصيام تقويم الجهة الدينية الرسمية التي تتبعها. | In Kuwait, version 2.1.0 automatically uses Jordan's calculation method, even with location on. If you follow Kuwait's official times, you can choose "Kuwait" under "Calculation Method" in "Prayer Calculation Settings", then tap "Save". First compare the app’s Maghrib and Isha times with your local official timetable, as switching from Jordan’s method to “Kuwait” may show both prayers earlier. If the app shows either one before its official time, wait for the official time before you pray or break your fast. We have not yet confirmed that the app's times match the official calendar, so for prayer and fasting use the calendar of the official religious authority you follow. |
| إذا اخترت بلدك يدويًا عند الإعداد، تُحسب المواقيت لمدينة واحدة قد لا تكون مدينتك، بطريقة الأردن وخيار «الشافعي» للعصر وبتوقيت هاتفك. وقد تخطئ ساعات إذا كان البلد الذي اخترته بعيدًا عن مكانك. وقد يظهر المغرب قبل الغروب عندك، والفجر بعد دخول وقته. ومع «غير ذلك» تكون المواقيت خاطئة تمامًا. لا تعتمد على هذه المواقيت للصلاة أو الصيام. | If you pick your country by hand at setup, times are calculated for one fixed city, possibly not yours, with Jordan's method, the "Shafi" choice for Asr and your phone's time zone. They can be wrong by hours if the country you picked is far from where you are. Maghrib may appear before sunset where you are, and Fajr after its time has begun. With "Other", the times are completely wrong. Do not rely on these times for prayer or fasting. |
| وفي الإصدار 2.1.0 تبقى بعد السفر طريقة الحساب ومذهب العصر والمنطقة الزمنية المحفوظة من قبل، فقد تخطئ المواقيت ساعة أو أكثر إذا اختلف التوقيت. بعد السفر راجع «المنطقة الزمنية» و«طريقة الحساب» و«المذهب» في «حساب مواقيت الصلاة»، وقارن المواقيت بمواقيت الجهة الدينية الرسمية التي تتبعها. | In version 2.1.0, the calculation method, Asr school and time zone saved earlier stay after you travel, so times can be wrong by an hour or more where the clock is different. After travelling, check "Time Zone", "Calculation Method" and "Mathhab" in "Prayer Calculation Settings", and compare the times with the official religious authority you follow. |

Use `confirmed_texts.md` for the six reviewed texts of 30 December. Source: `2026-12-30T13-28-27/t1-islamic.md`, the complete Markdown box. Include 5b immediately after every copy of 5.

Keep the first-setup exceptions and the five countries above in setup and the times answer. Explain the Sunni Asr limit beside Jafari and Tehran. Before Save, disclose that while online 2.1.0 sends the calculation settings to Google, including the method and Asr choice (every setting, per the reviewer's check of 30 December). Keep the qualified minutes warning because tomorrow's Fajr is an exception. “Other” uses (0,0) according to the reviewer, **not verified** on a phone.

Keep the instruction, comparison and wait warning together in the order in `kuwait_words.md`. Official agreement is **not verified**. Keep the fasting warning and apply the dated evidence rule before printing numbers.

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

**Privacy** `/privacy/` — Verify against releases and store disclosures; the app's own privacy screen shows terms. Until the corrected app is released, say plainly that 2.1.0, with permission, uploads names, numbers and emails from invitations to Firestore, including contacts not selected. Use the same notice in setup, the times answer and privacy. «في الإصدار 2.1.0، عندما تضغط «حفظ» في «حساب مواقيت الصلاة» وأنت متصل بالإنترنت، يرسل التطبيق إلى Google جميع إعدادات حساب المواقيت، ومنها طريقة الحساب والمذهب الذي اخترته للعصر. وقد يدلّان على مذهبك الديني.» and “In version 2.1.0, when you tap “Save” in “Prayer Calculation Settings” while online, the app sends Google all your prayer calculation settings, including the calculation method and your chosen school for Asr. They can reveal your religious school.” The full policy should also name the time zone, added minutes and high-latitude rule. Say that Google's ads may use the phone's location, and that ads and statistics can estimate it even when the place is chosen by hand, in these confirmed words: «قد تستخدم إعلانات Google موقع هاتفك، وقد تقدّر الإعلانات والإحصاءات موقعك حتى لو اخترت المكان بيدك.» and “Google's ads may use your phone's location, and ads and statistics can estimate where you are even if you chose the place by hand.” At the release, rewrite these for the released app (button conditions 6 and 7). Include purposes, recipients, effective date, location/address lookup (Apple or Google), AdMob, Firebase Analytics, performance monitoring, messaging, storage, crash reports (say: “The app includes Google's Firebase Crashlytics, which may send crash reports, and the app has no setting to turn it off.” From `website_facts_2.1.0.md`; on Android sending is not certain. Founder, 29 December: the next update keeps them and the privacy page says so), YouTube, email attachments and hosting logs. Verify retention and deletion instructions against the recorded decision on contacts already uploaded.

For the next version the founder chose personal ads with Apple's permission prompt. The next version is also to use AppsFlyer OneLink for invitations and keep a random install number on the phone. Implementation, removal of performance monitoring and stopping the two settings disclosures are **not verified**. Check before changing the policy. Distinguish app services from website hosting. Never imply that old uploads were erased.

**Contact** `/contact/` — Invite reports by a visible email link to abd.alhaj.hussain@gmail.com, shown here and on the privacy page.

**City prayer times** — They go live only when they match the released app: the same minutes for the same city, date and settings. Beside each timetable show the method, العصر rule and any high-latitude rule. Show a clear “not yet confirmed” note for the countries listed below.

## Download buttons

**Off until the corrected app is live in both stores.** Until then: no buttons, banners or store links, in either language. “Corrected” means المغرب and the other wrong prayer times, **every agreed religious text correction** below **and every line under “Other decided corrections”**. A correction the founder agrees later is added here.

### Religious text corrections the release must hold

The founder's decisions hold the exact choice; the Islamic Reviewer holds the exact words and checks each in the released app.

- **Morning and evening azkar:** evening wording in the evening chapter, «أمسينا وأمسى الملك لله»; every vowel mark in the reviewer's table, and «وَمَلَائِكَتَكَ»; short grading notes; the English source of «سُبْحَانَ اللهِ وَبِحَمْدِهِ» (Muslim 2692); the replacement text for «حَسْبِيَ اللهُ».
- **After prayer:** vowel marks («مِنَ», «النَّارِ», «شَاءَ»); البسملة, آية الكرسي and the last three surahs copied from Tanzil with names and ayah numbers; the grading, timing, repeat and Latin-letters notes; the Friday title; remove «ٱللَّهُمَّ تَقَبَّلْ».
- **Adhan dua and tashahhud:** «وأن محمدًا», «وبمحمدٍ رسولًا», «وابعثه», «عِبَادِ اللهِ».
- **Tasbeeh:** the tahlil, «وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ»; every reward with its source and grading, including «عشرًا»; the eight entries without a hadith for 100 show no target and only count up; all wording checked; for the dua ending «اللَّهُمَّ اغْفِرْ لِي، اللَّهُمَّ ارْحَمْنِي، اللَّهُمَّ ارْزُقْنِي», which promised «خير الدنيا والآخرة», use the dua from Sahih Muslim with its own reward (founder, 29 December); «هذا العدد لتذكيرك فقط، وليس سنّة» beside a number people set themselves.
- **Hisn al-Muslim:** all 136 chapters checked, with grading notes where scholars differ; chapter 27 sources and meanings; the broken «ﷺ» and words of respect (“the Prophet j§”, “Abu Hurayrah «fe”); alternative duas without counters in prayer chapters, with «هذه صيغ واردة، ولا يلزم الجمع بينها»; the closing statement about the book; the English on returning a non-Muslim's greeting matches the Arabic, with a short note naming both views; the book's words stay, with a short note giving the hadith's wording, for «سُبْحَانَكَ اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي», «أَسْأَلُكَ خَيْرَ هَذِهِ الْقَرْيَةِ… وَخَيْرَ مَا فِيهَا» and «فَتَعَوَّذُوا بِاللَّهِ مِنْهُنَّ»; no counter on a whole hadith: where counters of 70, 100, 10 and 100 stood, a counter stays only on «سُبْحَانَ اللَّهِ وَبِحَمْدِهِ» (100) and «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ…» (10), without the hadith around them; a short note naming the views on «الْبَاقِيَاتُ الصَّالِحَاتُ» and on «لَيُغَانُ عَلَى قَلْبِي».
- **Hajj and Umrah:** every ayah copied from Tanzil, with surah and number; both Umrah views named; the English corrections (the Prophet's words; “the Saa'i for Hajj”, with a short note on the second view; four Umrahs, sanctity, Haram boundary, Talbiyah, ذو الحليفة, shaving supplication); the English فدية condition, “If he passes it without entering Ihram”, is corrected to match the Arabic «وإن أحرم بعده فعليه الفدية» (founder, 30 December; exact English from the Islamic Reviewer); Umrah timing limits and both pillar classifications; the miqat sentence after a scholar's answer; short notes sent to the scholar for all seventeen disputed rulings (the original nine plus stoning times, the qarin’s sa‘i, idtiba‘, farewell tawaf, fasting during Tashriq without a sacrificial animal, women’s gloves, face covering and Jamarat order); «معاشر الناس، أتاني جبرائيل آنفاً… وضمن عنهم التبعات» is removed; «خير الدعاء دعاء يوم عرفة» stays, with its gradings (founder, 29 December); the pilgrim chooses the type of Hajj and sees its steps in that type's order.
  - «هذا الدليل على المذاهب السنّية الأربعة، ومن يتبع المذهب الجعفري فليرجع إلى مناسك مرجعه»
  - “This guide follows the four Sunni schools. If you follow the Jafari school, use your own authority's guide”
- **Istikhara:** explanation moved into a labelled note; disliked times; the note on «فما خاب من استخار»; both views on when the dua is said; remove «وهذا هو دعاء الاستخارة»; the two transliteration spellings, «wa yassirhu lī» and «arḍinī»; «الاستخارة»; softer consultation and outcome wording; the whole dua visible; «واقدر لي الخير» instead of «وقدر لي الخير»; step 2 «ثم يُستحب أن يحمد الله ويصلي على نبيه» and “Then it is recommended to praise Allah and send blessings upon the Prophet”; the English page shows al-Bukhari's Arabic (1162).
- **Reminders and sharing:** sharing from Hisn al-Muslim sends exactly the dua on screen, with its count and source; the al-Kahf reminder with the «ما بين الجمعتين» wording, its source and gradings; both views on the Friday hour; the Friday dua reminder «إن في الجمعة لساعةً لا يوافقها مسلمٌ يسأل الله فيها خيرًا إلا أعطاه إياه» «رواه مسلم (852)»; the night reminder «أقربُ ما يكون الرَّبُّ من العبدِ في جوفِ اللَّيلِ الآخِر», with «فإن استطعت أن تكون ممن يذكر الله في تلك الساعة فكن» and «رواه الترمذي (3579) وقال: حسن صحيح غريب»; each in both languages, all three reminders shown in full on a real Android phone; no «لا تنسَ فتح التطبيق لقراءة الأذكار والأدعية بعد صلاتك» message, and no claim of «الختمة», «الأذكار» or «الذكر» reminders, in notification texts or on the two notification-permission screens; the complete sourced «مَنْ دَلَّ عَلَى خَيْرٍ»; no promise of reward for sharing the app.
- **Times, dates and names:** the العصر sentence without “one hour”; Hijri label and calculated-date, sunset and Arafah notes, Malik's view beside «أيام البيض», «عاشوراء» named only with no fasting words; the «منتصف الليل» note «من المغرب إلى الفجر» (not for the two methods under calculation texts) and the Saudi العشاء note; calculation method names; surah names; the Ready page shows «وقت العصر: الشافعي (قول الجمهور)» or «وقت العصر: الحنفي (قول أبي حنيفة)», the high-latitude rule where used, and «قد تختلف المواقيت عن مواقيت الجهة الدينية الرسمية التي تتبعها، فقارنها بها».
- **Terms and Quran copies:** no ownership claim over Quran or hadith; Tanzil named where used; every Mushaf copy checked and any wrong one removed.
- **Calculation and qibla texts:** no «لا أحد», «منتصف الليل» shown as the rule in use, with the note that scholars differ; «تغيير طريقة الحساب قد يغيّر مواقيت الصلاة كلها، ومنها المغرب»; the Sunni and «الجعفري» line in Iraq, Lebanon, Bahrain, Kuwait and Azerbaijan, with the العصر limit; for «الجعفري» and «معهد الجيوفيزياء، جامعة طهران», the night starts at sunset, «من غروب الشمس إلى الفجر»; the Tehran method is marked «(طريقة شيعية)», with the same العصر note as «الجعفري»; «يُحسب اتجاه القبلة من موقعك»; «محسوبة بأقصر طريق إلى الكعبة»; near the Grand Mosque the arrow, shadow note and vibration are hidden and the app shows «استقبل الكعبة نفسها»; the facing-the-qibla message is hidden in all of Makkah, and elsewhere waits for the scholar's answer.
- **Adhan and recordings:** «الصلاة خير من النوم» for الفجر only, and one الفجر recording without it; a warning before each adhan test and each sound preview, because they play the real adhan when no prayer is starting; the real adhan is used all year (founder, 30 December; exact words from the Islamic Reviewer); shortened adhans end after a complete phrase; early reminders use a different sound and vibration and say, for example, «بقي 15 دقيقة على المغرب، لم يدخل الوقت بعد»; the adhan screen adds «وإذا سافرت فافتح التطبيق لتتحدّث المواقيت»; the istikhara recording's words checked; the Ready page adds «افتح التطبيق كل بضعة أيام، وكلما سافرت، ليستمر الأذان في وقته».

### Other decided corrections the release must hold

Tick a line only after it is checked in the released app.

- [ ] Replace the Hindu temple symbol 🛕 beside «البحث عن المساجد القريبة» with 🕌, also in the English “Find Nearby Mosques”.
- [ ] Verify that the nearby-mosque search exists.
- [ ] Remove the accuracy claim «أوقات الصلاة الدقيقة» and the English “Accurate Prayer Times”, wherever they appear.
- [ ] Keep «مقالات ومصادر إسلامية» only after verifying that articles can be opened.
- [ ] Remove the crescent and star from the app icon.
- [ ] Use a Kaaba icon without lettering.
- [ ] Replace the Home picture with the jar marked «تبرع» with a neutral one.
- [ ] Replace the collection-box picture with a neutral one.
- [ ] Show the correct pictures for سورة الحجر and سورة الحج.
- [ ] Show the surah's real number after a search.
- [ ] Apply every approved correction from the check of all 136 Hisn al-Muslim chapters.
- [ ] Apply the decided prayer-time corrections.
- [ ] Apply the decided time-zone corrections: a city chosen by hand uses its own time zone, and each planned day uses that day's clock.
- [ ] Use neutral objects instead of the detailed worshipper drawing, and a simple sharing symbol instead of the detailed human figure; any person still drawn has no face details.
- [ ] Change «هذا البرنامج هوه غير ربحي», «تساعد تبرعاتكم» and the «جزاك الله خيرا» beside the ad button.
- [ ] Disable the rewarded support video (also behind «ادعمنا»), and offer support only in Settings and About us.
- [ ] Replace the Makkah video with a button that opens the official channel's verified live page in YouTube, with a note about ads.
- [ ] Block the forbidden ad types, show no ads if the ad setup fails, and wait 24 hours after blocking before release.
- [ ] Add to «اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ» the note «يُقال قبل السلام أو بعده، على خلاف بين العلماء».
- [ ] Show the Hijri date the selected country announced, and let people choose the authority where a country has more than one. Leave out the authorities of Sanaa, the Kurdistan Region, Libya's second fatwa committee, Djibouti and Comoros until confirmed; Djibouti and Comoros show Umm al-Qura with its label. Add neither of Yemen's two authorities and neither of Libya's yet. Where the app uses Palestine's prayer times, the next line decides the date.
- [ ] Show Palestine's announced Hijri date wherever the app uses Palestine's prayer times, including on phones whose country says Israel (founder, 30 December).
- [ ] Remove the blanket disclaimer from the app's terms: «نحن لسنا مسؤولين عن أي أضرار ناجمة عن استخدام التطبيق أو عدم القدرة على استخدامه.» and “We are not liable for any damages arising from the use or inability to use the app.”
- [ ] Use a plain tone for the Fajr alarm until a scholar answers.
- [ ] Pausing notifications stops the Fajr alarm and the pause message says so.
- [ ] Show «قد تختلف المواقيت عن مواقيت الجهة الدينية الرسمية التي تتبعها، فقارنها بها» on both the Fajr alarm and the adhan check. Show the city on the adhan check.
- [ ] Correct the calendar months, names and prayer times. Show the day before the month name.
- [ ] Send Google no reminder changes, calculation method or Asr view.
- [ ] Show no ads on worship screens.
- [ ] Restore the intended Arabic fonts for azkar, Hisn al-Muslim and tasbeeh.
- [ ] Check vowel marks on zoomed screenshots from the phone and correct any misplaced marks.
- [ ] Recalculate night times from the adjusted times and keep the current night until dawn. Check the date of the last-third reminder.
- [ ] Refresh the marked prayer and countdown together so they always match.
- [ ] Warn when adding minutes and refuse changes that put prayers in the wrong order.
- [ ] Show the azkar completion message only after the list loads and every count is complete.
- [ ] When a place is chosen by hand, show «سنحسب مواقيت الصلاة للمكان الذي تختاره هنا، وقد تختلف عن مواقيت مدينتك، فقارنها بمواقيت الجهة الدينية الرسمية التي تتبعها» and “We will calculate prayer times for the place you choose here. They may differ from your city's times, so compare them with the official religious authority you follow”.
- [ ] Remove the personal-use limit on Quran and hadith texts from the Terms. Use the Designer's saved wording for ownership and content use.
- [ ] Compare all final founder decisions with the released app in both stores. Resolve any missing corrections before enabling the download buttons.

### Other conditions for the buttons

1. Prayer times are judged by each country's official authority. An unsafe time (before it begins or after it has ended) is never excused.
2. A check of every current Quran copy is recorded.
3. The scholar has answered on the miqat sentence «وإن أحرم بعده فعليه الفدية».
4. A clear list of countries not yet confirmed is published: Iraq, Bahrain, Qatar, Yemen, Syria, Lebanon, Libya, Sudan, Mauritania, Somalia, Djibouti, Comoros, Tunisia (including summer), Palestine, Morocco, Kuwait, Algeria, United Arab Emirates, Jordan and Oman, plus one line for non-Arab countries. Remove a country only when the released app matches its official timetable.
5. The founder confirms the corrected release is in both stores.
6. Every word on the site, in both languages, that describes only 2.1.0 is replaced with words checked against the released app: the setup steps, the Kuwait paragraph (`kuwait_words.md`), the known differences and the dated examples.
7. Verify in the released app that contacts are saved only after the user ticks a box explaining why and for how long. Check that the privacy words describe that release and the 2.1.0 uploads, including whether a phone not yet updated still can upload under the live rules.

These don't hold the buttons: the istikhara story of the burned hand, the English “His Throne” for «كُرْسِيُّهُ», and countries without a confirmed timetable (condition 4 lists them instead).

Store destinations **not verified** online. Check before linking (from mobile `app_constant.dart`):

- iPhone https://apps.apple.com/app/id6670502375
- Android https://play.google.com/store/apps/details?id=com.islammob.app

## Waiting for the founder

**Open questions**
- None.

**Blanket disclaimer: answered, not open**
- Founder, 30 December: remove the blanket disclaimer («لسنا مسؤولين عن أي أضرار», “We are not liable for any damages”). The site says it in neither language. The app's terms are checked under “Other decided corrections”.

**Contacts decided on 29 December**
- The founder declined to block uploads from 2.1.0. The new version requires an unticked box explaining the purpose and duration before contacts can be saved. Implementation is **not verified**. Check it under condition 7.
- The decision on contacts already uploaded is complete. The exact retention and deletion terms are **not verified** here. Check the decision record before publishing those details.

**Invite link service: answered, not open**
- Founder, 30 December: AppsFlyer OneLink, free plan, carries the invite code. Waits for evidence: that the released app uses it, and what it sends, before the privacy words for the next version are written.

**Required updates: answered, not open**
- Founder, 29 December: during a required update the downloaded Quran and the azkar stay open unless the fault is in them. Nothing waits for the founder. Waits for evidence: any statement that the released app does this.

**Crash reports: answered, not open**
- Founder, 29 December: keep them and say so on the privacy page. Nothing waits for the founder. Waits for evidence: any statement that Android actually sends reports.

**Pending facts, choices settled**
- The free Cloudflare Pages web address follows connection by the founder. Only absolute links and search metadata wait.
- Each Mushaf's print and riwayah are **not verified** until supplied by the founder. Hold copy names.

## Build order

1. Home without downloads.
2. Privacy and Contact, then How to use.
3. Canonicals, sitemap, robots.txt, share image. Check keyboard, narrow phones and 200% text.
4. City prayer times, live only when they match the released app.
5. Real screenshots of the released redesign in the founder's confirmed style. Islamic Reviewer checks both languages and images.
6. Download buttons, when every condition above is met.

## Hosting and checks

Cloudflare Pages in the founder's own account; only the founder signs in and connects it. Exclude `dev` from search. Only the founder publishes `main`.

`node --test` checks the pages, links, wording, the no-store-links rule and this plan's main rules. Manually check remote images and CSS, and `itms-apps` in anything that isn't a page.

## For Marketing

Arabic first, then English. Every text needs Islamic review before publication. Keep 2.1.0 apart from the redesign.

| Page or text | Write now | Waits, and for what |
|---|---|---|
| Home | Draft now, without downloads: general introduction for daily worship, short warning and How to use link, free with ads, prayer times, adhan reminders, Quran, post-prayer azkar, tasbeeh, istikhara and Hijri calendar. Publish after Islamic review of the text and released screens | Hisn al-Muslim: all 136 chapters checked and corrected in the released app. Hajj and Umrah: kept off Home |
| How to use | Qualified 2.1.0 instructions for setup, Kuwait and العصر, with the full prayer-time warnings | Reminder duration: a test. Mushaf names: the founder's print and riwayah. Later Kuwait words: corrected app in both stores |
| Method warnings | Yes: the 2.1.0 table, the three official-times sentences, the Saudi Ramadan difference | Hold all unsupported figures, including Kuwait, Cairo and Amman, until dated evidence is recorded |
| Privacy | Verified 2.1.0 facts about contacts, method and العصر school, ads and location, crash reports and services | Check retention and deletion against the recorded decision and new behaviour against the released app |
| Contact | Yes, all of it | Nothing |
| City prayer times | Labels, “not yet confirmed” note, country list | Going live: a match with the released app |
| Download buttons and store links | No | Every condition under “Download buttons” |
| Screenshot captions | No | The released redesign |
