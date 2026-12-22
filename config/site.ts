/** Single source of truth for brand + contact details. Rename the brand here. */
export const site = {
  name: "Fernridge Loans",
  shortName: "Fernridge",
  tagline: "Transparent personal loans with clear terms and a simple 3-step application.",
  url: "https://fernridgeloans.com",
  email: "support@fernridgeloans.com",
  phone: "(800) 555-0199",
  phoneHref: "tel:+18005550199",
  hours: "Monday – Friday, 8 AM – 8 PM EST",
  saturdayHours: "Saturday, 9 AM – 2 PM EST",
  address: "1200 Market Street, Suite 400, Denver, CO 80202",
  applyHref: "/apply",
  trackHref: "/track-loan",
} as const;

export const loanTerms = {
  apr: 10,
  minAmount: 2000,
  maxAmount: 35000,
  step: 500,
  defaultAmount: 5000,
  terms: [12, 24, 36, 48, 60],
  defaultTerm: 24,
} as const;

export type NavLink = { label: string; href: string };

export const mainNav: NavLink[] = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Rates & fees", href: "/rates-and-fees" },
  { label: "About Us", href: "/about-us" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Application",
    links: [
      { label: "Step 1: Loan & personal", href: "/how-it-works#step-1" },
      { label: "Step 2: Banking", href: "/how-it-works#step-2" },
      { label: "Step 3: Receive funds", href: "/how-it-works#step-3" },
      { label: "Payment calculator", href: "/rates-and-fees#calculator" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Rates & fees", href: "/rates-and-fees" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/legal/privacy-policy" },
      { label: "Terms of Service", href: "/legal/terms-of-service" },
      { label: "Fair Lending Statement", href: "/legal/fair-lending" },
      { label: "State Licenses & Disclosures", href: "/legal/state-licenses" },
      { label: "E-Sign Consent", href: "/legal/e-sign-consent" },
    ],
  },
];
