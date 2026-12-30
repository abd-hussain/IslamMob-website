Marketing's final `policy` and `contact` blocks, from the report `2026-12-30T17-50-23/t1-marketing.md`.
`pages.test.mjs` compares the words with them. Don't edit them to fit the pages.

```js
policy: {
  path: "/privacy/",
  title: "إسلام موب: سياسة الخصوصية",
  description: "ما الذي يجمعه تطبيق إسلام موب وهذا الموقع، وإلى أين يُرسل.",
  heading: "سياسة الخصوصية",
  updated: "آخر تحديث: 30 ديسمبر 2026",
  intro: "تخص هذه الصفحة تطبيق إسلام موب، الإصدار 2.1.0، على iPhone وAndroid، وهذا الموقع. للأسئلة عن خصوصيتك راسلنا: abd.alhaj.hussain@gmail.com",
  sections: [
    { title: "جهات الاتصال", text: [
      "في الإصدار 2.1.0، إذا فتحت شاشة دعوة الأصدقاء وسمحت بالوصول إلى جهات الاتصال، يرفع التطبيق أسماءها وأرقامها وعناوين بريدها إلى خوادم Firebase التابعة لـ Google، ومنها من لم تختره.",
      "إن كنت لا تريد ذلك فلا تسمح بالوصول. وإن كنت سمحت، فأوقف إذن جهات الاتصال للتطبيق من إعدادات هاتفك لمنع أي رفع جديد. وإيقاف الإذن لا يسحب ما رُفع من قبل.",
      "لا يُسجَّل مع جهة الاتصال المرفوعة من أي هاتف جاءت. فإن كان لديك سؤال أو طلب بشأن اسمك أو رقمك، سواء استخدمت التطبيق أم لا، فراسلنا واذكر الرقم." ] },
    { title: "الموقع الجغرافي", text: [
      "يستخدم التطبيق موقعك لحساب المواقيت، وقد يُرسل إلى Apple أو Google لمعرفة اسم المكان." ] },
    { title: "إعدادات حساب المواقيت", text: [
      "في الإصدار 2.1.0، إذا ضغطت «حفظ» وأنت متصل بالإنترنت، يرسل التطبيق إلى Google جميع إعدادات حساب المواقيت، ومنها طريقة الحساب والمذهب الذي اخترته للعصر، وقد يدل ذلك على مذهبك الديني.",
      "وتشمل الإعدادات المنطقة الزمنية، والدقائق التي أضفتها، وقاعدة خطوط العرض المرتفعة." ] },
    { title: "الإعلانات", text: [
      "يعرض التطبيق إعلانات Google AdMob. وقد تتلقى Google عنوان IP ومعرّف الإعلانات ومعرّفات الجهاز ومعلومات عنه.",
      "قد تستخدم إعلانات Google موقع هاتفك، وقد تقدّر الإعلانات والإحصاءات موقعك حتى لو اخترت المكان بيدك." ] },
    { title: "إحصاءات الاستخدام", text: [
      "يستخدم الإصدار 2.1.0 خدمة Firebase Analytics، ويرسل إليها الشاشات التي تفتحها وبعض ما تفعله، مثل اختيار اللغة أو المصحف وتغيير التذكيرات." ] },
    { title: "الأعطال والأداء", text: [
      "قد ترسل أداة Firebase Crashlytics تقارير عن أعطال التطبيق، ولا يوجد فيه إعداد لإيقافها.",
      "وقد تجمع أداة Firebase Performance Monitoring في الإصدار 2.1.0 بيانات عن سرعة التطبيق." ] },
    { title: "الرسائل وتنزيل المصحف", text: [
      "تصلك الرسائل عبر Firebase Cloud Messaging، وهي تستخدم معرّفًا لنسخة التطبيق في هاتفك.",
      "ويجلب التطبيق قائمة المصاحف وحالة التحديث من خوادم Firebase، وينزّل المصحف منها." ] },
    { title: "الخط", text: [
      "قد ينزّل الإصدار 2.1.0 خطًا من Google Fonts، وهي خدمة من Google." ] },
    { title: "YouTube", text: [
      "بعض المحتوى داخل التطبيق يُعرض من YouTube، وهو خدمة من Google، وقد يجمع بيانات حين تفتحه." ] },
    { title: "البلاغات والاقتراحات", text: [
      "عند إرسال بلاغ يفتح تطبيق البريد في هاتفك، وتصلنا رسالتك وما ترفقه من صور وعنوان بريدك.",
      "ويرسل الإصدار 2.1.0 نسخة من الرسالة إلى عنوان ثانٍ." ] },
    { title: "هذا الموقع", text: [
      "لا ملفات تعريف ارتباط (كوكيز) ولا أدوات تتبّع. وقد تسجّل شركة الاستضافة الزيارات." ] }
  ]
},
contact: {
  path: "/contact/",
  title: "تواصل معنا",
  description: "أبلغ عن مشكلة أو أرسل اقتراحًا.",
  heading: "تواصل معنا",
  write: "راسلنا:",
  text: [
    "إذا بدا لك وقت صلاة خاطئًا، فأرسل مدينتك والتاريخ ووقت التطبيق والوقت الرسمي.",
    "في التطبيق: «الاعدادات»، ثم «الإبلاغ عن مشكلة أو اقتراحها في التطبيق». ويرسل الإصدار 2.1.0 نسخة من الرسالة إلى عنوان ثانٍ.",
    "وللأسئلة أو الطلبات عن بياناتك، ومنها جهات الاتصال المرفوعة، راسلنا على العنوان نفسه."
  ]
}
```

