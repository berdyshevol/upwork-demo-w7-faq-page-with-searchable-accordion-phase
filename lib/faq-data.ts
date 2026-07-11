export type FAQCategory = "Billing" | "Setup" | "Security";

export type FAQItem = {
  id: string;
  question: string;
  answer: string;
  category: FAQCategory;
  helpfulYes: number;
  helpfulNo: number;
};

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "billing-payment-method",
    question: "How do I update my payment method?",
    answer:
      "Go to Account Settings → Billing → Payment Methods and click \"Add new card\". Your new card becomes the default for the next charge; the old one is kept on file until you remove it manually.",
    category: "Billing",
    helpfulYes: 18,
    helpfulNo: 2,
  },
  {
    id: "billing-charge-date",
    question: "When will I be charged for my subscription?",
    answer:
      "Monthly plans renew on the same calendar day you first subscribed. Annual plans renew once a year on that anniversary date. You'll get an email receipt within a few minutes of every charge.",
    category: "Billing",
    helpfulYes: 24,
    helpfulNo: 1,
  },
  {
    id: "billing-refund",
    question: "Can I get a refund if I cancel mid-cycle?",
    answer:
      "Yes — cancel any time and we refund the unused portion of the current billing period on a pro-rated basis. Refunds land back on your original payment method within 5-10 business days.",
    category: "Billing",
    helpfulYes: 31,
    helpfulNo: 4,
  },
  {
    id: "billing-invoices",
    question: "Where can I download past invoices?",
    answer:
      "Account Settings → Billing → Invoice History lists every past invoice as a downloadable PDF, going back to your first payment.",
    category: "Billing",
    helpfulYes: 12,
    helpfulNo: 0,
  },
  {
    id: "billing-annual-discount",
    question: "Do you offer discounts for annual billing?",
    answer:
      "Switching from monthly to annual billing saves 20% overall, billed as a single upfront charge. You can switch at any time from the Billing tab; the discount applies from your next renewal.",
    category: "Billing",
    helpfulYes: 9,
    helpfulNo: 1,
  },
  {
    id: "setup-first-project",
    question: "How do I create my first project?",
    answer:
      "Click \"New Project\" on your dashboard, name it, and pick a starting template. A blank project is ready to use in under a minute — no configuration required.",
    category: "Setup",
    helpfulYes: 27,
    helpfulNo: 2,
  },
  {
    id: "setup-invite-team",
    question: "Can I invite team members to my workspace?",
    answer:
      "Yes. Workspace Settings → Members → Invite lets you add teammates by email and assign them Admin, Editor, or Viewer roles. Invites expire after 7 days if unaccepted.",
    category: "Setup",
    helpfulYes: 15,
    helpfulNo: 0,
  },
  {
    id: "setup-api-connect",
    question: "How do I connect my existing tools via API?",
    answer:
      "Generate an API key under Settings → Developer → API Keys, then use it as a Bearer token against our REST API. Full endpoint docs and example requests are linked from that same page.",
    category: "Setup",
    helpfulYes: 20,
    helpfulNo: 3,
  },
  {
    id: "setup-mobile-app",
    question: "Is there a mobile app available?",
    answer:
      "Yes, native apps for iOS and Android are available in their respective app stores. They support the core workflows — browsing, editing, and notifications — with more feature parity added every release.",
    category: "Setup",
    helpfulYes: 8,
    helpfulNo: 5,
  },
  {
    id: "setup-csv-import",
    question: "How do I import data from a CSV file?",
    answer:
      "From any project, choose Import → CSV, map your columns to the matching fields, and confirm. Imports of up to 10,000 rows process in under a minute; you'll see a summary of created and skipped rows when it finishes.",
    category: "Setup",
    helpfulYes: 11,
    helpfulNo: 1,
  },
  {
    id: "security-encryption",
    question: "Is my data encrypted at rest and in transit?",
    answer:
      "Yes. All data in transit is encrypted with TLS 1.2+, and data at rest is encrypted using AES-256. Encryption keys are managed separately from the data they protect.",
    category: "Security",
    helpfulYes: 22,
    helpfulNo: 0,
  },
  {
    id: "security-2fa",
    question: "Do you support two-factor authentication (2FA)?",
    answer:
      "Yes — enable it under Account Settings → Security → Two-Factor Authentication using any TOTP authenticator app (e.g. Google Authenticator, 1Password). We strongly recommend turning it on for every account.",
    category: "Security",
    helpfulYes: 19,
    helpfulNo: 1,
  },
  {
    id: "security-server-location",
    question: "Where are your servers located?",
    answer:
      "Primary infrastructure runs in US-East and EU-West data centers, with data residency for EU customers kept within EU-West on request.",
    category: "Security",
    helpfulYes: 6,
    helpfulNo: 2,
  },
  {
    id: "security-data-access",
    question: "Who has access to my account data?",
    answer:
      "Only you and the teammates you explicitly invite can see your account data. Support staff can access it only with your permission, during an active support ticket, and every access is logged.",
    category: "Security",
    helpfulYes: 14,
    helpfulNo: 0,
  },
  {
    id: "security-report-vulnerability",
    question: "How do I report a security vulnerability?",
    answer:
      "Email security reports directly to our security team through the responsible-disclosure link in the site footer. We acknowledge reports within 48 hours and credit researchers who follow coordinated disclosure.",
    category: "Security",
    helpfulYes: 10,
    helpfulNo: 0,
  },
];
