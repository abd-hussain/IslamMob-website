// Home page words. Edit here, then run:  node build.mjs
// Draft words. The Marketing Manager's final words replace these; keep the same keys.
// Used on the home page and in the privacy policy, so written once.
const location = "the app uses it to calculate prayer times, and it may be sent to Apple or Google to find the name of the place.";
const save = "In version 2.1.0, when you tap “Save” in “Prayer Calculation Settings” while online, the app sends Google all your prayer calculation settings, including the calculation method and your chosen school for Asr. They can reveal your religious school.";
const adsLocation = "Google's ads may use your phone's location, and ads and statistics can estimate where you are even if you chose the place by hand.";
const contacts = "in version 2.1.0, if you open the invite friends screen and allow access to contacts, the app uploads their names, numbers and email addresses to Firebase servers, including people you did not select.";
const youtube = "Some content inside the app is shown from YouTube, a Google service, which may collect data when you open it.";
const website = "no cookies and no trackers. The hosting company may log visits to the site.";
const sentence = (words) => words[0].toUpperCase() + words.slice(1);

export default {
  lang: "en", dir: "ltr", path: "/en/",
  other: { lang: "ar", path: "/", name: "العربية" },
  name: "IslamMob",
  title: "IslamMob: prayer times, Quran and azkar on your phone",
  description: "IslamMob for iPhone and Android, in Arabic and English: prayer times and reminders, the Quran, azkar after prayer and tasbeeh. Free, with ads.",
  skip: "Skip to content",
  menuLabel: "Menu",
  menu: { how: "How to use", questions: "Questions", contact: "Contact" },
  timesMenu: "Prayer times: soon",
  headline: "Your daily worship, calmly",
  lead: "Prayer times, Quran, azkar and tasbeeh in one app on your phone.",
  facts: "For iPhone and Android, in Arabic and English. Free, with ads.",
  soon: "App Store and Google Play download links are coming soon.",
  timesSoon: "Also coming to this website: prayer times for your city.",
  screensLabel: "Four drawings of app screens. Swipe, or use the arrow keys.",
  dotsLabel: "Choose a screen",
  drawing: "These are drawings, not screenshots. The numbers are examples.",
  screen: {
    example: "Example, not today's times",
    times: "Prayer times", next: "Next prayer", nextName: "Asr", left: "Time left",
    prayers: ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"],
    quran: "Quran", quranNote: "A drawing of a Mushaf page, without text", bookmark: "Add bookmark", page: "Page",
    azkar: "Azkar after prayer", azkarNote: "A counter for each dhikr",
    tasbeeh: "Tasbeeh", tasbeehNote: "Tap to count", of: "of",
  },
  features: [
    { id: "times", title: "Prayer times and reminders", text: "See the next prayer, the time left and the day's times. Choose which prayers your phone reminds you of, with an extra reminder 15 minutes before if you like." },
    { id: "quran", title: "The Quran", text: "Download the Mushaf once, then read it without internet. Move by surah or juz, and leave a bookmark where you like." },
    { id: "azkar", title: "Azkar after prayer", text: "The azkar said after prayer in one list, each with its own counter." },
    { id: "tasbeeh", title: "Tasbeeh", text: "A counter on your screen, with vibration and sound you can turn on or off." },
  ],
  alsoTitle: "Also in the app",
  also: ["Istikhara prayer: text and audio.", "Prayer times for each day of a Hijri month. Hijri dates follow the Umm al-Qura calendar («تقويم أم القرى») and may differ from the date announced in your country."],
  howTitle: "How to use it",
  steps: [
    { title: "Choose your language and location", text: [
      "In version 2.1.0, when you tap “Save” in “Prayer Calculation Settings” while online, the app sends Google all your prayer calculation settings, including the calculation method and your chosen school for Asr. They can reveal your religious school.",
      "During first setup, if you allow location, version 2.1.0 chooses the calculation method and the Asr view for your country. In Kuwait, version 2.1.0 automatically uses Jordan's calculation method, even with location on. If you follow Kuwait's official times, you can choose \"Kuwait\" under \"Calculation Method\" in \"Prayer Calculation Settings\", then tap \"Save\". First compare the app’s Maghrib and Isha times with your local official timetable, as switching from Jordan’s method to “Kuwait” may show both prayers earlier. If the app shows either one before its official time, wait for the official time before you pray or break your fast. We have not yet confirmed that the app's times match the official calendar, so for prayer and fasting use the calendar of the official religious authority you follow. If you pick your country by hand, it starts with Jordan's method and the \"Shafi\" choice for Asr. This also happens in some countries even with location allowed, such as Italy, Afghanistan and Kosovo.",
      "In Iraq, Lebanon, Bahrain and Kuwait the app chooses a Sunni method, and you can choose “Jafari” from the calculation methods. In Azerbaijan, too, the app chooses a Sunni method, that of the Muslim World League. We have not yet compared it with the official calendar there. But even with “Jafari”, Asr is calculated by one of the two Sunni views under “Mathhab”, so for Asr use the times of the religious authority you follow.",
      "In version 2.1.0, the calculation method, Asr school and time zone saved earlier stay after you travel, so times can be wrong by an hour or more where the clock is different. After travelling, check \"Time Zone\", \"Calculation Method\" and \"Mathhab\" in \"Prayer Calculation Settings\", and compare the times with the official religious authority you follow.",
      "Among the four Sunni schools there are two views on when Asr begins. For the majority (the Maliki, Shafi'i and Hanbali schools, with Abu Yusuf and Muhammad ibn al-Hasan al-Shaybani of the Hanafi school), it starts when an object's shadow equals its length, beyond its noon shadow: the \"Shafi\" choice in the app. In Abu Hanifa's well-known view it starts when the shadow is twice the length, beyond the noon shadow, so later: the \"Hanafi\" choice.",
    ] },
    { title: "Download the Mushaf", text: "You can skip this step and download it later." },
    { title: "Allow notifications", text: "So prayer reminders can reach you. Then pick the ones you want." },
  ],
  questionsTitle: "Common questions",
  questions: [
    { q: "Is the app free?", a: "Yes, with ads." },
    { q: "Does it work without internet?", a: "Prayer times are calculated on your phone, and the Mushaf can be read offline after you download it. Downloading the Mushaf needs internet." },
    { q: "Why might reminders stop?", a: "The app prepares reminders only a few days ahead, about five days with all of them on. Close the app completely and open it again every few days to keep them coming." },
    { q: "What if the times differ from my country's?", a: [
      "For prayer and fasting, follow the times announced by the official religious authority you follow in your country. Version 2.1.0 can differ from them by minutes in some countries. After a clock change, times may be off by an hour or more. The monthly timetable can already show the wrong hour for dates after the next clock change. In version 2.1.0, when you tap “Save” in “Prayer Calculation Settings” while online, the app sends Google all your prayer calculation settings, including the calculation method and your chosen school for Asr. They can reveal your religious school. Open \"Prayer Calculation Settings\" in Settings and check \"Calculation Method\", especially if you picked your country by hand. Change it only if your authority uses another. Among the four Sunni schools there are two views on when Asr begins. Choose the one you follow under \"Mathhab\". Then tap \"Save\", close the app completely and open it again. Minutes you add by hand are used in the reminders and the prayer timetable, but the next prayer time on Home and at the top of the Prayer screen may not include them.",
      "In Iraq, Lebanon, Bahrain and Kuwait the app chooses a Sunni method, and you can choose “Jafari” from the calculation methods. In Azerbaijan, too, the app chooses a Sunni method, that of the Muslim World League. We have not yet compared it with the official calendar there. But even with “Jafari”, Asr is calculated by one of the two Sunni views under “Mathhab”, so for Asr use the times of the religious authority you follow.",
      "Version 2.1.0 has known differences. In Ramadan, the Umm al-Qura calendar sets Isha in Saudi Arabia two hours (120 minutes) after Maghrib. Version 2.1.0 of the app, with the “Umm Al-Qura University, Makkah” method and with the minute settings unchanged, shows it 90 minutes after Maghrib, half an hour before the calendar's time.",
      "Summer times in northern countries can be wrong (not verified).",
      "If you pick your country by hand at setup, times are calculated for one fixed city, possibly not yours, with Jordan's method, the \"Shafi\" choice for Asr and your phone's time zone. They can be wrong by hours if the country you picked is far from where you are. Maghrib may appear before sunset where you are, and Fajr after its time has begun. With \"Other\", the times are completely wrong. Do not rely on these times for prayer or fasting. In some countries, Maghrib may appear several minutes before the official time. For prayer and fasting, rely on the times of the official religious authority you follow. If the app shows Maghrib earlier, wait for the official time before you pray or break your fast. If the app shows sunrise later, pray Fajr before the official sunrise time. If your country is not on the list, do not rely on the times.",
    ] },
    { q: "Is there a version for the browser?", a: "No. IslamMob is a phone app." },
  ],
  privacyTitle: "Privacy in plain words",
  privacy: [
    `Location: ${location}`,
    save,
    adsLocation,
    "The app shows ads from Google AdMob, and uses Google's Firebase services for usage statistics, crash reports, performance measurement, messages and the Mushaf download.",
    `Contacts: ${contacts}`,
    youtube,
    `This website: ${website}`,
  ],
  privacyNote: "Read the privacy policy",
  drawingLabel: "Drawing of the screen",
  notFound: { title: "IslamMob: page not found", heading: "Page not found", text: "The address may have changed or been mistyped.", home: "Go to the home page" },
  contactTitle: "Contact us",
  contactText: "Found a mistake, or have a suggestion? Write to us:",
  // Draft: the Marketing Manager's final words replace these.
  policy: {
    path: "/en/privacy/",
    title: "IslamMob: privacy policy",
    description: "What IslamMob 2.1.0 sends from your phone: contacts, location, prayer settings, ads and statistics. Also what this website collects.",
    heading: "Privacy policy",
    updated: "Last updated: 30 December 2026",
    intro: "This page is about the IslamMob app, version 2.1.0, on iPhone and Android, and about this website.",
    sections: [
      { title: "Contacts", text: [sentence(contacts), "If you do not want this, do not allow the app to access your contacts. If you already allowed it, turn off the app's contacts permission in your phone's settings to stop further uploads."] },
      { title: "Location", text: [`Your location: ${location}`] },
      { title: "Prayer calculation settings", text: [save, "These settings also include the time zone, the minutes you add and the high-latitude rule."] },
      { title: "Ads", text: ["The app shows ads from Google AdMob. Google may receive data about your phone, such as its IP address, advertising ID, device identifiers and device information.", adsLocation] },
      { title: "Usage statistics", text: ["The app uses Google's Firebase Analytics, and sends it the screens you open and some of what you do, such as choosing a language or a Mushaf and changing prayer reminders."] },
      { title: "Crashes and performance", text: ["The app includes Google's Firebase Crashlytics, which may send crash reports, and the app has no setting to turn it off.", "It also includes Google's Firebase Performance Monitoring, which may collect data about the app's speed."] },
      { title: "Messages and the Mushaf download", text: ["The app's messages reach you through Google's Firebase Cloud Messaging, which uses an identifier for the copy of the app on your phone.", "The app reads the list of Mushafs, and whether it needs an update, from Firebase servers, and downloads the Mushaf from them."] },
      { title: "Font", text: ["The app downloads a font from Google Fonts, a Google service."] },
      { title: "YouTube", text: [youtube] },
      { title: "Reports and suggestions", text: ["Sending a report or suggestion from the app opens your phone's email app. What you write and the pictures you attach reach us by email, with your email address.", "Version 2.1.0 also copies the message to a second address."] },
      { title: "This website", text: [sentence(website)] },
    ],
  },
  contact: {
    path: "/en/contact/",
    title: "Contact IslamMob",
    description: "Report a problem or send a suggestion.",
    heading: "Contact us",
    write: "Write to us:",
    text: [
      "If a prayer time looks wrong, send your city, date, the app's time and the official time.",
      'In the app: "Settings", then "Report or Suggest issue in the app". Version 2.1.0 also copies the message to a second address.',
    ],
  },
};
