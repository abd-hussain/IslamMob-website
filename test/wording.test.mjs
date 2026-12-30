// What the method, Asr and Hijri wording must say, the production gate and contrast:  node --test
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { checkRelease } from "../build.mjs";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
// In the English page Arabic words sit inside <span lang="ar">.
const plain = (html) => html.replace(/<\/?span[^>]*>/g, "").replaceAll("&quot;", '"').replaceAll("&#39;", "'");
const firstStep = (file) => read(file).split('<ol class="tiles steps">')[1].split("</li>")[0];
const answerTo = (file, question) => read(file).split(`<summary>${question}`)[1].split("</details>")[0];

// Reviewer documents, 29 December 2026. The later setup text supersedes the table.
// The warnings of 30 December: the table in docs/plan.md, and the "Save" notice.
const rows = read("docs/plan.md").split("**2.1.0 wording for Marketing**")[1].split("**And for every method")[0]
  .split("\n").filter((l) => l.startsWith("| ") && !l.includes("العربية")).map((l) => l.split("|").slice(1, 3).map((c) => c.trim()));
const stop = (s) => (s.endsWith(".") ? s : `${s}.`);
const warnings = (i) => ({ month: rows[0][i], minutes: rows[1][i], compare: rows[4][i], hand: stop(rows[5][i]) });
const save = [
  "في الإصدار 2.1.0، عندما تضغط «حفظ» في «حساب مواقيت الصلاة» وأنت متصل بالإنترنت، يرسل التطبيق إلى Google جميع إعدادات حساب المواقيت، ومنها طريقة الحساب والمذهب الذي اخترته للعصر.",
  "In version 2.1.0, when you tap “Save” in “Prayer Calculation Settings” while online, the app sends Google all your prayer calculation settings, including the calculation method and your chosen school for Asr.",
];

