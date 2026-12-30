# Kuwait words for the three website texts

From the Islamic Reviewer (29 December 2026). **On the pages in this branch** (`words/ar.mjs` and `words/en.mjs`), not published. `test/kuwait.test.mjs` reads the words from here (the four `>` lines, in this order), so change them here and in `words/` together.

## What the founder decided
- Add Kuwait to the Sunni and «الجعفري» sentence, in both languages. A later decision adds Azerbaijan.
- Tell people in Kuwait to choose «الكويت», with the warning text. This final answer replaces the earlier "wait for the official comparison".

The Islamic Reviewer’s 30 December report (08-37-58) replaces the minute figures and all three Google notices. Keep the comparison and online Save notice before the conditional instruction. See `confirmed_texts.md`, texts 2 and 5.

## Where they are
- **Kuwait paragraph:** step 1 of the setup instructions, directly after its first sentence. Kuwait is no longer in that step's list of exceptions.
- **Sunni sentence:** step 1 and the answer to «ماذا لو اختلفت المواقيت عن مواقيت بلدي؟».
- The calendar line says nothing about the country, so it is unchanged.
- Any new sentence saying the app chooses the method by country must be followed by the Kuwait paragraph.
- **"Not yet confirmed" list:** the pages don't have one yet. When it is written, Kuwait is on it, in both languages.

## Kuwait paragraph, Arabic
> في الكويت، يستخدم الإصدار 2.1.0 طريقة حساب الأردن تلقائيًا، حتى مع تفعيل الموقع. قارن أولًا وقتَي المغرب والعشاء في التطبيق بالتقويم الرسمي لمنطقتك، فقد يظهران أبكر عند الانتقال من طريقة الأردن إلى «الكويت». في الإصدار 2.1.0، عندما تضغط «حفظ» في «حساب مواقيت الصلاة» وأنت متصل بالإنترنت، يرسل التطبيق إلى Google جميع إعدادات حساب المواقيت، ومنها طريقة الحساب والمذهب الذي اخترته للعصر. إن كنت تتبع المواقيت الرسمية في الكويت، فاختر «الكويت» من «طريقة الحساب» في «حساب مواقيت الصلاة»، ثم اضغط «حفظ». ولم نتأكد بعد من مطابقة مواقيت التطبيق للتقويم الرسمي، فاعتمد في الصلاة والصيام تقويم الجهة الدينية الرسمية التي تتبعها.

## Kuwait paragraph, English
> In Kuwait, version 2.1.0 automatically uses Jordan's calculation method, even with location on. First compare the app’s Maghrib and Isha times with your local official timetable, as switching from Jordan’s method to “Kuwait” may show both prayers earlier. In version 2.1.0, when you tap “Save” in “Prayer Calculation Settings” while online, the app sends Google all your prayer calculation settings, including the calculation method and your chosen school for Asr. If you follow Kuwait's official times, choose "Kuwait" under "Calculation Method" in "Prayer Calculation Settings", then tap "Save". We have not yet confirmed that the app's times match the official calendar, so for prayer and fasting use the calendar of the official religious authority you follow.

## Sunni sentence, Arabic
> في العراق ولبنان والبحرين والكويت يختار التطبيق طريقة سنّية، ويمكنك اختيار «الجعفري» من طرق الحساب.

## Sunni sentence, English
> In Iraq, Lebanon, Bahrain and Kuwait the app chooses a Sunni method, and you can choose “Jafari” from the calculation methods.

Azerbaijan has its own sentence, straight after this one: see `approved-texts.md`, 1C.

## English spelling
Use “Jafari” to match the app. Keep «الجعفري» in Arabic.

## Only for version 2.1.0
The Kuwait paragraph describes 2.1.0 only.

When the corrected app is in **both** stores:
1. Replace it with the reviewer's later words (part 3 of the reviewer's answer). They are not recorded here: ask `islamic` for them, and don't write our own.
2. Check with the reviewer whether the Sunni sentence still holds for Kuwait, and whether Kuwait goes back on any list.
3. Update this file and the test with the new words.

Until then, don't use the later words.
