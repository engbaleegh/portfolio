// All static portfolio content, in English and Arabic.
export type Lang = "en" | "ar";
type L = { en: string; ar: string };

export const profile = {
  name: { en: "Baleegh Al-Soriehy", ar: "بليغ السريحي" } as L,
  shortName: { en: "Baleegh", ar: "بليغ" } as L,
  location: { en: "Riyadh, Saudi Arabia", ar: "الرياض، المملكة العربية السعودية" } as L,
  email: "baleegh243@gmail.com",
  phone: "+966538293611",
  linkedin: "https://www.linkedin.com/in/engbaleegh",
  github: "https://github.com/engbaleegh",
  cv: "/Baleegh-Al-Soriehy-CV.pdf",
  roles: {
    en: ["Full Stack Developer", "Next.js Engineer", "E-commerce Builder", "TypeScript Enthusiast"],
    ar: ["مطوّر Full Stack", "مهندس Next.js", "بانِي متاجر إلكترونية", "شغوف بـ TypeScript"],
  },
  summary: {
    en: "Full Stack Developer specializing in modern web applications with Next.js (App Router), React and TypeScript. I design solid databases with Prisma (PostgreSQL / MySQL), craft responsive interfaces with Tailwind CSS, and ship fast, SEO-friendly products that bring real value to users and businesses.",
    ar: "مطوّر Full Stack متخصص في بناء تطبيقات الويب الحديثة باستخدام Next.js (App Router) وReact وTypeScript. أصمم قواعد بيانات متينة باستخدام Prisma (PostgreSQL / MySQL)، وأبني واجهات متجاوبة وجذابة بـ Tailwind CSS، وأسلّم منتجات سريعة ومهيأة لمحركات البحث تقدّم قيمة حقيقية للمستخدمين والشركات.",
  } as L,
};

export const ui = {
  nav: {
    about: { en: "About", ar: "نبذة" },
    skills: { en: "Skills", ar: "المهارات" },
    experience: { en: "Experience", ar: "الخبرة" },
    projects: { en: "Projects", ar: "المشاريع" },
    contact: { en: "Contact", ar: "تواصل" },
  },
  hero: {
    hello: { en: "Hello, I'm", ar: "مرحباً، أنا" },
    available: { en: "Available for new opportunities", ar: "متاح لفرص عمل جديدة" },
    ctaProjects: { en: "View my work", ar: "شاهد أعمالي" },
    ctaCv: { en: "Download CV", ar: "تحميل السيرة الذاتية" },
    scroll: { en: "Scroll", ar: "مرّر" },
  },
  about: {
    kicker: { en: "About me", ar: "نبذة عني" },
    title: { en: "I turn ideas into fast, scalable products.", ar: "أحوّل الأفكار إلى منتجات سريعة وقابلة للتوسع." },
  },
  skills: {
    kicker: { en: "Toolbox", ar: "أدواتي" },
    title: { en: "Skills & technologies", ar: "المهارات والتقنيات" },
  },
  experience: {
    kicker: { en: "Journey", ar: "المسيرة" },
    title: { en: "Experience & education", ar: "الخبرة والتعليم" },
  },
  projects: {
    kicker: { en: "Selected work", ar: "أعمال مختارة" },
    title: { en: "Projects I've built", ar: "مشاريع قمت ببنائها" },
    all: { en: "All", ar: "الكل" },
    live: { en: "Live demo", ar: "عرض مباشر" },
    code: { en: "Source", ar: "الكود" },
    empty: { en: "New projects are on the way.", ar: "مشاريع جديدة قادمة قريباً." },
    featured: { en: "Featured", ar: "مميز" },
    details: { en: "Details", ar: "التفاصيل" },
    close: { en: "Close", ar: "إغلاق" },
    stack: { en: "Tech stack", ar: "التقنيات" },
    highlights: { en: "Highlights", ar: "أبرز النقاط" },
  },
  achievements: {
    kicker: { en: "Impact", ar: "الإنجازات" },
    title: { en: "Key achievements", ar: "أبرز الإنجازات" },
  },
  contact: {
    kicker: { en: "Let's talk", ar: "لنتحدث" },
    title: { en: "Have a role or a project in mind?", ar: "لديك وظيفة أو مشروع في بالك؟" },
    text: {
      en: "I'm open to full-time roles and freelance work. Send a message and I'll get back to you quickly.",
      ar: "أنا منفتح على الوظائف بدوام كامل والعمل الحر. أرسل رسالتك وسأرد عليك بسرعة.",
    },
    name: { en: "Your name", ar: "اسمك" },
    email: { en: "Email", ar: "البريد الإلكتروني" },
    subject: { en: "Subject", ar: "الموضوع" },
    message: { en: "Message", ar: "الرسالة" },
    send: { en: "Send message", ar: "إرسال الرسالة" },
    sending: { en: "Sending…", ar: "جارٍ الإرسال…" },
    sent: { en: "Thanks! Your message has been sent.", ar: "شكراً! تم إرسال رسالتك." },
    error: { en: "Something went wrong. Please email me directly.", ar: "حدث خطأ. يرجى مراسلتي عبر البريد مباشرة." },
  },
  footer: {
    rights: { en: "Built with Next.js, Prisma & a lot of coffee.", ar: "بُني بـ Next.js وPrisma والكثير من القهوة." },
  },
} as const;