const needed = {
  "index.html": {
    "question": "ماذا لو اختلفت",
    "travel": "وفي الإصدار 2.1.0 تبقى بعد السفر طريقة الحساب ومذهب العصر والمنطقة الزمنية المحفوظة من قبل، فقد تخطئ المواقيت ساعة أو أكثر إذا اختلف التوقيت. بعد السفر راجع «المنطقة الزمنية» و«طريقة الحساب» و«المذهب» في «حساب مواقيت الصلاة»، وقارن المواقيت بمواقيت الجهة الدينية الرسمية التي تتبعها.",
    "schools": "وهم المالكية والشافعية والحنابلة، ومعهم أبو يوسف ومحمد بن الحسن الشيباني من الحنفية",
    "maghrib": "قد يظهر المغرب أبكر من الموعد الرسمي بعدة دقائق في بعض البلدان.",
    "privacy": [/«حفظ».*إلى Google/, /إعلانات Google موقع هاتفك/, /حتى لو اخترت المكان بيدك/],
    "method": "عند الإعداد الأول، إذا سمحت للتطبيق بمعرفة موقعك، يختار الإصدار 2.1.0 طريقة الحساب وقول العصر حسب بلدك. في الكويت، يستخدم الإصدار 2.1.0 طريقة حساب الأردن تلقائيًا، حتى مع تفعيل الموقع. " + warnings(0).compare + " " + save[0] + " إن كنت تتبع المواقيت الرسمية في الكويت، فاختر «الكويت» من «طريقة الحساب» في «حساب مواقيت الصلاة»، ثم اضغط «حفظ». ولم نتأكد بعد من مطابقة مواقيت التطبيق للتقويم الرسمي، فاعتمد في الصلاة والصيام تقويم الجهة الدينية الرسمية التي تتبعها. أما إذا اخترت بلدك بيدك، فيبدأ بطريقة الأردن وخيار «الشافعي» للعصر. ويحدث ذلك أيضًا في بعض البلدان حتى مع السماح بالموقع، مثل إيطاليا وأفغانستان وكوسوفو.",
    "faq": "اتبع في الصلاة والصيام المواقيت التي تعلنها الجهة الدينية الرسمية التي تتبعها في بلدك. قد يختلف الإصدار 2.1.0 عنها بدقائق في بعض البلدان. " + warnings(0).month + " " + save[0] + " " + rows[2][0] + " وللعصر قولان عند المذاهب السنّية الأربعة، فاختر القول الذي تتبعه من «المذهب». " + rows[3][0] + " " + warnings(0).minutes,
    ...warnings(0),
    "save": save[0],
    "isha": "في رمضان، يكون العشاء في السعودية بعد المغرب بساعتين (120 دقيقة) حسب تقويم أم القرى. أما الإصدار 2.1.0 من التطبيق، بطريقة «جامعة أم القرى بمكة المكرمة» ودون تعديل الدقائق، فيعرضه بعد المغرب بـ90 دقيقة، أي قبل موعد التقويم بنصف ساعة.",
    "wait": "اعتمد للصلاة والصيام على مواقيت الجهة الدينية الرسمية التي تتبعها. وإذا كان المغرب في التطبيق أبكر منها، فانتظر الموعد الرسمي قبل أن تصلي أو تفطر.",
    "sunrise": "وإذا كان الشروق في التطبيق متأخرًا عنها، فصلِّ الفجر قبل الموعد الرسمي للشروق.",
    "calendar": "مواقيت الصلاة لأيام الشهر الهجري. التواريخ الهجرية حسب تقويم أم القرى، وقد تختلف عن التاريخ المعلن في بلدك.",
    "old": [
      "المواقيت بطريقة الحساب المختارة في إعداداتك",
      "ومنهم أبو يوسف ومحمد",
      "يبقى العصر محسوبًا بقاعدة سنّية",
      "أعد فتحه مرتين",
      "يرسل التطبيق ما اخترته إلى Google",
      "وقد يصل الخطأ إلى ساعة بعد تغيير التوقيت",
      "وعند الإعداد الأول يختار التطبيق طريقة الحساب وأحد قولي العصر حسب البلد، وقد تختلف المواقيت عن الرسمية",
      "يأتي قبل وقته بنصف ساعة",
      "أما الإصدار 2.1.0 من التطبيق فيعرضه بعد المغرب",
      "عند الإعداد الأول يختار التطبيق طريقة الحساب حسب البلد، لكن مواقيته قد تختلف عن مواقيتها",
      "يختار التطبيق أحدهما حسب البلد",
      "تقويم لأيام الشهر الهجري",
      "وقد يصل الفرق إلى ساعة كاملة بعد تغيير الساعة",
      "وإذا أضفت دقائق، فلن تظهر",
      "وإذا اخترت البلد يدويًا تُحسب المواقيت لمدينة واحدة محددة",
      "مواقيت الصلاة لشهر هجري (تقويم أم القرى)"
    ]
  },
  "en/index.html": {
    "question": "What if the times differ",
    "travel": "In version 2.1.0, the calculation method, Asr school and time zone saved earlier stay after you travel, so times can be wrong by an hour or more where the clock is different. After travelling, check \"Time Zone\", \"Calculation Method\" and \"Mathhab\" in \"Prayer Calculation Settings\", and compare the times with the official religious authority you follow.",
    "schools": "(the Maliki, Shafi'i and Hanbali schools, with Abu Yusuf and Muhammad ibn al-Hasan al-Shaybani of the Hanafi school)",
    "maghrib": "In some countries, Maghrib may appear several minutes before the official time.",
    "privacy": [/tap “Save”.*while online, the app sends Google/, /Google's ads may use your phone's location/, /even if you chose the place by hand/],
    "method": "During first setup, if you allow location, version 2.1.0 chooses the calculation method and the Asr view for your country. In Kuwait, version 2.1.0 automatically uses Jordan's calculation method, even with location on. " + warnings(1).compare + " " + save[1] + " If you follow Kuwait's official times, choose \"Kuwait\" under \"Calculation Method\" in \"Prayer Calculation Settings\", then tap \"Save\". We have not yet confirmed that the app's times match the official calendar, so for prayer and fasting use the calendar of the official religious authority you follow. If you pick your country by hand, it starts with Jordan's method and the \"Shafi\" choice for Asr. This also happens in some countries even with location allowed, such as Italy, Afghanistan and Kosovo.",
    "faq": "For prayer and fasting, follow the times announced by the official religious authority you follow in your country. Version 2.1.0 can differ from them by minutes in some countries. " + warnings(1).month + " " + save[1] + " " + rows[2][1] + " Among the four Sunni schools there are two views on when Asr begins. Choose the one you follow under \"Mathhab\". " + rows[3][1] + " " + warnings(1).minutes,
    ...warnings(1),
    "save": save[1],
    "isha": "In Ramadan, the Umm al-Qura calendar sets Isha in Saudi Arabia two hours (120 minutes) after Maghrib. Version 2.1.0 of the app, with the “Umm Al-Qura University, Makkah” method and with the minute settings unchanged, shows it 90 minutes after Maghrib, half an hour before the calendar's time.",
    "wait": "For prayer and fasting, rely on the times of the official religious authority you follow. If the app shows Maghrib earlier, wait for the official time before you pray or break your fast.",
    "sunrise": "If the app shows sunrise later, pray Fajr before the official sunrise time.",
    "calendar": "Prayer times for each day of a Hijri month. Hijri dates follow the Umm al-Qura calendar («تقويم أم القرى») and may differ from the date announced in your country.",
    "old": [
      "times use the calculation method in your settings",
      "including Abu Yusuf",
      "Asr is still calculated by a Sunni rule",
      "Fully close and reopen the app twice",
      "sends your choices to Google",
      "times may be an hour off after a clock change",
      "Among the four Sunni schools there are two views on Asr.",
      "The four Sunni schools have two views on Asr",
      "At first setup the app picks the calculation method and one of the two views on Asr by country, and times may differ from official ones",
      "Isha in Ramadan with the Umm al-Qura method is half an hour early",
      "Version 2.1.0 of the app shows it 90",
      "At first setup the app chooses a calculation method by country, but its times may differ from your authority's",
      "The app picks one by country",
      "A calendar of the Hijri month",
      "by up to a full hour after the clocks change",
      "If you add minutes, they don't show",
      "If you pick your country by hand, times are calculated for one fixed city",
      "Prayer times for a Hijri month (Umm al-Qura calendar)"
    ]
  }
};

