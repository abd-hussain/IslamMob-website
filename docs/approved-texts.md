# The Islamic Reviewer's approved website texts

## How to read and check this file
- A line starting with `> ar:` or `> en:` is **valid now** and is on the home page, letter for letter. `test/approved.test.mjs` compares every paragraph, and the lines the plan quotes. Change the words here and in `words/` together.
- `was ar:` and `was en:` lines are the 29 December wording that a later one replaced; no page or plan may bring them back. Lines starting `ar:` or `en:` are not required on today's pages.
- **The reviewer's own file** is `test/reviewer-texts.md`: the box in the report `2026-12-30T08-07-54/t1-islamic.md` (texts T1 to T25, B1 to B4, C1 to C8), cut out by line number, unchanged. It sits in `test/` because its older T2 has figures that are banned everywhere else. Don't edit it, and don't copy from its T2 or T24.
- **Later wording replaces two of its texts:** T2 (Kuwait, here 1B) and T24 (the "Save" notice). See `confirmed_texts.md` and `kuwait_words.md`. The tests compare every other home page text with the reviewer's file.
- App facts describe version 2.1.0, read in code, not run.
- `wordingApproved` stays `false` until the reviewer has checked the finished pages.

## Source codes
Folder names in virtual-office/output/. All are dated 2026-12-29, except S1 (2026-12-28).
S1 = 2026-12-28T22-54-38   S2 = 03-36-49   S3 = 03-46-26   S4 = 04-13-54
S5 = 04-16-31   S6 = 04-18-39   S7 = 04-32-41   S8 = 07-15-15
S9 = 08-14-04   S10 = 08-24-13  S11 = 09-47-22  S12 = 09-56-42  S13 = 17-52-08
T numbers are the texts in the reviewer's 30 December reports (08-07-54 and 08-37-58).
"Founder" means the founder's decision, quoted in English.

---

# A. Home page (`words/ar.mjs` and `words/en.mjs`)

## A1. Step «اختر لغتك وحدّد موقعك» / "Choose your language and location"

### 1A. Method and Asr choice
Source: S8, with Kuwait removed because 1B covers it. Founder: "Use my text naming these cases". 2026-12-29.
Page: paragraph 2, the first sentence before 1B and the rest after it.
> ar: عند الإعداد الأول، إذا سمحت للتطبيق بمعرفة موقعك، يختار الإصدار 2.1.0 طريقة الحساب وقول العصر حسب بلدك.
> en: During first setup, if you allow location, version 2.1.0 chooses the calculation method and the Asr view for your country.

> ar: أما إذا اخترت بلدك بيدك، فيبدأ بطريقة الأردن وخيار «الشافعي» للعصر. ويحدث ذلك أيضًا في بعض البلدان حتى مع السماح بالموقع، مثل إيطاليا وأفغانستان وكوسوفو.
> en: If you pick your country by hand, it starts with Jordan's method and the "Shafi" choice for Asr. This also happens in some countries even with location allowed, such as Italy, Afghanistan and Kosovo.

### 1B. Kuwait paragraph and warning
Source: S5 (2026-12-29), updated in the 30 December 13-28-27 handoff, text 2. Founder: "Add the instruction with my warning text".
Page: paragraph 2, after the method-by-country sentence. Texts 5 and 5b of `confirmed_texts.md` are paragraph 1, before setup. Also in `kuwait_words.md`.
The replaced middle gave minute figures. It is not repeated here, because a test keeps those figures out of the project.
Not verified: that the app's times match Kuwait's official calendar.
> ar: في الكويت، يستخدم الإصدار 2.1.0 طريقة حساب الأردن تلقائيًا، حتى مع تفعيل الموقع. إن كنت تتبع المواقيت الرسمية في الكويت، فيمكنك اختيار «الكويت» من «طريقة الحساب» في «حساب مواقيت الصلاة»، ثم الضغط على «حفظ». قارن أولًا وقتَي المغرب والعشاء في التطبيق بالتقويم الرسمي لمنطقتك، فقد يظهران أبكر عند الانتقال من طريقة الأردن إلى «الكويت». وإن ظهر أحدهما في التطبيق أبكر من موعده الرسمي، فانتظر الموعد الرسمي قبل أن تصلي أو تفطر. ولم نتأكد بعد من مطابقة مواقيت التطبيق للتقويم الرسمي، فاعتمد في الصلاة والصيام تقويم الجهة الدينية الرسمية التي تتبعها.
> en: In Kuwait, version 2.1.0 automatically uses Jordan's calculation method, even with location on. If you follow Kuwait's official times, you can choose "Kuwait" under "Calculation Method" in "Prayer Calculation Settings", then tap "Save". First compare the app’s Maghrib and Isha times with your local official timetable, as switching from Jordan’s method to “Kuwait” may show both prayers earlier. If the app shows either one before its official time, wait for the official time before you pray or break your fast. We have not yet confirmed that the app's times match the official calendar, so for prayer and fasting use the calendar of the official religious authority you follow.