```js
policy: {
  path: "/en/privacy/",
  title: "IslamMob: Privacy policy",
  description: "What the IslamMob app and this website collect, and where it is sent.",
  heading: "Privacy policy",
  updated: "Last updated: 30 December 2026",
  intro: "This page covers the IslamMob app, version 2.1.0, on iPhone and Android, and this website. For privacy questions, write to us: abd.alhaj.hussain@gmail.com",
  sections: [
    { title: "Contacts", text: [
      "In version 2.1.0, if you open the invite friends screen and allow access to your contacts, the app uploads their names, numbers and email addresses to Google's Firebase servers, including people you did not select.",
      "If you don't want this, don't allow access. If you already did, turn off the app's contacts permission in your phone's settings to stop any new upload. Turning it off does not withdraw what was uploaded before.",
      "An uploaded contact is not marked with the phone it came from. If you have a question or request about your name or number, whether or not you use the app, write to us and include the number." ] },
    { title: "Location", text: [
      "The app uses your location to calculate prayer times. It may be sent to Apple or Google to find the place's name." ] },
    { title: "Prayer calculation settings", text: [
      "In version 2.1.0, if you tap Save while online, the app sends Google all your prayer calculation settings, including the method and your Asr school, which can reveal your religious school.",
      "The settings include the time zone, the minutes you added and the high-latitude rule." ] },
    { title: "Ads", text: [
      "The app shows Google AdMob ads. Google may receive your IP address, advertising ID, device identifiers and device information.",
      "Google's ads may use your phone's location, and ads and statistics can estimate where you are even if you picked your place by hand." ] },
    { title: "Usage statistics", text: [
      "Version 2.1.0 uses Firebase Analytics. It sends the screens you open and some actions, such as choosing a language or Mushaf and changing reminders." ] },
    { title: "Crashes and performance", text: [
      "Firebase Crashlytics may send reports when the app crashes. The app has no setting to turn it off.",
      "In version 2.1.0, Firebase Performance Monitoring may collect data about the app's speed." ] },
    { title: "Messages and Mushaf download", text: [
      "Messages reach you through Firebase Cloud Messaging, which uses an identifier for the app on your phone.",
      "The app gets the list of Mushafs and the update status from Firebase servers, and downloads the Mushaf from them." ] },
    { title: "Font", text: [
      "Version 2.1.0 may download a font from Google Fonts, a Google service." ] },
    { title: "YouTube", text: [
      "Some content in the app is shown from YouTube, a Google service, which may collect data when you open it." ] },
    { title: "Reports and suggestions", text: [
      "Sending a report opens your phone's email app. We receive your message, the pictures you attach and your email address.",
      "Version 2.1.0 also copies the message to a second address." ] },
    { title: "This website", text: [
      "No cookies and no trackers. The hosting company may log visits." ] }
  ]
},
contact: {
  path: "/en/contact/",
  title: "Contact IslamMob",
  description: "Report a problem or send a suggestion.",
  heading: "Contact us",
  write: "Write to us:",
  text: [
    "If a prayer time looks wrong, send your city, date, the app's time and the official time.",
    "In the app: \"Settings\", then \"Report or Suggest issue in the app\". Version 2.1.0 also copies the message to a second address.",
    "For questions or requests about your data, including uploaded contacts, write to the same address."
  ]
}
```
