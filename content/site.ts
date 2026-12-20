/**
 * All copy and project data for the SATR. site.
 * Edit text here only — layouts read from this file and never hardcode strings.
 */

export const site = {
  name: "SATR.",
  nameAr: "سطر",
  title: "SATR. | A Software Studio for Institutions",
  description:
    "SATR. is an Egyptian software studio building websites, portals and internal tools for universities and companies, shaped around how your team actually works.",
  ogDescription:
    "Websites, portals and internal tools for institutions, built around how your team actually works.",
  locale: "ar_EG",
  themeColor: "#060606",
  ogImage: "/og.png",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  email: "satrsoftware.eg@gmail.com",
  whatsappUrl:
    "https://wa.me/201012232516?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%D8%8C%20%D8%B9%D9%86%D8%AF%D9%8A%20%D9%81%D9%83%D8%B1%D8%A9%20%D9%88%D8%B9%D8%A7%D9%8A%D8%B2%20%D8%A3%D8%AA%D9%83%D9%84%D9%85%20%D8%B9%D9%86%20%D8%B4%D8%BA%D9%84.",
  whatsappLabel: "كلّمنا على واتساب",
} as const;

export const skipLinkLabel = "انتقل للمحتوى";

export const nav = {
  ariaLabel: "التنقل الرئيسي",
  links: [
    { label: "المشكلة", href: "#problem", desktopOnly: true },
    { label: "إزاي بنشتغل", href: "#process", desktopOnly: false },
    { label: "بنبني إيه", href: "#work", desktopOnly: false },
    { label: "شغلنا", href: "#projects", desktopOnly: false },
    { label: "مبدأنا", href: "#principles", desktopOnly: true },
  ],
  cta: { label: "احكيلنا عن شغلك", href: "#contact" },
  brandAriaLabel: "SATR. — سطر، الصفحة الرئيسية",
} as const;

export const hero = {
  eyebrow: "استوديو برمجيات للمؤسسات",
  city: "CAIRO",
  title: "كل فكرة بتبدأ بسطر",
  titleDot: ".",
  lead: "بنبني للجامعات والشركات والمؤسسات مواقع وبوابات وأدوات داخلية ماشية على طريقة شغلك الحقيقية — مش قوالب جاهزة.",
  ctaLabel: "احكيلنا عن شغلك",
  figureMeta: { left: "SATR. / 00", right: "CUSTOM SYSTEMS" },
} as const;

export const problem = {
  tag: "المشكلة اللي بنشوفها كل يوم",
  items: [
    "الطلب الواحد بيلف على أربع مكاتب على ورق، ومحدش عارف وقف عند مين.",
    "نفس السؤال بيتسأل كل يوم في التليفون والواتساب، وبترد عليه نفس الإجابة كل مرة.",
    "ساعات بتضيع في المتابعة والتصوير والتجميع — وقت كان أولى يروح للشغل نفسه.",
  ],
} as const;

export const process = {
  tag: "إزاي بنشتغل",
  title: "خمس خطوات واضحة. من أول قعدة لحد التسليم.",
  flowAriaLabel: "TYPE to MAP to BUILD to REVIEW to HANDOFF",
  flow: ["TYPE", "MAP", "BUILD", "REVIEW", "HANDOFF"],
  steps: [
    {
      code: "TYPE",
      desc: "بنقعد معاك ونسمع منك الشغل ماشي إزاي النهارده، خطوة بخطوة، من غير مصطلحات تقنية.",
    },
    {
      code: "MAP",
      desc: "بنرسم خريطة الطلبات والموافقات والورق اللي بيلف بين المكاتب قبل ما نكتب سطر كود واحد.",
    },
    {
      code: "BUILD",
      desc: "بنبني النظام على مقاس مؤسستك بالظبط — لا زيادة تربك الفريق ولا نقص يعطّلهم.",
    },
    {
      code: "REVIEW",
      desc: "فريقك بيجرب الشغل بنفسه على حالات حقيقية، وبنعدل سوا لحد ما يبقى مريح كل يوم.",
    },
    {
      code: "HANDOFF",
      desc: "بنسلمك النظام شغال، بندرب الموظفين عليه، وبنفضل معاك لو احتجت أي تعديل أو توسع.",
    },
  ],
} as const;

export const work = {
  tag: "بنبني إيه",
  title: "تلات حاجات بنعملهم على مقاسك.",
  cards: [
    {
      num: "01",
      tag: "WEBSITES",
      title: "مواقع مؤسسية",
      desc: "موقع واضح وسريع يقدّم مؤسستك صح، ويجاوب على أسئلة الطلاب أو العملاء قبل ما يرفعوا سماعة التليفون.",
      foot: "عربي وإنجليزي · واضح على الموبايل · سهل التحديث",
    },
    {
      num: "02",
      tag: "PORTALS",
      title: "بوابات خدمات ومتابعة",
      desc: "مكان واحد يقدّم فيه الطالب أو العميل أو المورد طلبه، ويشوف وصل فين خطوة بخطوة من غير مشاوير ولا تليفونات.",
      foot: "تقديم طلبات · متابعة حالة · صلاحيات واضحة",
    },
    {
      num: "03",
      tag: "INTERNAL TOOLS",
      title: "أدوات شغل داخلية",
      desc: "أنظمة مصممة للإدارات والمكاتب عشان الموافقات والملفات والتقارير تمشي بسلاسة، وتنهي الورق الضايع وشيتات الإكسل المتكررة.",
      foot: "دورة موافقات · سجل لكل خطوة · تقارير بضغطة واحدة",
    },
  ],
} as const;