for (const [file, expected] of Object.entries(needed)) {
  test(`${file}: exact setup, FAQ and calendar wording`, () => {
    const page = plain(read(file));
    const step = plain(firstStep(file));
    const answer = plain(answerTo(file, expected.question));
    assert.ok(step.includes(expected.method));
    assert.ok(answer.includes(expected.faq));
    assert.ok(answer.includes(expected.isha));
    assert.ok(answer.includes(expected.wait + " " + expected.sunrise));
    assert.ok(page.includes(`<li>${expected.calendar}</li>`));
    for (const key of ["method", "faq", "isha", "wait", "calendar"]) {
      assert.equal(page.split(expected[key]).length - 1, 1, key);
    }
    for (const section of [step, answer]) {
      for (const words of file === "index.html" ? [/في العراق ولبنان والبحرين والكويت يختار/, /وكذلك في أذربيجان/] : [/In Iraq, Lebanon, Bahrain and Kuwait the app/, /In Azerbaijan, too/]) {
        assert.match(section, words);
      }
    }
    assert.ok(step.includes(expected.travel));
    // Both warnings come before the Kuwait switch, and the "Save" notice before every Save instruction.
    const change = step.indexOf(file === "index.html" ? "فاختر «الكويت»" : 'choose "Kuwait"');
    for (const first of [expected.compare, expected.save]) assert.ok(step.includes(first) && step.indexOf(first) < change, first);
    const tap = file === "index.html" ? /ثم اضغط «حفظ»/ : /[Tt]hen tap "Save"/;
    for (const section of [step, answer]) assert.ok(section.includes(expected.save) && section.indexOf(expected.save) < section.search(tap));
    for (const key of ["month", "minutes", "hand"]) assert.ok(answer.includes(expected[key]), key);
    assert.ok(step.includes(expected.schools));
    assert.ok(answer.includes(expected.maghrib));
    const privacy = page.match(/id="privacy">[\s\S]*?<\/ul>/)[0].replaceAll("&#39;", "'");
    for (const line of expected.privacy) assert.match(privacy, line);
    assert.match(answer, /الشمالية|northern/);
    assert.match(answer, /بعد تغيير الساعة|After a clock change/);
    assert.match(answer, /لمدينة واحدة|one fixed city/);
    assert.doesNotMatch(page, /تختار بينهما|and you choose\./);
  });
}

test("neither page nor the plan repeats superseded wording", () => {
  for (const file of [...Object.keys(needed), "docs/plan.md"]) {
    const text = plain(read(file));
    for (const { old } of Object.values(needed)) {
      for (const phrase of old) assert.ok(!text.includes(phrase), phrase);
    }
  }
});

