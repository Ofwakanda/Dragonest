/**
 * SINGLE SOURCE OF TRUTH for brand, contact and pricing.
 * Change a value here and every page, the pricing table and the
 * calculator update together. All prices are starter defaults — review
 * them before launch.
 */

const helpEmail = "Middlemenai01@gmail.com";

export const site = {
  name: "MIDDLEMEN",
  shortName: "MM",
  tagline: "",
  url: "https://middlemen.online",
  description:
    "Disability-inclusive AI tasking. Middlemen checks what your platform allows before any work starts.",
  email: {
    hello: helpEmail,
    support: helpEmail,
    security: "security@middlemen.ai",
    access: helpEmail,
    legal: "legal@middlemen.ai",
    privacy: "privacy@middlemen.ai",
  },
  legalEntity: "Middlemen Operations Ltd.",
  jurisdiction: "United Kingdom",
  lastUpdated: "28 September 2026",
  trustLine: "No account handover or login details.",
  whatsapp: { hub: "https://wa.me/447446373886" },
  telegram: {
    hub: "https://t.me/MiddlemenHub",
    handle: "@MiddlemenHub",
    admins: "https://t.me/MiddlemenHub",
    channel: "https://t.me/MiddlemenHub",
    label: "Chat on Telegram",
  },
} as const;

export const pricing = {
  currency: "USD",
  liveCoaching: [{ price: 59, minutes: 45 }, { price: 79, minutes: 60 }],
  audit: { price: 0, label: "Account onboarding", unit: "free" },
  onboarding: { percent: 15, flat: 0, label: "Onboarding package" },
  tasking: { percent: 15, label: "Tasking fee" },
  /** Minimum share of gross task earnings paid to the tasker. */
  taskerShare: 30,
  qaAddon: { percent: 5, label: "QA add-on" },
  rush: { percent: 5, label: "Rush delivery" },
  minimumMonthly: 2000,
  replacementDays: 5, // business days to replace a tasker
  refundWindowDays: 14,
} as const;

export const nav = [
  { href: "/account-owners", label: "Account Owners" },
  { href: "/ai-teams", label: "AI Teams" },
  { href: "/training", label: "Training" },
  { href: "/about", label: "About" },
] as const;

export const legalDocs = [
  { slug: "terms", title: "Terms of Service" },
  { slug: "privacy", title: "Privacy Policy" },
  { slug: "tasker-agreement", title: "Tasker & Evaluation Agreement" },
  { slug: "data-processing", title: "Data Processing Addendum" },
  { slug: "anti-discrimination", title: "Non-Discrimination Policy" },
  { slug: "platform-compliance", title: "Platform Terms Compliance Statement" },
] as const;

export const money = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: pricing.currency, maximumFractionDigits: 0 }).format(n);

export type PhotoSlot = { src?: string; alt?: string; credit?: string };

/** Photo slot mappings. */
export const photos = {
  reviewDesk: {
    src: "/images/middlemen-task-review.webp",
    alt: "A reviewer wearing headphones compares information across two screens.",
  },
  homeHero: {
    src: "/images/middlemen-review-workspace.webp",
    alt: "A reviewer using a wheelchair compares material on a monitor at a desk.",
  },
  accessTools: {
    src: "/images/middlemen-review-access-tools.webp",
    alt: "A reviewer uses a high-contrast keyboard and a trackball at an AI review workstation.",
  },
  accountOwners: {
    src: "/images/account-owners-render.jpg",
    alt: "Brushed steel key card passing through a frosted glass gate, representing safe non-custodial delegation.",
  },
  pricing: {
    src: "/images/pricing-split-render.jpg",
    alt: "Matte monochrome architectural blocks stacked in a 55:30:15 proportion, representing clear split accounting.",
  },
  taskers: {
    src: "/images/taskers-doc-render.jpg",
    alt: "35mm documentary shot of a focused evaluator working asynchronously with reference texts.",
  },
  trust: {
    src: "/images/trust-sandbox-render.jpg",
    alt: "Isometric layered sandbox cube showing strict operational isolation between client credentials and live tasks.",
  },
  about: {
    src: "/images/about-bold-mission.jpg",
    alt: "Our leadership and operations center in London coordinating global AI training taskers.",
  },
} as const;
