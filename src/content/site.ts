import type { IconName } from "@/components/icons";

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

export type Audience = {
  readonly title: string;
  readonly description: string;
  readonly icon: IconName;
};

export type Value = {
  readonly title: string;
  readonly description: string;
  readonly icon: IconName;
};

const nav: readonly NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "services", label: "Services", href: "#services" },
  { id: "works", label: "Works", href: "#works" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const site = {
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
  nav,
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
    allCategoriesLabel: "all categories",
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
} as const;

export type SiteContent = typeof site;