### 1C. Sunni method, Azerbaijan and the Asr note
These three go in this order, in one paragraph. They are in step 1 (paragraph 3) and again in the answer (A2, paragraph 2).

Sunni sentence. Founder: "Add Kuwait to the sentence in both languages". Checked in S11. 2026-12-29.
> ar: في العراق ولبنان والبحرين والكويت يختار التطبيق طريقة سنّية، ويمكنك اختيار «الجعفري» من طرق الحساب.
> en: In Iraq, Lebanon, Bahrain and Kuwait the app chooses a Sunni method, and you can choose “Jafari” from the calculation methods.

Azerbaijan sentence. Source: S6. Founder: "Add my Azerbaijan sentence". 2026-12-29.
Not verified: the official calendar there.
> ar: وكذلك في أذربيجان يختار التطبيق طريقة رابطة العالم الإسلامي، وهي طريقة سنّية، ولم نقارنها بعد بالتقويم الرسمي هناك.
> en: In Azerbaijan, too, the app chooses a Sunni method, that of the Muslim World League. We have not yet compared it with the official calendar there.

Asr note. Source: S12. Founder: "Explain the limitation beside the setting". 2026-12-29.
> ar: لكن العصر يُحسب حتى مع «الجعفري» بأحد القولين السنّيين المذكورين في «المذهب»، فاعتمد للعصر مواقيت الجهة الدينية التي تتبعها.
> en: But even with “Jafari”, Asr is calculated by one of the two Sunni views under “Mathhab”, so for Asr use the times of the religious authority you follow.

Do not merge Azerbaijan into the first sentence: that drops "not yet compared".

### 1D. Travel
Source: S9. Founder: "Use my travel text". 2026-12-29. Page: step 1, paragraph 4.
> ar: وفي الإصدار 2.1.0 تبقى بعد السفر طريقة الحساب ومذهب العصر والمنطقة الزمنية المحفوظة من قبل، فقد تخطئ المواقيت ساعة أو أكثر إذا اختلف التوقيت. بعد السفر راجع «المنطقة الزمنية» و«طريقة الحساب» و«المذهب» في «حساب مواقيت الصلاة»، وقارن المواقيت بمواقيت الجهة الدينية الرسمية التي تتبعها.
> en: In version 2.1.0, the calculation method, Asr school and time zone saved earlier stay after you travel, so times can be wrong by an hour or more where the clock is different. After travelling, check "Time Zone", "Calculation Method" and "Mathhab" in "Prayer Calculation Settings", and compare the times with the official religious authority you follow.