// The two views on Asr are the Sunni ones only, and the page also offers «الجعفري».
test("the two views on Asr are said to be the Sunni schools'", () => {
  assert.match(firstStep("index.html"), /وللعصر قولان عند المذاهب السنّية الأربعة:/);
  const sentence = "Among the four Sunni schools there are two views on when Asr begins.";
  assert.ok(firstStep("en/index.html").includes(sentence + " For the majority"));
  const answer = answerTo("en/index.html", needed["en/index.html"].question);
  assert.ok(answer.includes(sentence + " Choose the one you follow"));
  assert.equal(read("en/index.html").split(sentence).length - 1, 2);
});

test("the app spelling is used throughout the English copy, including metadata", () => {
  for (const file of ["words/en.mjs", "en/index.html", "404.html", "docs/kuwait_words.md"]) {
    assert.doesNotMatch(read(file), /jaafari/i, file);
  }
});

// No approved Amman comparison yet. Require an exact dated, sourced example
// with version, method, Asr school and minute adjustments before allowing one.
test("no unverified Amman comparison in either language", () => {
  for (const file of ["words/ar.mjs", "words/en.mjs", "index.html", "en/index.html", "404.html"]) {
    // Preserve the damma in عُمان (Oman). Catch عمّان with or without marks.
    const copy = plain(read(file)).replace(/[\u064B-\u064E\u0650-\u065F]/g, "");
    assert.doesNotMatch(copy, /\bAmman\b|عمان(?![ء-ي])/i, file);
  }
});

// «الجعفري» changes the method only, and Asr stays on a Sunni rule. The founder decided to
// say so beside each invitation to choose it. The reviewer's note follows the Azerbaijan sentence.
const asrLimit = {
  "index.html": { invitation: "ويمكنك اختيار «الجعفري» من طرق الحساب.", note: "لكن العصر يُحسب حتى مع «الجعفري» بأحد القولين السنّيين المذكورين في «المذهب»، فاعتمد للعصر مواقيت الجهة الدينية التي تتبعها." },
  "en/index.html": { invitation: "you can choose “Jafari” from the calculation methods.", note: "But even with “Jafari”, Asr is calculated by one of the two Sunni views under “Mathhab”, so for Asr use the times of the religious authority you follow." },
};

for (const [file, { invitation, note }] of Object.entries(asrLimit)) {
  test(`${file}: the Asr limit of «الجعفري» is beside both invitations`, () => {
    for (const section of [firstStep(file), answerTo(file, needed[file].question)]) {
      const words = plain(section);
      assert.ok(words.includes(invitation) && words.indexOf(note) > words.indexOf(invitation));
    }
  });
}

// Six times in a row on a narrow phone, without cutting a prayer name in two.
test("the drawn times take the width of their names", () => {
  assert.match(read("css/site.css"), /\.times li \{ flex: 1 0 auto;/);
});

// The countdown must fit the drawn screen with 200% text on a 320px phone.
test("the large digits are limited by the screen width", () => {
  assert.match(read("css/site.css"), /\.digits \{ font-size: min\(3\.75rem, 18vw\);/);
});

test("production does not build while the wording is unapproved", () => {
  assert.throws(() => checkRelease("main", false), /not approved/);
  assert.doesNotThrow(() => checkRelease("main", true));
  for (const branch of ["dev", undefined]) assert.doesNotThrow(() => checkRelease(branch, false));
});

test("text colours have strong contrast", () => {
  const css = read("css/site.css");
  const light = (name) => {
    let hex = css.match(new RegExp(`--${name}: #([0-9a-f]+)`))[1];
    if (hex.length === 3) hex = [...hex].map((c) => c + c).join("");
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const pairs = [["ink", "page"], ["ink", "white"], ["ink", "tint"], ["ink", "soft"], ["muted", "page"], ["muted", "white"], ["muted", "tint"], ["teal", "page"], ["teal", "white"], ["white", "teal"]];
  for (const [text, back] of pairs) {
    const [low, high] = [light(text), light(back)].sort((a, b) => a - b);
    const ratio = (high + 0.05) / (low + 0.05);
    assert.ok(ratio >= 4.5, `${text} on ${back} is ${ratio.toFixed(2)}`);
  }
});