export const stats = [
  { value: 2, suffix: "+", label: { en: "Production-grade platforms", ar: "منصات متكاملة" } },
  { value: 20, suffix: "+", label: { en: "Technologies mastered", ar: "تقنية أتقنها" } },
  { value: 100, suffix: "%", label: { en: "Responsive & SEO-ready", ar: "متجاوب ومهيأ للبحث" } },
  { value: 2025, suffix: "", label: { en: "Building full-time since", ar: "أبني باحتراف منذ" } },
];

export type SkillGroup = { key: string; icon: string; title: L; items: string[] };

export const skillGroups: SkillGroup[] = [
  { key: "fullstack", icon: "Layers", title: { en: "Full Stack", ar: "Full Stack" },
    items: ["Next.js (App Router)", "React", "TypeScript", "JavaScript (ES6+)", "SSR", "SEO", "REST API Design"] },
  { key: "frontend", icon: "Palette", title: { en: "Front-end", ar: "الواجهات الأمامية" },
    items: ["HTML5", "CSS3", "Tailwind CSS", "Redux Toolkit", "Responsive Design", "Image Optimization", "Component Architecture"] },
  { key: "backend", icon: "Database", title: { en: "Back-end & Database", ar: "الخلفية وقواعد البيانات" },
    items: ["Prisma ORM", "PostgreSQL", "MySQL", "Schema Design", "API Development", "Server Management"] },
  { key: "security", icon: "ShieldCheck", title: { en: "Security & Integration", ar: "الأمان والتكامل" },
    items: ["NextAuth", "Clerk Auth", "Session Management", "Validation & Sanitization", "Stripe Payments", "Resend Emails"] },
  { key: "tools", icon: "GitBranch", title: { en: "Collaboration & Tools", ar: "التعاون والأدوات" },
    items: ["Git Workflows", "Postman", "GitHub / GitLab CI/CD", "Technical Docs", "Project Management", "Deployment"] },
  { key: "cms", icon: "LayoutDashboard", title: { en: "Content Management", ar: "إدارة المحتوى" },
    items: ["Strapi CMS", "Headless CMS", "Content Architecture", "Admin Panel Development"] },
];

export const marquee = [
  "Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "MySQL", "Redux Toolkit",
  "NextAuth", "Clerk", "Stripe", "Resend", "Strapi", "Git", "GitHub Actions", "Postman", "Vercel", "Node.js",
];

export const timeline = [
  {
    period: { en: "2025 — Present", ar: "2025 — الآن" },
    title: { en: "Full Stack Developer", ar: "مطوّر Full Stack" },
    org: { en: "Freelance & personal projects", ar: "عمل حر ومشاريع شخصية" },
    points: {
      en: [
        "Building full-stack e-commerce apps with Next.js (App Router) and TypeScript.",
        "Designing database schemas with Prisma ORM on PostgreSQL / MySQL.",
        "Integrating secure auth (NextAuth, Clerk) and Stripe payments.",
        "Automating transactional emails with Resend.",
        "Shipping SSR + SEO optimizations and admin dashboards for content & orders.",
      ],
      ar: [
        "بناء متاجر إلكترونية متكاملة باستخدام Next.js (App Router) وTypeScript.",
        "تصميم مخططات قواعد البيانات باستخدام Prisma على PostgreSQL / MySQL.",
        "دمج أنظمة مصادقة آمنة (NextAuth وClerk) والدفع عبر Stripe.",
        "أتمتة رسائل البريد للطلبات والإشعارات عبر Resend.",
        "تحسين SEO والأداء بالـ SSR وبناء لوحات تحكم للمحتوى والطلبات.",
      ],
    },
    kind: "work",
  },
  {
    period: { en: "Graduated 2019", ar: "تخرجت 2019" },
    title: { en: "B.Sc. Electrical Engineering — Communications", ar: "بكالوريوس هندسة كهربائية — قسم الاتصالات" },
    org: { en: "Ibb University, Yemen", ar: "جامعة إب، اليمن" },
    points: {
      en: ["Strong engineering foundation in systems thinking, signals and problem solving."],
      ar: ["أساس هندسي قوي في التفكير المنظومي ومعالجة الإشارات وحل المشكلات."],
    },
    kind: "edu",
  },
];

export const achievements = [
  { icon: "ShoppingCart", text: { en: "Built scalable e-commerce and food-ordering platforms with a complete admin control panel.", ar: "بناء منصات تجارة إلكترونية وطلب طعام قابلة للتوسع مع لوحة تحكم كاملة." } },
  { icon: "LayoutDashboard", text: { en: "Designed admin dashboards for efficient product, order and user management.", ar: "تصميم لوحات تحكم لإدارة المنتجات والطلبات والمستخدمين بكفاءة." } },
  { icon: "Gauge", text: { en: "Improved performance and SEO using Next.js server-side rendering.", ar: "تحسين الأداء وSEO باستخدام الـ SSR في Next.js." } },
  { icon: "Lock", text: { en: "Integrated secure authentication systems and payment gateways.", ar: "دمج أنظمة مصادقة آمنة وبوابات دفع." } },
  { icon: "Smartphone", text: { en: "Developed responsive, user-friendly interfaces with modern UI frameworks.", ar: "تطوير واجهات متجاوبة وسهلة الاستخدام بأحدث أطر الواجهات." } },
];

export const languages = [
  { name: { en: "Arabic", ar: "العربية" }, level: { en: "Native", ar: "اللغة الأم" }, pct: 100 },
  { name: { en: "English", ar: "الإنجليزية" }, level: { en: "Upper-Intermediate", ar: "فوق المتوسط" }, pct: 75 },
];