### 1E. The two views on Asr
Sources: S3, S7, S12. Founder: "Write only «عند المذاهب السنّية الأربعة»" and "Write the full name and name the schools". 2026-12-29. Page: step 1, paragraph 5.
> ar: وللعصر قولان عند المذاهب السنّية الأربعة: يدخل وقته عند الجمهور، وهم المالكية والشافعية والحنابلة، ومعهم أبو يوسف ومحمد بن الحسن الشيباني من الحنفية، إذا صار ظل الشيء مثله بعد ظل الزوال، وهو خيار «الشافعي» في التطبيق. وعلى القول المشهور عن أبي حنيفة يدخل إذا صار الظل مثليه بعد ظل الزوال، فيتأخر، وهو خيار «الحنفي».
> en: Among the four Sunni schools there are two views on when Asr begins. For the majority (the Maliki, Shafi'i and Hanbali schools, with Abu Yusuf and Muhammad ibn al-Hasan al-Shaybani of the Hanafi school), it starts when an object's shadow equals its length, beyond its noon shadow: the "Shafi" choice in the app. In Abu Hanifa's well-known view it starts when the shadow is twice the length, beyond the noon shadow, so later: the "Hanafi" choice.

A closing sentence in S6, left out by the reviewer's file (part E) because it contradicts 1A:
was ar: يختار التطبيق أحدهما حسب البلد عند الإعداد الأول، ويمكنك تغييره لاحقًا من إعدادات الحساب.
was en: The app picks one by country at first setup, and you can change it later in the calculation settings.

## A2. Common questions: «ماذا لو اختلفت المواقيت عن مواقيت بلدي؟» / "What if the times differ from my country's?"

### 2A. First paragraph
Sources: S4 and S7 (2026-12-29, founder: "Use my replacement texts"), then T9 to T14 and T24 (30 December).
was ar: اتبع في الصلاة والصيام المواقيت التي تعلنها الجهة الدينية الرسمية التي تتبعها في بلدك. قد يختلف الإصدار 2.1.0 عنها بدقائق في بعض البلدان، وقد يصل الفرق إلى ساعة كاملة بعد تغيير الساعة في بلدك. افتح «حساب مواقيت الصلاة» في الإعدادات، وتأكد من «طريقة الحساب»، خاصة إذا اخترت بلدك يدويًا، ولا تغيّرها إلا إذا كانت جهتك تعتمد غيرها.
was en: For prayer and fasting, follow the times announced by the official religious authority you follow in your country. Version 2.1.0 can differ from them by minutes in some countries, and by up to a full hour after the clocks change in your country. Open "Prayer Calculation Settings" in Settings and check "Calculation Method", especially if you picked your country by hand. Change it only if your authority uses another.
was ar: ثم اضغط «حفظ»، وأغلق التطبيق تمامًا وافتحه من جديد. وإذا أضفت دقائق، فلن تظهر في الشاشة الرئيسية ولا في أعلى شاشة الصلاة.
was en: Then tap "Save", close the app completely and open it again. If you add minutes, they don't show on Home or at the top of the Prayer screen.

> ar: اتبع في الصلاة والصيام المواقيت التي تعلنها الجهة الدينية الرسمية التي تتبعها في بلدك. قد يختلف الإصدار 2.1.0 عنها بدقائق في بعض البلدان. بعد تغيير الساعة قد تخطئ المواقيت ساعة كاملة أو أكثر. وقد يظهر الخطأ مسبقًا في جدول الشهر للأيام التالية لتغيير الساعة. في الإصدار 2.1.0، عندما تضغط «حفظ» في «حساب مواقيت الصلاة» وأنت متصل بالإنترنت، يرسل التطبيق إلى Google جميع إعدادات حساب المواقيت، ومنها طريقة الحساب والمذهب الذي اخترته للعصر. وقد يدلّان على مذهبك الديني. افتح «حساب مواقيت الصلاة» في الإعدادات، وتأكد من «طريقة الحساب»، خاصة إذا اخترت بلدك يدويًا، ولا تغيّرها إلا إذا كانت جهتك تعتمد غيرها. وللعصر قولان عند المذاهب السنّية الأربعة، فاختر القول الذي تتبعه من «المذهب». ثم اضغط «حفظ»، وأغلق التطبيق تمامًا وافتحه من جديد. الدقائق التي تضيفها يدويًا تدخل في التنبيهات وجدول المواقيت، لكن وقت الصلاة القادمة في الشاشة الرئيسية وأعلى شاشة الصلاة قد لا يشملها.
> en: For prayer and fasting, follow the times announced by the official religious authority you follow in your country. Version 2.1.0 can differ from them by minutes in some countries. After a clock change, times may be off by an hour or more. The monthly timetable can already show the wrong hour for dates after the next clock change. In version 2.1.0, when you tap “Save” in “Prayer Calculation Settings” while online, the app sends Google all your prayer calculation settings, including the calculation method and your chosen school for Asr. They can reveal your religious school. Open "Prayer Calculation Settings" in Settings and check "Calculation Method", especially if you picked your country by hand. Change it only if your authority uses another. Among the four Sunni schools there are two views on when Asr begins. Choose the one you follow under "Mathhab". Then tap "Save", close the app completely and open it again. Minutes you add by hand are used in the reminders and the prayer timetable, but the next prayer time on Home and at the top of the Prayer screen may not include them.

### 2B. Known differences and Saudi Arabia in Ramadan
Page: paragraph 3 of the answer: the first pair, then the Saudi pair.
Lead: S3. 2026-12-29.
> ar: في الإصدار 2.1.0 فروق معروفة.
> en: Version 2.1.0 has known differences.

Saudi lines: S12, minutes wording from S13. Founder: "Use my text naming the Umm al-Qura calendar and Saudi Arabia" and "Name the method and unchanged minute settings". 2026-12-29.
Not verified: a notice for Ramadan 2027.
> ar: في رمضان، يكون العشاء في السعودية بعد المغرب بساعتين (120 دقيقة) حسب تقويم أم القرى. أما الإصدار 2.1.0 من التطبيق، بطريقة «جامعة أم القرى بمكة المكرمة» ودون تعديل الدقائق، فيعرضه بعد المغرب بـ90 دقيقة، أي قبل موعد التقويم بنصف ساعة.
> en: In Ramadan, the Umm al-Qura calendar sets Isha in Saudi Arabia two hours (120 minutes) after Maghrib. Version 2.1.0 of the app, with the “Umm Al-Qura University, Makkah” method and with the minute settings unchanged, shows it 90 minutes after Maghrib, half an hour before the calendar's time.

### 2C. Northern summers
Source: S3 (2026-12-29), shortened by T17 (30 December), which removes the repeated clock warning. Page: paragraph 4. The text itself says it is not verified.
was ar: مواقيت الصيف في البلاد الشمالية قد تكون خاطئة، وقد يصل الخطأ إلى ساعة بعد تغيير التوقيت (لم نتحقق من ذلك).
was en: Summer times in northern countries can be wrong, and times may be an hour off after a clock change (not verified).
> ar: مواقيت الصيف في البلاد الشمالية قد تكون خاطئة (لم نتحقق من ذلك).
> en: Summer times in northern countries can be wrong (not verified).

### 2D. Country picked by hand, and which times to follow
Page: paragraph 5: hand-picked country, early Maghrib (with a full stop), official times, sunrise, country not on the list.

Hand-picked country: S3 (2026-12-29), replaced by T18 (T3 in `confirmed_texts.md`, 30 December).
was ar: وإذا اخترت البلد يدويًا تُحسب المواقيت لمدينة واحدة محددة قد تكون بعيدة عنك، وبطريقة الأردن وخيار «الشافعي» للعصر ولو كان البلد غيره.
was en: If you pick your country by hand, times are calculated for one fixed city, which may be far from you, with Jordan's method and the "Shafi" choice for Asr even for another country.
> ar: إذا اخترت بلدك يدويًا عند الإعداد، تُحسب المواقيت لمدينة واحدة قد لا تكون مدينتك، بطريقة الأردن وخيار «الشافعي» للعصر وبتوقيت هاتفك. وقد تخطئ ساعات إذا كان البلد الذي اخترته بعيدًا عن مكانك. وقد يظهر المغرب قبل الغروب عندك، والفجر بعد دخول وقته. ومع «غير ذلك» تكون المواقيت خاطئة تمامًا. لا تعتمد على هذه المواقيت للصلاة أو الصيام.
> en: If you pick your country by hand at setup, times are calculated for one fixed city, possibly not yours, with Jordan's method, the "Shafi" choice for Asr and your phone's time zone. They can be wrong by hours if the country you picked is far from where you are. Maghrib may appear before sunset where you are, and Fajr after its time has begun. With "Other", the times are completely wrong. Do not rely on these times for prayer or fasting.

Early Maghrib (T19, directly before the official times): S8. Founder chose these words. 2026-12-29.
> ar: قد يظهر المغرب أبكر من الموعد الرسمي بعدة دقائق في بعض البلدان
> en: In some countries, Maghrib may appear several minutes before the official time

Official times: S8. Founder: "Add my sentence about using the official times". 2026-12-29.
> ar: اعتمد للصلاة والصيام على مواقيت الجهة الدينية الرسمية التي تتبعها. وإذا كان المغرب في التطبيق أبكر منها، فانتظر الموعد الرسمي قبل أن تصلي أو تفطر.
> en: For prayer and fasting, rely on the times of the official religious authority you follow. If the app shows Maghrib earlier, wait for the official time before you pray or break your fast.

Country not on the list: S3. 2026-12-29.
> ar: وإن لم يكن بلدك في القائمة فلا تعتمد على المواقيت.
> en: If your country is not on the list, do not rely on the times.

Sunrise: S10. Founder chose these words. 2026-12-29.
> ar: وإذا كان الشروق في التطبيق متأخرًا عنها، فصلِّ الفجر قبل الموعد الرسمي للشروق.
> en: If the app shows sunrise later, pray Fajr before the official sunrise time.

The answer also carries the three texts of 1C.

Approved in S3, left out by the reviewer's file (part E) because T2, T3 and T9 cover them:
was ar: بعض المواقيت تختلف دقائق.
was en: Some times are a few minutes off.
was ar: ويُستخدم الخياران نفسهما في الكويت وإيطاليا وأفغانستان وكوسوفو ولو سمحت بمعرفة موقعك.
was en: The same two settings are used in Kuwait, Italy, Afghanistan and Kosovo, even if you allow location.

## A3. "Also in the app" / «وفي التطبيق أيضًا»

### Hijri month line
Source: S1. Founder: "Use my replacement line". 2026-12-28. Named again by the reviewer on 30 December as the line to use, "with the date warning".
**To confirm (`islamic`):** the pages had the line below, without the date warning. It may come from a 29 December founder decision that also says "Use my replacement line"; this is not verified.
was ar: مواقيت الصلاة لكل يوم من الشهر الهجري: المواقيت بطريقة الحساب المختارة في إعداداتك، والتواريخ بتقويم أم القرى
was en: Prayer times for each day of a Hijri month: times use the calculation method in your settings, dates use the Umm al-Qura calendar
> ar: مواقيت الصلاة لأيام الشهر الهجري. التواريخ الهجرية حسب تقويم أم القرى، وقد تختلف عن التاريخ المعلن في بلدك.
> en: Prayer times for each day of a Hijri month. Hijri dates follow the Umm al-Qura calendar («تقويم أم القرى») and may differ from the date announced in your country.

---

# B. Website plan and pages not on the home page

### B1. Month-times sentence (How to use)
Source: S13. 2026-12-29. The founder approved the point ("Add my month-times sentence", S2). Valid on 30 December (T10); also in 2A and `plan.md`.
ar: بعد تغيير الساعة قد تخطئ المواقيت ساعة كاملة أو أكثر. وقد يظهر الخطأ مسبقًا في جدول الشهر للأيام التالية لتغيير الساعة.
en: After a clock change, times may be off by an hour or more. The monthly timetable can already show the wrong hour for dates after the next clock change.

### B2. Added minutes (How to use)
Source: S13. 2026-12-29. Valid on 30 December (T14); also in 2A and `plan.md`.
ar: الدقائق التي تضيفها يدويًا تدخل في التنبيهات وجدول المواقيت، لكن وقت الصلاة القادمة في الشاشة الرئيسية وأعلى شاشة الصلاة قد لا يشملها.
en: Minutes you add by hand are used in the reminders and the prayer timetable, but the next prayer time on Home and at the top of the Prayer screen may not include them.

### B3. Calculated start of رمضان، شوال، ذو الحجة
Source: founder's decision, 29 December 2026 (Arabic). The English is the reviewer's (its B1).
ar: بداية الشهر هنا محسوبة، والمعتمد ما تعلنه الجهة الرسمية في بلدك
en: The start of the month here is calculated. The date to rely on is the one your country's official authority announces.

### B4. Hijri date labels
Source: founder's decisions, 28 and 29 December 2026.
ar: تقويم أم القرى   (only for Umm al-Qura dates)
en: Umm al-Qura calendar
ar: حسب إعلان بلدك   (only for a date a country announced)
en: NOT FOUND (no approved English)

### B5. Saudi Arabia in Ramadan, city prayer times
Source: founder, "Keep 120 minutes and add the note", 28 December 2026; English from report 2026-12-28T20-30-20.
Only for the corrected app (120 minutes). Never beside 2.1.0 times (90 minutes).
ar: ينتهي وقت المغرب بمغيب الشفق، قبل هذا الموعد
en: Maghrib ends when the twilight disappears, before this time.

### B6. Umrah, only where a page speaks of it
Source: report 2026-12-29T03-39-51. Founder: "Name who holds each view and explain how each reads the ayah".
Not fully verified: only one source was opened for how the Hanafis divide (https://shamela.ws/book/433/468).
Keep the ayah away from buttons.
**To confirm (`islamic`):** `plan.md`, "Umrah", says "Malikis and most Hanafis" (29 December, report 16-08-16, point 3); the words below, the reviewer's B4, say "Malikis, and in the sound Hanafi view". The plan changes once the reviewer confirms.
ar: اختلف العلماء في حكم العمرة. فهي واجبة مرة في العمر على المستطيع في الأظهر عند الشافعية والصحيح عند الحنابلة، ويستدلون بقوله تعالى: ﴿وَأَتِمُّوا الْحَجَّ وَالْعُمْرَةَ لِلَّهِ﴾ (البقرة: 196)، لأن الأمر فيها عندهم يفيد الوجوب. وهي سنة مؤكدة عند المالكية وفي الصحيح عند الحنفية، وقال بعض الحنفية بوجوبها. ويرى القائلون بأنها سنة أن الآية تأمر بإتمامها بعد الشروع فيها، لا بابتدائها.
en: Scholars differ on Umrah. In the stronger Shafi'i view and the sound Hanbali view, it is obligatory once in a lifetime for those able. They cite 'And complete the Hajj and Umrah for Allah' (al-Baqarah 2:196), because they read its command as an obligation. For the Malikis, and in the sound Hanafi view, it is a confirmed Sunnah, though some Hanafis say it is obligatory. Those who call it a Sunnah read the verse as a command to complete Umrah once begun, not to begin it.

### B7. Countries not yet confirmed
Source: founder's decisions, 28 and 29 December 2026; list as in the website plan.
Iraq, Bahrain, Qatar, Yemen, Syria, Lebanon, Libya, Sudan, Mauritania, Somalia, Djibouti, Comoros, Tunisia (including summer), Palestine, Morocco, Kuwait, Algeria, United Arab Emirates, Jordan, Oman, plus one line for non-Arab countries.
NOT FOUND: an approved Arabic or English page sentence, or the non-Arab line.

---

# Left out on purpose
- The other 30 December texts (compare first, phone's clock, the two Google notices): see `confirmed_texts.md`.
- The privacy page's contacts words: Marketing's, with no approval found.
- The per-country "known differences" list (2026-12-28T22-50-13): the home answer and the website plan now cover this, and later decisions changed several of its lines.
- Kuwait words for after the corrected app is released (S5, part 3): not valid yet.
- App texts that the website plan only quotes: not website page text.
- Replaced wordings that are not on the home page, including the Amman minutes and «قبل وقته».

---

# Compared with the reviewer's file, 30 December 2026
`test/approved.test.mjs` makes this comparison.

| Reviewer's text | Pages |
| --- | --- |
| T1, T3 to T18, T20 to T23, T25 | Same words, in the reviewer's places |
| T19 | Was after T15; now directly before T20. A full stop is added, as the reviewer asks |
| T2 (Kuwait) | Differs: the pages have the later Kuwait paragraph. Not checked again here |
| T24 ("Save" notice) | Differs: the pages have the later notice |
| B1 (month start) | English added here and in the plan. On no page |
| B2, B3 | Same. B2's "MISSING" English is our "NOT FOUND" |
| B4 (Umrah) | On no page. The plan's line still differs: to confirm |
| C1 to C8 | App texts. On no page |

**Still missing (the reviewer's part D):**
- English for «حسب إعلان بلدك».
- The page sentence for countries not yet confirmed, with the line for non-Arab countries.
- The note and labels beside each city's prayer times.
- The dated examples for Cairo and Amman.
