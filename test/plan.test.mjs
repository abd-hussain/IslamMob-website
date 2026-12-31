// The plan's rules that the website's words are written from:  node --test
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

const plan = fs.readFileSync(path.resolve(import.meta.dirname, "../docs/plan.md"), "utf8");

// From a heading to the next heading of the same or a higher level, so smaller headings stay inside.
const section = (title) => {
  const lines = plan.split("\n");
  const start = lines.findIndex((line) => /^##+ /.test(line) && line.replace(/^#+ /, "").startsWith(title));
  assert.notEqual(start, -1, `no heading: ${title}`);
  const level = lines[start].indexOf(" ");
  const end = lines.findIndex((line, i) => i > start && /^#+ /.test(line) && line.indexOf(" ") <= level);
  return lines.slice(start + 1, end === -1 ? undefined : end).join("\n");
};

const has = (text, phrases) => {
  for (const phrase of phrases) assert.ok(text.includes(phrase), `missing: ${phrase}`);
};

test("Home keeps a short warning and links to the full instructions in each language", () => {
  const home = section("Pages and words").split("**How to use**")[0];
  has(home, [
    "short warning on Home", "full prayer-time warnings in How to use",
    "قد يظهر المغرب أبكر من الموعد الرسمي بعدة دقائق في بعض البلدان. اعتمد للصلاة والصيام على مواقيت الجهة الدينية الرسمية التي تتبعها.» [طريقة الاستخدام](/how/)",
    "In some countries, Maghrib may appear several minutes before the official time. For prayer and fasting, rely on the times of the official religious authority you follow.” [How to use](/en/how/)",
  ]);
});

test("Hisn al-Muslim is named only once it is checked and corrected in the released app", () => {
  const home = section("Pages and words").split("**How to use**")[0];
  has(home, [
    "Name Hisn al-Muslim only after all 136 chapters are checked and corrected in the released app, and mention the Hajj guide elsewhere only after the whole guide is checked and corrected in the released app.",
  ]);
  const row = section("For Marketing").split("\n").find((line) => line.startsWith("| Home |")) ?? "";
  has(row, ["Hisn al-Muslim: all 136 chapters checked and corrected in the released app"]);
});

test("the pilgrimage guide names its scope in both languages", () => {
  const guide = section("Religious text corrections").split("- **Hajj and Umrah:**")[1].split("- **Istikhara:**")[0];
  has(guide, [
    "«هذا الدليل على المذاهب السنّية الأربعة، ومن يتبع المذهب الجعفري فليرجع إلى مناسك مرجعه»",
    "“This guide follows the four Sunni schools. If you follow the Jafari school, use your own authority's guide”",
  ]);
});

test("download buttons wait for both stores and the religious corrections", () => {
  has(section("Download buttons"), [
    "Off until the corrected app is live in both stores",
    "no buttons, banners or store links",
    "المغرب",
    "every agreed religious text correction",
  ]);
});

// Phrases from each correction heading, so none can be emptied or dropped unseen.
const corrections = {
  "Morning and evening azkar": ["evening wording in the evening chapter, «أمسينا وأمسى الملك لله»", "vowel mark", "Muslim 2692", "«حَسْبِيَ اللهُ»"],
  "After prayer": ["«النَّارِ»", "Tanzil", "remove «ٱللَّهُمَّ تَقَبَّلْ»"],
  "Adhan dua and tashahhud": ["«وأن محمدًا»", "«وبمحمدٍ رسولًا»", "«وابعثه»", "«عِبَادِ اللهِ»"],
  "Tasbeeh": [
    "«هذا العدد لتذكيرك فقط، وليس سنّة» beside a number people set themselves",
    "the tahlil, «وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ»", "«عشرًا»", "all wording checked",
    "«اللَّهُمَّ اغْفِرْ لِي، اللَّهُمَّ ارْحَمْنِي، اللَّهُمَّ ارْزُقْنِي»", "use the dua from Sahih Muslim with its own reward",
  ],
  "Hisn al-Muslim": [
    "the book's words stay, with a short note giving the hadith's wording, for «سُبْحَانَكَ اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي», «أَسْأَلُكَ خَيْرَ هَذِهِ الْقَرْيَةِ… وَخَيْرَ مَا فِيهَا» and «فَتَعَوَّذُوا بِاللَّهِ مِنْهُنَّ»",
    "no counter on a whole hadith: where counters of 70, 100, 10 and 100 stood, a counter stays only on «سُبْحَانَ اللَّهِ وَبِحَمْدِهِ» (100) and «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ…» (10), without the hadith around them",
    "a short note naming the views on «الْبَاقِيَاتُ الصَّالِحَاتُ» and on «لَيُغَانُ عَلَى قَلْبِي»",
    "all 136 chapters", "“the Prophet j§”, “Abu Hurayrah «fe”", "grading notes", "without counters",
  ],
  "Hajj and Umrah": [
    "the pilgrim chooses the type of Hajj and sees its steps in that type's order",
    "the English فدية condition, “If he passes it without entering Ihram”, is corrected to match the Arabic «وإن أحرم بعده فعليه الفدية» (founder, 30 December; exact English from the Islamic Reviewer)",
    "Tanzil, with surah and number", "both Umrah views", "miqat sentence after a scholar's answer",
    "seventeen disputed rulings", "stoning times", "the qarin’s sa‘i", "idtiba‘", "farewell tawaf",
    "fasting during Tashriq", "women’s gloves", "face covering", "Jamarat order",
    "«معاشر الناس، أتاني جبرائيل آنفاً… وضمن عنهم التبعات» is removed",
    "«خير الدعاء دعاء يوم عرفة» stays, with its gradings",
  ],
  "Istikhara": [
    "«واقدر لي الخير» instead of «وقدر لي الخير»",
    "step 2 «ثم يُستحب أن يحمد الله ويصلي على نبيه» and “Then it is recommended to praise Allah and send blessings upon the Prophet”",
    "the English page shows al-Bukhari's Arabic (1162)",
    "«wa yassirhu lī» and «arḍinī»", "disliked times","«فما خاب من استخار»", "«وهذا هو دعاء الاستخارة»",
  ],
  "Reminders and sharing": [
    "sharing from Hisn al-Muslim sends exactly the dua on screen, with its count and source",
    "«ما بين الجمعتين» wording, its source and gradings", "both views on the Friday hour",
    "«إن في الجمعة لساعةً لا يوافقها مسلمٌ يسأل الله فيها خيرًا إلا أعطاه إياه» «رواه مسلم (852)»",
    "«أقربُ ما يكون الرَّبُّ من العبدِ في جوفِ اللَّيلِ الآخِر»",
    "«فإن استطعت أن تكون ممن يذكر الله في تلك الساعة فكن»", "«رواه الترمذي (3579) وقال: حسن صحيح غريب»",
    "each in both languages", "all three reminders shown in full on a real Android phone", "«لا تنسَ فتح التطبيق لقراءة الأذكار والأدعية بعد صلاتك»",
    "no claim of «الختمة», «الأذكار» or «الذكر» reminders, in notification texts or on the two notification-permission screens","«مَنْ دَلَّ عَلَى خَيْرٍ»",
  ],
  "Times, dates and names": [
    "the Ready page shows «وقت العصر: الشافعي (قول الجمهور)» or «وقت العصر: الحنفي (قول أبي حنيفة)», the high-latitude rule where used, and «قد تختلف المواقيت عن مواقيت الجهة الدينية الرسمية التي تتبعها، فقارنها بها»",
    "“one hour”", "Hijri label", "Malik's view beside «أيام البيض»", "«عاشوراء» named only with no fasting words", "«من المغرب إلى الفجر» (not for the two methods", "surah names",
  ],
  "Terms and Quran copies": ["no ownership claim", "Mushaf copy checked"],
  "Calculation and qibla texts": [
    "no «لا أحد»", "«منتصف الليل» shown as the rule in use, with the note that scholars differ",
    "«تغيير طريقة الحساب قد يغيّر مواقيت الصلاة كلها، ومنها المغرب»",
    "Iraq, Lebanon, Bahrain, Kuwait and Azerbaijan, with the العصر limit",
    "«يُحسب اتجاه القبلة من موقعك»",
    "for «الجعفري» and «معهد الجيوفيزياء، جامعة طهران», the night starts at sunset, «من غروب الشمس إلى الفجر»",
    "the Tehran method is marked «(طريقة شيعية)», with the same العصر note as «الجعفري»",
    "«محسوبة بأقصر طريق إلى الكعبة»",
    "near the Grand Mosque the arrow, shadow note and vibration are hidden and the app shows «استقبل الكعبة نفسها»; the facing-the-qibla message is hidden in all of Makkah, and elsewhere waits for the scholar's answer",
  ],
  "Adhan and recordings": [
    "the Ready page adds «افتح التطبيق كل بضعة أيام، وكلما سافرت، ليستمر الأذان في وقته»",
    "«الصلاة خير من النوم» for الفجر only, and one الفجر recording without it",
    "end after a complete phrase", "different sound and vibration", "«بقي 15 دقيقة على المغرب، لم يدخل الوقت بعد»",
    "«وإذا سافرت فافتح التطبيق لتتحدّث المواقيت»", "istikhara recording's words checked",
    "a warning before each adhan test and each sound preview, because they play the real adhan when no prayer is starting; the real adhan is used all year (founder, 30 December; exact words from the Islamic Reviewer)",
  ],
};

test("every correction heading is there, with what it holds", () => {
  const lines = section("Religious text corrections").split("\n").filter((line) => line.startsWith("- **"));
  const headings = lines.map((line) => line.match(/^- \*\*(.+?):\*\*/)[1]);
  assert.deepEqual(headings, Object.keys(corrections));
  lines.forEach((line, i) => has(line, corrections[headings[i]]));
});

// One tick line for each, in order, so none can be dropped, emptied or added unseen.
test("every other decided correction has its own tick line", () => {
  const lines = section("Other decided corrections").split("\n").filter((line) => line.startsWith("- "));
  const expected = [
    ["🛕 beside «البحث عن المساجد القريبة» with 🕌", "“Find Nearby Mosques”"],
    ["Verify that the nearby-mosque search exists"],
    ["Remove the accuracy claim «أوقات الصلاة الدقيقة»", "“Accurate Prayer Times”"],
    ["«مقالات ومصادر إسلامية» only after verifying"],
    ["crescent and star from the app icon"],
    ["Kaaba icon without lettering"],
    ["jar marked «تبرع» with a neutral one"],
    ["collection-box picture with a neutral one"],
    ["سورة الحجر", "سورة الحج."],
    ["real number after a search"],
    ["every approved correction", "136 Hisn al-Muslim chapters"],
    ["decided prayer-time corrections"],
    ["its own time zone", "that day's clock"],
    ["neutral objects", "worshipper", "simple sharing symbol", "human figure", "no face details"],
    ["«هذا البرنامج هوه غير ربحي»", "«تساعد تبرعاتكم»", "«جزاك الله خيرا»"],
    ["Disable the rewarded support video", "only in Settings and About us"],
    ["official channel's verified live page in YouTube", "note about ads"],
    ["Block the forbidden ad types", "no ads if the ad setup fails", "wait 24 hours"],
    ["«اللَّهُمَّ أَعِنِّي", "«يُقال قبل السلام أو بعده، على خلاف بين العلماء»"],
    [
      "Hijri date the selected country announced", "choose the authority",
      "Leave out the authorities of Sanaa, the Kurdistan Region, Libya's second fatwa committee, Djibouti and Comoros until confirmed; Djibouti and Comoros show Umm al-Qura with its label.",
      "Add neither of Yemen's two authorities and neither of Libya's yet.",
      "Where the app uses Palestine's prayer times, the next line decides the date.",
    ],
    ["Palestine's announced Hijri date wherever the app uses Palestine's prayer times", "phones whose country says Israel"],
    [
      "Remove the blanket disclaimer from the app's terms",
      "«نحن لسنا مسؤولين عن أي أضرار ناجمة عن استخدام التطبيق أو عدم القدرة على استخدامه.»",
      "“We are not liable for any damages arising from the use or inability to use the app.”",
    ],
    ["plain tone for the Fajr alarm until a scholar answers"],
    ["Pausing notifications stops the Fajr alarm", "pause message says so"],
    [
      "«قد تختلف المواقيت عن مواقيت الجهة الدينية الرسمية التي تتبعها، فقارنها بها»",
      "both the Fajr alarm and the adhan check", "Show the city on the adhan check",
    ],
    ["calendar months, names and prayer times", "day before the month name"],
    ["Send Google no reminder changes, calculation method or Asr view"],
    ["no ads on worship screens"],
    ["intended Arabic fonts for azkar, Hisn al-Muslim and tasbeeh"],
    ["vowel marks on zoomed screenshots from the phone", "correct any misplaced marks"],
    ["night times from the adjusted times", "current night until dawn", "date of the last-third reminder"],
    ["marked prayer and countdown together", "always match"],
    ["Warn when adding minutes", "refuse changes that put prayers in the wrong order"],
    ["azkar completion message only after the list loads and every count is complete"],
    [
      "place is chosen by hand",
      "«سنحسب مواقيت الصلاة للمكان الذي تختاره هنا، وقد تختلف عن مواقيت مدينتك، فقارنها بمواقيت الجهة الدينية الرسمية التي تتبعها»",
      "“We will calculate prayer times for the place you choose here. They may differ from your city's times, so compare them with the official religious authority you follow”",
    ],
    ["Remove the personal-use limit on Quran and hadith texts", "Designer's saved wording for ownership and content use"],
    ["Compare all final founder decisions with the released app in both stores", "Resolve any missing corrections before enabling the download buttons"],
  ];
  assert.equal(lines.length, expected.length);
  lines.forEach((line, i) => {
    assert.match(line, /^- \[[ x]\] /);
    has(line, expected[i]);
  });
  has(section("Download buttons"), ["**and every line under “Other decided corrections”**"]);
});

test("what the founder decided doesn't hold the buttons is named", () => {
  const line = section("Other conditions for the buttons").split("\n").find((l) => l.startsWith("These don't hold")) ?? "";
  has(line, ["burned hand", "“His Throne” for «كُرْسِيُّهُ»", "countries without a confirmed timetable"]);
});

test("each condition for the buttons is there", () => {
  const conditions = section("Other conditions for the buttons").split("\n").filter((line) => /^\d+\. /.test(line));
  const expected = [
    ["official authority", "before it begins or after it has ended", "never excused"],
    ["every current Quran copy is recorded"],
    ["scholar has answered", "«وإن أحرم بعده فعليه الفدية»"],
    ["countries not yet confirmed", "one line for non-Arab countries", "matches its official timetable"],
    ["founder confirms", "both stores"],
    ["in both languages, that describes only 2.1.0 is replaced", "released app", "Kuwait paragraph"],
    ["contacts are saved only after the user ticks a box explaining why and for how long", "privacy words describe that release", "not yet updated still can"],
  ];
  assert.equal(conditions.length, expected.length);
  expected.forEach((phrases, i) => has(conditions[i], phrases));
});

test("every unconfirmed country is named", () => {
  const list = section("Other conditions for the buttons").match(/not yet confirmed is published: (.+?), plus one line/)?.[1];
  assert.ok(list, "no country list");
  has(list, ["Tunisia (including summer)"]);
  assert.deepEqual(list.replace(" (including summer)", "").split(/, | and /), [
    "Iraq", "Bahrain", "Qatar", "Yemen", "Syria", "Lebanon", "Libya", "Sudan", "Mauritania", "Somalia",
    "Djibouti", "Comoros", "Tunisia", "Palestine", "Morocco", "Kuwait", "Algeria", "United Arab Emirates",
    "Jordan", "Oman",
  ]);
});

test("every method comes with the official-times, Maghrib and sunrise sentences", () => {
  has(section("Calculation methods"), [
    "«اعتمد للصلاة والصيام على مواقيت الجهة الدينية الرسمية التي تتبعها.»",
    "“For prayer and fasting, rely on the times of the official religious authority you follow.”",
    "«وإذا كان المغرب في التطبيق أبكر منها، فانتظر الموعد الرسمي قبل أن تصلي أو تفطر.»",
    "“If the app shows Maghrib earlier, wait for the official time before you pray or break your fast.”",
    "«وإذا كان الشروق في التطبيق متأخرًا عنها، فصلِّ الفجر قبل الموعد الرسمي للشروق.»",
    "“If the app shows sunrise later, pray Fajr before the official sunrise time.”",
  ]);
});

test("Italy, Afghanistan and Kosovo get Jordan's method even with location on", () => {
  has(section("Calculation methods"), [
    "Italy, Afghanistan and Kosovo get Jordan's method and «الشافعي» even with location on",
  ]);
});

test("city prayer times go live only when they match the released app", () => {
  has(section("Pages and words"), ["They go live only when they match the released app"]);
  has(section("Build order"), ["live only when they match the released app"]);
});

test("both views on العصر, and never a change of one hour", () => {
  has(plan, ["Abu Yusuf and Muhammad ibn al-Hasan", "twice the length", "Never say the choice changes العصر by one hour"]);
  const fixedGap = /بساعة واحدة|(?:Asr|العصر)[^.\n]{0,60}(?:by (?:one|an|1) hour|exactly (?:one|an|1) hour)/i;
  assert.match("Changing Asr moves it by one hour.", fixedGap);
  assert.doesNotMatch(plan.replace("Never say the choice changes العصر by one hour.", ""), fixedGap);
});

test("each named method has its differences and what is not verified", () => {
  for (const name of ["Umm al-Qura", "Egypt's Survey Authority", "Jordan's Ministry of Awqaf"]) {
    const row = plan.split("\n").find((line) => line.startsWith(`| ${name}`));
    assert.ok(row, name);
    assert.equal(row.split("|").filter((cell) => cell.trim()).length, 4, name);
  }
});

test("the Hijri label and the sacred text rule are there", () => {
  has(section("Rules for all words and pictures"), ["«تقويم أم القرى»", "Sacred text is kept away from buttons, ads and donations"]);
});

test("Palestine's announced Hijri date goes with Palestine's prayer times", () => {
  has(section("Rules for all words and pictures"), [
    "use Palestine's announced date wherever the app uses Palestine's prayer times, including on phones whose country says Israel",
    "The released app must do this; it is **not verified** as done",
  ]);
});

test("the blanket disclaimer is recorded as removed and is on no page", () => {
  has(section("Waiting for the founder"), [
    "Blanket disclaimer: answered, not open",
    "Founder, 30 December: remove the blanket disclaimer",
  ]);
  assert.doesNotMatch(plan, /Should the disclaimer cover every harm/);
  const disclaimer = /لسنا\s+مسؤولين|not\s+(?:liable|responsible)\s+for\s+any/i;
  assert.match("We are not liable for any damages", disclaimer);
  assert.match("نحن لسنا مسؤولين عن أي أضرار", disclaimer);
  for (const file of ["index.html", "en/index.html", "404.html", "words/ar.mjs", "words/en.mjs"]) {
    assert.doesNotMatch(fs.readFileSync(path.resolve(import.meta.dirname, "..", file), "utf8"), disclaimer, file);
  }
});

test("what waits for the founder is marked", () => {
  has(section("Waiting for the founder"), [
    "**Open questions**",
    "Invite link service: answered, not open",
    "AppsFlyer OneLink, free plan",
  ]);
  has(section("Waiting for the founder"), ["Required updates: answered, not open", "stay open unless the fault is in them", "web address","print and riwayah", "contacts already uploaded"]);
});

test("the minute figures of Cairo and Amman wait for a dated record", () => {
  has(section("Calculation methods"), [
    "The Cairo and Amman minute figures need a dated record before production (`main`)",
    "date, city, app version, settings, app time, official time and source",
    "Without it they are not published there",
  ]);
});

// Every bullet under "also say", in order, so none can be dropped, emptied or added unseen.
test("every difference bullet is there", () => {
  const bullets = section("Calculation methods")
    .split("For every method, also say:")[1]
    .split("And for every method")[0]
    .split("\n")
    .filter((line) => line.startsWith("- "));
  const expected = [
    ["«بعد تغيير الساعة قد تخطئ المواقيت ساعة كاملة أو أكثر. وقد يظهر الخطأ مسبقًا في جدول الشهر للأيام التالية لتغيير الساعة.»", "“After a clock change, times may be off by an hour or more. The monthly timetable can already show the wrong hour for dates after the next clock change.” (not verified on a phone)"],
    [
      "one clock for all days across a clock change (not verified on a phone)",
      "approved Google Play month-times sentence, in both languages", "Don't write a new one",
    ],
    ["Summer times in northern countries can be wrong"],
    [
      "A country picked by hand (read in code, not run): use text 3 of `confirmed_texts.md` whole, in both languages. With it, require",
      "«وإن لم يكن بلدك في القائمة فلا تعتمد على المواقيت»",
      "“If your country is not on the list, do not rely on the times”",
    ],
    ["Italy, Afghanistan and Kosovo", "So does Kuwait"],
    ["After travel, the saved method, Asr school and time zone stay"],
    [
      "«قد يظهر المغرب أبكر من الموعد الرسمي بعدة دقائق في بعض البلدان»",
      "“In some countries, Maghrib may appear several minutes before the official time”",
    ],
  ];
  assert.equal(bullets.length, expected.length);
  expected.forEach((phrases, i) => has(bullets[i], phrases));
});

test("each named method keeps its recorded difference", () => {
  const rows = section("Calculation methods").split("\n").filter((line) => line.startsWith("| "));
  const expected = [
    ["Umm al-Qura", "with the minute settings unchanged", "the app shows العشاء 90 minutes after المغرب. The Umm al-Qura calendar shows 120"],
    ["Egypt's Survey Authority", "Cairo: الظهر 2 minutes late", "Comparison date"],
    ["Jordan's Ministry of Awqaf", "المغرب 3 minutes early, الشروق 7 minutes late", "Comparison date"],
  ];
  for (const [name, ...phrases] of expected) has(rows.find((row) => row.startsWith(`| ${name}`)) ?? "", phrases);
});

test("the two views on العصر are the four Sunni schools'", () => {
  has(section("Pages and words"), ["«عند المذاهب السنّية الأربعة»", "“among the four Sunni schools”"]);
});

test("Azerbaijan is among the countries where the app picks a Sunni method", () => {
  has(section("Pages and words"), [
    "(Iraq, Lebanon, Bahrain, Kuwait, Azerbaijan), say that «الجعفري» can be chosen",
    "العصر stays on a Sunni rule",
  ]);
});

test("both Umrah views are named with who holds them", () => {
  has(section("Pages and words"), [
    "Shafi‘is and Hanbalis cite",
    "for an obligation once in a lifetime",
    "Malikis and most Hanafis hold it a confirmed Sunnah",
    "requiring completion once begun",
    "Keep the verse away from buttons",
  ]);
});

test("months with a calculated start carry the note", () => {
  has(section("Rules for all words and pictures"), [
    "رمضان, شوال and ذو الحجة",
    "«بداية الشهر هنا محسوبة، والمعتمد ما تعلنه الجهة الرسمية في بلدك»",
    "«حسب إعلان بلدك»",
  ]);
});

test("no promise about ads", () => {
  has(section("Rules for all words and pictures"), [
    "Make no promise about ads, on worship screens or anywhere",
    "free with ads",
  ]);
});

test("the privacy page says what 2.1.0 collects and is rewritten at the release", () => {
  const privacy = section("Pages and words").split("\n").find((line) => line.startsWith("**Privacy**")) ?? "";
  has(privacy, [
    "uploads names, numbers and emails from invitations to Firestore, including contacts not selected",
    "while online, the app sends Google all your prayer calculation settings",
    "Google's ads may use the phone's location",
    "ads and statistics can estimate it even when the place is chosen by hand",
    "At the release, rewrite these for the released app",
    "Apple or Google",
    "AdMob",
    "Firebase Analytics",
    "performance monitoring",
    "crash reports",
    "YouTube",
    "hosting logs",
    "Verify retention and deletion instructions against the recorded decision on contacts already uploaded",
  ]);
});

test("each method row says what may be published", () => {
  const rows = section("Calculation methods").split("\n").filter((line) => line.startsWith("| "));
  has(rows[0], ["May be published"]);
  const may = (name) => rows.find((row) => row.startsWith(`| ${name}`)).split("|").at(-2);
  has(may("Umm al-Qura"), ["Yes: this difference", "unchanged minute settings"]);
  has(may("Egypt's Survey Authority"), ["**Not** “2 minutes late” until the dated record exists"]);
  has(may("Jordan's Ministry of Awqaf"), ["**Not** “3 minutes early” or “7 minutes late” until the dated record exists"]);
});

test("crash reports: the founder's answer, what waits, and the 2.1.0 fact", () => {
  has(section("Waiting for the founder"), [
    "Crash reports: answered, not open",
    "keep them and say so on the privacy page",
    "Waits for evidence: any statement that Android actually sends reports",
  ]);
  const privacy = section("Pages and words").split("\n").find((line) => line.startsWith("**Privacy**"));
  has(privacy, ["may send crash reports, and the app has no setting to turn it off", "website_facts_2.1.0.md", "Android sending is not certain"]);
});

test("the greeting and Saa'i corrections carry their notes", () => {
  const corrections = section("Religious text corrections").split("\n");
  has(corrections.find((line) => line.startsWith("- **Hisn al-Muslim")), ["non-Muslim's greeting matches the Arabic, with a short note naming both views"]);
  has(corrections.find((line) => line.startsWith("- **Hajj and Umrah")), ["“the Saa'i for Hajj”, with a short note on the second view"]);
});

test("the founder's answer on contact uploads is not shown as open", () => {
  has(section("Waiting for the founder"), ["declined to block uploads from 2.1.0", "condition 7"]);
  assert.doesNotMatch(plan, /block uploads from older phones now is open|nine disputed rulings/i);
});

test("Marketing can find both languages and distinguish open decisions from facts", () => {
  const methods = section("Calculation methods");
  has(methods, [
    "وقد يظهر الخطأ مسبقًا في جدول الشهر للأيام التالية لتغيير الساعة.",
    "The monthly timetable can already show the wrong hour for dates after the next clock change.",
    "قارن أولًا وقتَي المغرب والعشاء", "First compare the app’s Maghrib and Isha times",
    "may not include them", "After travelling, check", "Before Save",
  ]);
  assert.doesNotMatch(methods, /not quoted here yet|matches Kuwait's official calendar/i);
  has(section("Waiting for the founder"), ["block uploads", "retention and deletion", "Pending facts"]);
  has(section("For Marketing"), ["Write now", "Wait", "Islamic review"]);
  assert.doesNotMatch(plan, /(?:publish|enable|show) (?:the )?download buttons (?:now|before|immediately)/i);
});