export const projects = {
  tag: "شغلنا",
  title: "شغل بنيناه وبيشتغل دلوقتي.",
  items: [
    {
      meta: "EDUSCHEDULE",
      title: "EduSchedule: جداول كلية التربية النوعية",
      desc: "نظام بيعرض جداول المحاضرات للطلاب وللمسؤولين: أربع أقسام، ستاشر فرقة دراسية، وأكتر من ١٢٠ محاضرة في الأسبوع، من غير تعارض واحد.",
      href: "https://omar-tech1.github.io/EduSchedule/",
      linkLabel: "شوف المشروع",
      image: "/project-eduschedule.jpg",
      imageAlt: "واجهة نظام EduSchedule لجداول المحاضرات",
      imageWidth: 1200,
      imageHeight: 675,
    },
    {
      meta: "MIAAD",
      title: "مِيعاد: حضور أعضاء هيئة التدريس",
      desc: "حضور وانصراف بالتحقق من النطاق الجغرافي، بيتأكد إن التسجيل حصل جوه حرم الجامعة فعلاً قبل ما يتحسب.",
      href: "https://miaad-rouge.vercel.app/",
      linkLabel: "شوف المشروع",
      image: "/project-miaad.jpg",
      imageAlt: "شاشة تسجيل الدخول لنظام مِيعاد",
      imageWidth: 1200,
      imageHeight: 675,
    },
  ],
} as const;

export const craft = {
  ariaLabel: "فلسفة سطر",
  svgAriaLabel: "شخصية سطر المبرمج الجالس على شكل حرف R يرسم سطراً واحداً واضحاً",
  line: "بنفهم شغلك الأول… وبعدين بنكتب أول سطر.",
} as const;

export const principles = {
  tag: "مبدأنا في الشغل",
  title: "بنبدأ بالسؤال، مش بالكود.",
  lines: [
    "مش بنبيعلك سيستم جاهز ونقولك «غيّر طريقة شغلك عشان تمشي عليه».",
    "بنقعد الأول نفهم مين بيمضي على إيه، وإيه اللي بيتكرر كل يوم، وإيه الخطوة اللي ملهاش لازمة.",
    "الكود بالنسبة لنا وسيلة — المهم إنه يريح الناس اللي بتفتح الشاشة دي كل يوم الصبح.",
    "فريق صغير بيتكلم معاك مباشرة، من غير وسطاء ولا كلام معقّد.",
  ],
} as const;

export const contact = {
  tag: "ابدأ الكلام",
  title: "احكيلنا عن شغلك.",
  lead: "ابعتلنا سطر واحد عن المشكلة اللي بتقابلك كل يوم، وهنرد عليك خلال يوم عمل نرتب مكالمة سريعة نفهم فيها التفاصيل.",
  directLabel: "أو ابعتلنا مباشرة على الإيميل",
  copyLabel: "انسخ الإيميل",
  copiedLabel: "اتنسخ ✓",
  location: "القاهرة، مصر — بنشتغل مع مؤسسات وجامعات وشركات.",
  form: {
    fields: [
      {
        id: "field-name",
        name: "name",
        label: "الاسم",
        tag: "01",
        type: "text",
        autoComplete: "name",
        placeholder: "مثلاً: طارق منصور",
        error: "اكتبلنا اسمك عشان نعرف نكلمك.",
      },
      {
        id: "field-org",
        name: "institution",
        label: "المؤسسة",
        tag: "02",
        type: "text",
        autoComplete: "organization",
        placeholder: "جامعة، كلية، أو شركة",
        error: "اكتب اسم المؤسسة أو الجامعة أو الشركة.",
      },
      {
        id: "field-email",
        name: "email",
        label: "البريد الإلكتروني",
        tag: "03",
        type: "email",
        autoComplete: "email",
        placeholder: "name@institution.eg",
        error: "اكتب بريد إلكتروني صحيح عشان نرد عليك.",
        ltr: true,
      },
      {
        id: "field-problem",
        name: "problem",
        label: "سطر واحد عن المشكلة",
        tag: "04",
        type: "text",
        placeholder: "مثلاً: الطلبات بتلف على أربع إدارات على ورق",
        error: "اكتبلنا سطر قصير يوضح المشكلة.",
      },
    ],
    callPrefLabel: "أفضّل نرتب مكالمة سريعة (20 دقيقة)",
    submitLabel: "ابعت الرسالة",
    submitBusyLabel: "بيبعت…",
    note: "الرد خلال يوم عمل — من غير التزام.",
    submitError: "مقدرناش نبعت الرسالة. جرّب تاني أو كلّمنا على واتساب.",
    confirmTitle: "رسالتك وصلت.",
    confirmText: "هنرد عليك خلال يوم عمل ونرتب معاك الخطوة الجاية.",
    summaryLabels: {
      name: "الاسم",
      organisation: "المؤسسة",
      email: "البريد الإلكتروني",
      problem: "المشكلة",
      callYes: "التواصل المفضل: مكالمة سريعة (20 دقيقة)",
      callNo: "التواصل المفضل: رد على الإيميل",
    },
    endpoint: "https://formsubmit.co/ajax/satrsoftware.eg@gmail.com",
  },
} as const;

export const footer = {
  brandAriaLabel: "الرجوع لأعلى الصفحة",
  tagline: "استوديو برمجيات مصري للمؤسسات — كل فكرة بتبدأ بسطر.",
  linksAriaLabel: "روابط الصفحة",
  links: [
    { label: "المشكلة", href: "#problem" },
    { label: "إزاي بنشتغل", href: "#process" },
    { label: "بنبني إيه", href: "#work" },
    { label: "مبدأنا", href: "#principles" },
    { label: "احكيلنا عن شغلك", href: "#contact" },
  ],
  copyright: "© 2026 SATR.",
  location: "القاهرة، مصر",
} as const;
