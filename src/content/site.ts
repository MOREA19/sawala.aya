import type { IconName } from "@/components/icons";
import type { WorkCategory } from "@/content/works";

export type Locale = "en" | "id";

export const locales = ["en", "id"] as const;
export const defaultLocale: Locale = "en";

/** Remembers an explicit language choice so `/` can honour it. */
export const localeCookie = "NEXT_LOCALE";

export const localeMeta: Record<
  Locale,
  {
    readonly label: string;
    readonly shortLabel: string;
    readonly htmlLang: string;
    readonly ogLocale: string;
  }
> = {
  en: {
    label: "English",
    shortLabel: "EN",
    htmlLang: "en",
    ogLocale: "en_US",
  },
  id: {
    label: "Bahasa Indonesia",
    shortLabel: "ID",
    htmlLang: "id",
    ogLocale: "id_ID",
  },
};

export type NavItem = {
  readonly id: string;
  readonly label: string;
  readonly href: string;
};

export type SocialLink = {
  readonly label: string;
  readonly href: string;
  readonly icon: IconName;
  readonly external: boolean;
  /** Placeholder links are excluded from structured data until replaced. */
  readonly placeholder?: boolean;
};

export type Service = {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly icon: IconName;
};

export type ProcessStep = {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly icon: IconName;
};

export type AudienceItem = {
  readonly title: string;
  readonly description: string;
  readonly icon: IconName;
};

export type ValueItem = {
  readonly title: string;
  readonly description: string;
  readonly icon: IconName;
};

export type AboutMeta = {
  readonly label: string;
  readonly value: string;
};

export type UiContent = {
  readonly skipToContent: string;
  readonly openMenu: string;
  readonly closeMenu: string;
  readonly siteMenu: string;
  readonly primaryNav: string;
  readonly mobileNav: string;
  readonly footerNav: string;
  readonly changeLanguage: string;
  readonly opensInNewTab: string;
  readonly logoHome: string;
};

export type SeoContent = {
  readonly title: string;
  readonly description: string;
  readonly keywords: readonly string[];
  readonly locale: string;
  readonly ogKicker: string;
  readonly ogNote: string;
};

export type HeroContent = {
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly body: string;
  readonly secondary: string;
  readonly note: string;
  readonly exploreLabel: string;
  readonly disciplines: readonly string[];
  readonly primaryCta: string;
  readonly secondaryCta: string;
};

export type AboutContent = {
  readonly eyebrow: string;
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly philosophy: string;
  readonly philosophyLabel: string;
  readonly meta: readonly AboutMeta[];
};

export type ServicesContent = {
  readonly eyebrow: string;
  readonly heading: string;
  readonly intro: string;
  readonly cardLabel: string;
  readonly items: readonly Service[];
};

export type ProcessContent = {
  readonly eyebrow: string;
  readonly heading: string;
  readonly note: string;
  readonly steps: readonly ProcessStep[];
};

export type WorksContent = {
  readonly eyebrow: string;
  readonly heading: string;
  readonly intro: string;
  readonly emptyLabel: string;
  readonly statusEmpty: string;
  readonly selectedSuffix: string;
  readonly filterLabel: string;
  readonly emptyTitle: string;
  readonly emptyBody: string;
  readonly viewProjectLabel: string;
  readonly allProjects: string;
  readonly allCategoriesLabel: string;
  readonly showingLabel: string;
  readonly forLabel: string;
  readonly categories: Record<WorkCategory, string>;
};

export type AudienceContent = {
  readonly eyebrow: string;
  readonly heading: string;
  readonly note: string;
  readonly intro: string;
  readonly items: readonly AudienceItem[];
};

export type WhyUsContent = {
  readonly eyebrow: string;
  readonly heading: string;
  readonly note: string;
  readonly items: readonly ValueItem[];
};

export type ContactContent = {
  readonly eyebrow: string;
  readonly heading: string;
  readonly body: string;
  readonly copyLabel: string;
  readonly copiedLabel: string;
  readonly errorLabel: string;
  readonly preferEmailLabel: string;
  readonly starterLabel: string;
  readonly starterNote: string;
  readonly templateLabel: string;
  readonly templateAction: string;
  readonly copySuccessStatus: string;
  readonly copyErrorStatus: string;
  readonly mailLabel: string;
  readonly messageTemplate: string;
  readonly signOff: {
    readonly studio: string;
    readonly tagline: string;
  };
};

export type FooterContent = {
  readonly navigationLabel: string;
  readonly connectLabel: string;
  readonly description: string;
  readonly startProjectLabel: string;
  readonly backToTopLabel: string;
  readonly copyrightTemplate: string;
  readonly defaultYear: number;
};

export type SiteContent = {
  readonly name: string;
  readonly wordmark: string;
  readonly role: string;
  readonly tagline: string;
  readonly description: string;
  readonly url: string;
  readonly email: string;
  readonly nav: readonly NavItem[];
  readonly socials: readonly SocialLink[];
  readonly seo: SeoContent;
  readonly ui: UiContent;
  readonly cta: {
    readonly startProject: string;
  };
  readonly hero: HeroContent;
  readonly about: AboutContent;
  readonly services: ServicesContent;
  readonly process: ProcessContent;
  readonly works: WorksContent;
  readonly audience: AudienceContent;
  readonly whyUs: WhyUsContent;
  readonly contact: ContactContent;
  readonly footer: FooterContent;
};

const navEn: readonly NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "services", label: "Services", href: "#services" },
  { id: "works", label: "Works", href: "#works" },
  { id: "contact", label: "Contact", href: "#contact" },
];

const navId: readonly NavItem[] = [
  { id: "home", label: "Beranda", href: "#home" },
  { id: "about", label: "Tentang", href: "#about" },
  { id: "services", label: "Layanan", href: "#services" },
  { id: "works", label: "Karya", href: "#works" },
  { id: "contact", label: "Kontak", href: "#contact" },
];

export const siteEn: SiteContent = {
  name: "SAWALA.AYA",
  wordmark: "sawala aya",
  role: "Product Design & Creative Studio",
  tagline: "A space where ideas meet possibilities.",
  description:
    "SAWALA.AYA is an independent product design and creative studio transforming ideas into meaningful designs through creative exploration, thoughtful processes, and collaborative innovation.",
  // TODO: Replace with the production domain before deploying.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sawalaaya.com",
  // TODO: Replace with the studio's real contact email.
  email: "hello@sawalaaya.com",
  nav: navEn,
  socials: [
    {
      label: "Instagram",
      // TODO: Replace with the studio's real Instagram profile.
      href: "https://www.instagram.com/",
      icon: "instagram",
      external: true,
      placeholder: true,
    },
    {
      label: "Facebook",
      // TODO: Replace with the studio's real Facebook profile.
      href: "https://www.facebook.com/",
      icon: "facebook",
      external: true,
      placeholder: true,
    },
    {
      label: "Email",
      href: "mailto:hello@sawalaaya.com",
      icon: "mail",
      external: false,
      placeholder: true,
    },
  ],
  seo: {
    title: "SAWALA.AYA — Product Design & Creative Studio",
    description:
      "An independent product design and creative studio transforming ideas into meaningful designs through creative exploration, thoughtful processes, and collaborative innovation.",
    keywords: [
      "SAWALA.AYA",
      "product design studio",
      "creative studio",
      "product development",
      "material exploration",
      "industrial design",
      "design consultancy",
    ],
    locale: "en_US",
    ogKicker: "Ideas into form",
    ogNote: "Creative exploration · Collaboration",
  },
  ui: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    siteMenu: "Site menu",
    primaryNav: "Primary",
    mobileNav: "Mobile",
    footerNav: "Footer",
    changeLanguage: "Change language",
    opensInNewTab: "opens in a new tab",
    logoHome: "SAWALA.AYA — back to top",
  },
  cta: {
    startProject: "Start a Project",
  },
  hero: {
    eyebrow: "Product Design & Creative Studio",
    title: "SAWALA.AYA",
    subtitle: "A space where ideas meet possibilities.",
    body: "We transform ideas into meaningful designs through creative exploration, thoughtful processes, and collaborative innovation.",
    secondary:
      "SAWALA.AYA is an independent product design and creative studio focused on developing ideas, exploring materials, and creating solutions that connect creativity with functionality.",
    note: "Independent studio",
    exploreLabel: "What we explore",
    disciplines: ["Product Design", "Product Development", "Material Exploration"],
    primaryCta: "Explore Our Work",
    secondaryCta: "Start a Project",
  },
  about: {
    eyebrow: "The Studio",
    heading: "About SAWALA.AYA",
    paragraphs: [
      "SAWALA.AYA is an independent Product Design & Creative Studio built around the exchange of ideas and creative exploration.",
      "We believe every great design begins with curiosity, conversation, and the willingness to explore possibilities.",
      "Through an integrated approach to product design, material exploration, and creative development, we help transform concepts into thoughtful and functional solutions.",
      "Our process combines creativity, research, and experimentation to create designs that respond to real needs and opportunities.",
    ],
    philosophy:
      "Ideas grow through conversations. Possibilities emerge through exploration.",
    philosophyLabel: "Studio philosophy",
    meta: [
      { label: "Approach", value: "Curiosity-led" },
      { label: "Process", value: "Research and experimentation" },
      { label: "Focus", value: "Ideas into form" },
    ],
  },
  services: {
    eyebrow: "What We Do",
    heading: "Services",
    intro:
      "Four disciplines, one explorative approach. Each engagement is shaped around the idea at hand.",
    cardLabel: "Studio capability",
    items: [
      {
        number: "01",
        title: "Product Design",
        description:
          "Product concepts, form exploration, functional design, and design development.",
        icon: "productDesign",
      },
      {
        number: "02",
        title: "Product Development",
        description:
          "From initial concepts to prototyping, material exploration, and design refinement.",
        icon: "productDevelopment",
      },
      {
        number: "03",
        title: "Creative Design",
        description:
          "Creative direction, visual concepts, and design solutions for different creative needs.",
        icon: "creativeDesign",
      },
      {
        number: "04",
        title: "Material Exploration",
        description:
          "Exploring material characteristics, experimental processes, and alternative material possibilities.",
        icon: "materialExploration",
      },
    ],
  },
  process: {
    eyebrow: "Our Creative Process",
    heading: "From ideas to possibilities.",
    note: "Four stages",
    steps: [
      {
        number: "01",
        title: "Discover",
        description:
          "Understanding the problem, identifying opportunities, and exploring project requirements.",
        icon: "discover",
      },
      {
        number: "02",
        title: "Explore",
        description:
          "Researching references, generating ideas, and experimenting with different possibilities.",
        icon: "explore",
      },
      {
        number: "03",
        title: "Develop",
        description:
          "Translating concepts into design solutions through sketches, modeling, and prototyping.",
        icon: "develop",
      },
      {
        number: "04",
        title: "Refine",
        description:
          "Evaluating, testing, and improving the design to achieve better results.",
        icon: "refine",
      },
    ],
  },
  works: {
    eyebrow: "Our Portfolio",
    heading: "Ideas brought into form.",
    intro:
      "Explore our selected projects, experiments, and creative explorations. Each work represents a different approach to solving problems and discovering new possibilities through design.",
    emptyLabel: "Selected works coming soon",
    statusEmpty: "Portfolio in progress",
    selectedSuffix: "selected",
    filterLabel: "Filter portfolio by category",
    emptyTitle: "No projects in this category yet.",
    emptyBody: "Explore another category or check back as new work is published.",
    viewProjectLabel: "View project",
    allProjects: "All",
    allCategoriesLabel: "all categories",
    showingLabel: "Showing",
    forLabel: "for",
    categories: {
      "Product Design": "Product Design",
      "Product Development": "Product Development",
      "Material Exploration": "Material Exploration",
      "Creative & Visual Design": "Creative & Visual Design",
    },
  },
  audience: {
    eyebrow: "Who We Work With",
    heading: "Built for creative collaboration.",
    note: "Open to collaboration",
    intro:
      "SAWALA.AYA welcomes collaborations with individuals, businesses, and organizations looking to develop meaningful ideas into practical solutions.",
    items: [
      {
        title: "Startups",
        description: "Developing early-stage product concepts and ideas.",
        icon: "startup",
      },
      {
        title: "Local Brands",
        description: "Improving products and exploring new opportunities.",
        icon: "localBrand",
      },
      {
        title: "SMEs & Businesses",
        description: "Finding creative solutions for product development.",
        icon: "business",
      },
      {
        title: "Creative Individuals",
        description: "Collaborating on experimental and innovative projects.",
        icon: "creativeIndividual",
      },
    ],
  },
  whyUs: {
    eyebrow: "Why SAWALA.AYA",
    heading: "More than just design. A process of discovery.",
    note: "Design decisions grounded in curiosity, collaboration, and material understanding.",
    items: [
      {
        title: "Collaborative Thinking",
        description: "We value different perspectives and shared ideas.",
        icon: "collaboration",
      },
      {
        title: "Explorative Approach",
        description: "We believe experimentation leads to new possibilities.",
        icon: "exploration",
      },
      {
        title: "Functional Creativity",
        description: "We balance visual appeal with practical considerations.",
        icon: "function",
      },
      {
        title: "Material Awareness",
        description: "We explore materials as an essential part of the design process.",
        icon: "material",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    heading: "Have an idea? Let's make it happen.",
    body: "Every possibility starts with a conversation. Tell us what you're thinking, and let's explore what we can create together.",
    copyLabel: "Copy Contact Message",
    copiedLabel: "Copied",
    errorLabel: "Copy failed",
    preferEmailLabel: "Prefer email?",
    starterLabel: "Project starter",
    starterNote: "Copy this template and fill it in.",
    templateLabel: "Template",
    templateAction: "Fill in and send",
    copySuccessStatus: "Contact message copied to clipboard.",
    copyErrorStatus: "Copy failed. Please select the message and copy it manually.",
    mailLabel: "hello@sawalaaya.com",
    // TODO: Adjust this message template to match the studio's preferred intake questions.
    messageTemplate: `Hi SAWALA.AYA,

I have an idea I would like to explore with your studio.

About the idea:

What I am hoping to create:

Timeline:

A little about me:

Looking forward to hearing from you.`,
    signOff: {
      studio: "SAWALA.AYA — Product Design & Creative Studio",
      tagline: "A space where ideas meet possibilities.",
    },
  },
  footer: {
    navigationLabel: "Navigation",
    connectLabel: "Let's Connect",
    description:
      "Developing ideas, exploring materials, and creating solutions that connect creativity with functionality.",
    startProjectLabel: "Start a project",
    backToTopLabel: "Back to top",
    copyrightTemplate: "© {year} SAWALA.AYA. All Rights Reserved.",
    defaultYear: 2026,
  },
};

export const siteId: SiteContent = {
  name: "SAWALA.AYA",
  wordmark: "sawala aya",
  role: "Studio Desain Produk & Kreatif",
  tagline: "Ruang tempat ide bertemu kemungkinan.",
  description:
    "SAWALA.AYA adalah studio desain produk dan kreatif independen yang mengubah ide menjadi desain bermakna melalui eksplorasi kreatif, proses yang penuh pertimbangan, dan inovasi kolaboratif.",
  // TODO: Replace with the production domain before deploying.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sawalaaya.com",
  // TODO: Replace with the studio's real contact email.
  email: "hello@sawalaaya.com",
  nav: navId,
  socials: [
    {
      label: "Instagram",
      // TODO: Replace with the studio's real Instagram profile.
      href: "https://www.instagram.com/",
      icon: "instagram",
      external: true,
      placeholder: true,
    },
    {
      label: "Facebook",
      // TODO: Replace with the studio's real Facebook profile.
      href: "https://www.facebook.com/",
      icon: "facebook",
      external: true,
      placeholder: true,
    },
    {
      label: "Email",
      href: "mailto:hello@sawalaaya.com",
      icon: "mail",
      external: false,
      placeholder: true,
    },
  ],
  seo: {
    title: "SAWALA.AYA — Studio Desain Produk & Kreatif",
    description:
      "Studio desain produk dan kreatif independen yang mengubah ide menjadi desain bermakna melalui eksplorasi kreatif, proses yang penuh pertimbangan, dan inovasi kolaboratif.",
    keywords: [
      "SAWALA.AYA",
      "studio desain produk",
      "studio kreatif",
      "pengembangan produk",
      "eksplorasi material",
      "desain industri",
      "konsultan desain",
    ],
    locale: "id_ID",
    ogKicker: "Dari ide menjadi bentuk",
    ogNote: "Eksplorasi kreatif · Kolaborasi",
  },
  ui: {
    skipToContent: "Lompat ke konten",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    siteMenu: "Menu situs",
    primaryNav: "Navigasi utama",
    mobileNav: "Navigasi seluler",
    footerNav: "Navigasi footer",
    changeLanguage: "Ubah bahasa",
    opensInNewTab: "terbuka di tab baru",
    logoHome: "SAWALA.AYA — kembali ke atas",
  },
  cta: {
    startProject: "Mulai Proyek",
  },
  hero: {
    eyebrow: "Studio Desain Produk & Kreatif",
    title: "SAWALA.AYA",
    subtitle: "Ruang tempat ide bertemu kemungkinan.",
    body: "Kami mengubah ide menjadi desain bermakna melalui eksplorasi kreatif, proses yang penuh pertimbangan, dan inovasi kolaboratif.",
    secondary:
      "SAWALA.AYA adalah studio desain produk dan kreatif independen yang berfokus pada pengembangan ide, eksplorasi material, dan penciptaan solusi yang menghubungkan kreativitas dengan fungsionalitas.",
    note: "Studio independen",
    exploreLabel: "Yang kami eksplorasi",
    disciplines: ["Desain Produk", "Pengembangan Produk", "Eksplorasi Material"],
    primaryCta: "Jelajahi Karya Kami",
    secondaryCta: "Mulai Proyek",
  },
  about: {
    eyebrow: "Studio",
    heading: "Tentang SAWALA.AYA",
    paragraphs: [
      "SAWALA.AYA adalah studio Desain Produk & Kreatif independen yang dibangun di atas pertukaran ide dan eksplorasi kreatif.",
      "Kami percaya setiap desain yang baik dimulai dari rasa ingin tahu, percakapan, dan kemauan untuk menjelajahi berbagai kemungkinan.",
      "Melalui pendekatan terpadu pada desain produk, eksplorasi material, dan pengembangan kreatif, kami membantu mewujudkan konsep menjadi solusi yang bermakna dan fungsional.",
      "Proses kami menggabungkan kreativitas, riset, dan eksperimen untuk menciptakan desain yang menjawab kebutuhan dan peluang nyata.",
    ],
    philosophy: "Ide tumbuh melalui percakapan. Kemungkinan muncul melalui eksplorasi.",
    philosophyLabel: "Filosofi studio",
    meta: [
      { label: "Pendekatan", value: "Berbasis rasa ingin tahu" },
      { label: "Proses", value: "Riset dan eksperimen" },
      { label: "Fokus", value: "Ide menjadi bentuk" },
    ],
  },
  services: {
    eyebrow: "Yang Kami Lakukan",
    heading: "Layanan",
    intro:
      "Empat disiplin, satu pendekatan eksploratif. Setiap keterlibatan dibentuk oleh ide yang dihadapi.",
    cardLabel: "Kapabilitas studio",
    items: [
      {
        number: "01",
        title: "Desain Produk",
        description:
          "Konsep produk, eksplorasi bentuk, desain fungsional, dan pengembangan desain.",
        icon: "productDesign",
      },
      {
        number: "02",
        title: "Pengembangan Produk",
        description:
          "Dari konsep awal hingga prototipe, eksplorasi material, dan penyempurnaan desain.",
        icon: "productDevelopment",
      },
      {
        number: "03",
        title: "Desain Kreatif",
        description:
          "Arahan kreatif, konsep visual, dan solusi desain untuk berbagai kebutuhan kreatif.",
        icon: "creativeDesign",
      },
      {
        number: "04",
        title: "Eksplorasi Material",
        description:
          "Menjelajahi karakteristik material, proses eksperimental, dan kemungkinan material alternatif.",
        icon: "materialExploration",
      },
    ],
  },
  process: {
    eyebrow: "Proses Kreatif Kami",
    heading: "Dari ide menjadi kemungkinan.",
    note: "Empat tahap",
    steps: [
      {
        number: "01",
        title: "Temukan",
        description:
          "Memahami masalah, mengidentifikasi peluang, dan mengeksplorasi kebutuhan proyek.",
        icon: "discover",
      },
      {
        number: "02",
        title: "Jelajahi",
        description:
          "Meneliti referensi, menghasilkan ide, dan bereksperimen dengan berbagai kemungkinan.",
        icon: "explore",
      },
      {
        number: "03",
        title: "Kembangkan",
        description:
          "Menerjemahkan konsep menjadi solusi desain melalui sketsa, pemodelan, dan prototipe.",
        icon: "develop",
      },
      {
        number: "04",
        title: "Sempurnakan",
        description:
          "Mengevaluasi, menguji, dan menyempurnakan desain untuk mencapai hasil yang lebih baik.",
        icon: "refine",
      },
    ],
  },
  works: {
    eyebrow: "Portofolio Kami",
    heading: "Ide yang diwujudkan dalam bentuk.",
    intro:
      "Jelajahi proyek pilihan, eksperimen, dan eksplorasi kreatif kami. Setiap karya mewakili pendekatan berbeda dalam memecahkan masalah dan menemukan kemungkinan baru melalui desain.",
    emptyLabel: "Karya pilihan segera hadir",
    statusEmpty: "Portofolio sedang disiapkan",
    selectedSuffix: "karya terpilih",
    filterLabel: "Filter portofolio berdasarkan kategori",
    emptyTitle: "Belum ada proyek di kategori ini.",
    emptyBody:
      "Jelajahi kategori lain atau kembali lagi saat karya baru dipublikasikan.",
    viewProjectLabel: "Lihat proyek",
    allProjects: "Semua",
    allCategoriesLabel: "semua kategori",
    showingLabel: "Menampilkan",
    forLabel: "untuk",
    categories: {
      "Product Design": "Desain Produk",
      "Product Development": "Pengembangan Produk",
      "Material Exploration": "Eksplorasi Material",
      "Creative & Visual Design": "Desain Kreatif & Visual",
    },
  },
  audience: {
    eyebrow: "Siapa yang Kami Ajak Berkolaborasi",
    heading: "Dibangun untuk kolaborasi kreatif.",
    note: "Terbuka untuk kolaborasi",
    intro:
      "SAWALA.AYA terbuka untuk berkolaborasi dengan individu, bisnis, dan organisasi yang ingin mengembangkan ide bermakna menjadi solusi praktis.",
    items: [
      {
        title: "Startup",
        description: "Mengembangkan konsep produk tahap awal dan ide-idenya.",
        icon: "startup",
      },
      {
        title: "Merek Lokal",
        description: "Menyempurnakan produk dan menjelajahi peluang baru.",
        icon: "localBrand",
      },
      {
        title: "UMKM & Bisnis",
        description: "Menemukan solusi kreatif untuk pengembangan produk.",
        icon: "business",
      },
      {
        title: "Individu Kreatif",
        description: "Berkolaborasi dalam proyek eksperimental dan inovatif.",
        icon: "creativeIndividual",
      },
    ],
  },
  whyUs: {
    eyebrow: "Mengapa SAWALA.AYA",
    heading: "Bukan sekadar desain. Sebuah proses penemuan.",
    note: "Keputusan desain yang berlandaskan rasa ingin tahu, kolaborasi, dan pemahaman material.",
    items: [
      {
        title: "Berpikir Kolaboratif",
        description: "Kami menghargai beragam perspektif dan ide bersama.",
        icon: "collaboration",
      },
      {
        title: "Pendekatan Eksploratif",
        description: "Kami percaya eksperimen membuka kemungkinan baru.",
        icon: "exploration",
      },
      {
        title: "Kreativitas Fungsional",
        description:
          "Kami menyeimbangkan daya tarik visual dengan pertimbangan praktis.",
        icon: "function",
      },
      {
        title: "Kesadaran Material",
        description:
          "Kami mengeksplorasi material sebagai bagian penting dari proses desain.",
        icon: "material",
      },
    ],
  },
  contact: {
    eyebrow: "Kontak",
    heading: "Punya ide? Mari kita wujudkan.",
    body: "Setiap kemungkinan dimulai dari sebuah percakapan. Ceritakan apa yang Anda pikirkan, dan mari kita jelajahi apa yang bisa kita ciptakan bersama.",
    copyLabel: "Salin Pesan Kontak",
    copiedLabel: "Tersalin",
    errorLabel: "Gagal menyalin",
    preferEmailLabel: "Lebih suka email?",
    starterLabel: "Pesan awal proyek",
    starterNote: "Salin templat ini dan lengkapi.",
    templateLabel: "Templat",
    templateAction: "Isi dan kirim",
    copySuccessStatus: "Pesan kontak disalin ke clipboard.",
    copyErrorStatus: "Gagal menyalin. Silakan pilih pesan dan salin secara manual.",
    mailLabel: "hello@sawalaaya.com",
    // TODO: Adjust this message template to match the studio's preferred intake questions.
    messageTemplate: `Halo SAWALA.AYA,

Saya memiliki ide yang ingin saya eksplorasi bersama studio Anda.

Tentang ide:

Apa yang saya harapkan untuk diciptakan:

Tenggat waktu:

Sedikit tentang saya:

Menantikan kabar dari Anda.`,
    signOff: {
      studio: "SAWALA.AYA — Studio Desain Produk & Kreatif",
      tagline: "Ruang tempat ide bertemu kemungkinan.",
    },
  },
  footer: {
    navigationLabel: "Navigasi",
    connectLabel: "Mari Terhubung",
    description:
      "Mengembangkan ide, mengeksplorasi material, dan menciptakan solusi yang menghubungkan kreativitas dengan fungsionalitas.",
    startProjectLabel: "Mulai proyek",
    backToTopLabel: "Kembali ke atas",
    copyrightTemplate: "© {year} SAWALA.AYA. Seluruh Hak Cipta.",
    defaultYear: 2026,
  },
};

const sites: Record<Locale, SiteContent> = {
  en: siteEn,
  id: siteId,
};

export function isLocale(value: string): value is Locale {
  return value === "en" || value === "id";
}

export function getSite(locale: Locale): SiteContent {
  return sites[locale];
}
