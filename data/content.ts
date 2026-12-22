import {
  Banknote,
  Car,
  Gauge,
  House,
  IdCard,
  Landmark,
  LockKeyhole,
  MapPin,
  ReceiptText,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Siren,
  Timer,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type Feature = { icon: LucideIcon; title: string; description: string };

export const trustBadges = [
  { icon: LockKeyhole, label: "256-bit encryption" },
  { icon: Gauge, label: "Soft credit check" },
  { icon: Timer, label: "24–48 hr funding" },
];

export const stats = [
  { value: "$45M+", label: "Loans funded" },
  { value: "5 min", label: "Average application" },
  { value: "$0", label: "Origination fees" },
  { value: "24–48 hrs", label: "Typical funding time" },
];

export const solutions: Feature[] = [
  {
    icon: Car,
    title: "Auto Repair & Car Expenses",
    description:
      "Get back on the road quickly with fast financing for unexpected mechanic bills, transmission replacements, or collision repairs.",
  },
  {
    icon: Siren,
    title: "Emergency Expenses",
    description:
      "Cover surprise medical bills, sudden travel needs, or urgent family matters without relying on high-interest credit cards.",
  },
  {
    icon: ShoppingBag,
    title: "Major Purchases",
    description:
      "Secure fixed-rate funding for essential appliances, home repairs, or significant life events without depleting your savings.",
  },
  {
    icon: House,
    title: "Rent or Mortgage Payments",
    description:
      "Bridge temporary income gaps with a fast cash infusion to cover monthly housing costs, utilities, or relocation expenses on time.",
  },
];

export type ProcessStep = {
  id: string;
  step: string;
  title: string;
  description: string;
  substeps: { code: string; label: string }[];
};

export const processSteps: ProcessStep[] = [
  {
    id: "step-1",
    step: "01",
    title: "Loan & Personal Details",
    description:
      "Select your requested amount and provide basic information. Checking your options uses a soft inquiry with no impact to your credit score.",
    substeps: [
      { code: "1.1", label: "Personal information" },
      { code: "1.2", label: "Employment status" },
      { code: "1.3", label: "Income details" },
    ],
  },
  {
    id: "step-2",
    step: "02",
    title: "Secure Banking Verification",
    description:
      "Connect your bank account securely to verify income instantly, without the hassle of uploading traditional paperwork.",
    substeps: [{ code: "2.1", label: "Instant encrypted link" }],
  },
  {
    id: "step-3",
    step: "03",
    title: "Receive Funds",
    description:
      "Review your terms, sign digitally, and receive funds directly to your checking account. Funding is typically completed within 24 to 48 hours, though some cases may require additional processing time.",
    substeps: [{ code: "3.1", label: "Direct deposit disbursement" }],
  },
];

export const whyUs: Feature[] = [
  {
    icon: MapPin,
    title: "Nationwide Reach",
    description: "Serving responsible borrowers across the US from our Denver, CO headquarters.",
  },
  {
    icon: ReceiptText,
    title: "Zero Hidden Fees",
    description: "We never charge unexpected origination fees or prepayment penalties.",
  },
  {
    icon: Timer,
    title: "5-Minute Application",
    description:
      "Complete your secure online application quickly from any mobile device or desktop computer.",
  },
  {
    icon: ShieldCheck,
    title: "Bank-Grade Security",
    description: "Protected with 256-bit encryption to keep your data safe throughout the entire process.",
  },
];

export const homeFaqs = [
  {
    question: "What information do I need to apply?",
    answer:
      "Your legal name, contact info, current address, employment status, employer name, and monthly income details.",
  },
  {
    question: "Will checking my rate affect my credit score?",
    answer:
      "No. Checking your rate uses a soft credit inquiry, which has no impact on your credit score. A hard inquiry only happens if you accept an offer and proceed.",
  },
  {
    question: "Who is eligible for a loan?",
    answer:
      "US residents 18 or older with a valid ID and SSN, verifiable income, and an active checking account in their name. Loans are not available in all states.",
  },
  {
    question: "How does banking verification work?",
    answer:
      "You connect your checking account through an instant, encrypted link. This lets us verify income without uploading pay stubs or bank statements.",
  },
];

export const requirements: Feature[] = [
  {
    icon: IdCard,
    title: "Valid ID & SSN",
    description: "A government-issued ID and Social Security number to confirm your identity.",
  },
  {
    icon: Wallet,
    title: "Verifiable income",
    description: "Steady income from employment, self-employment, or benefits.",
  },
  {
    icon: Landmark,
    title: "Checking account",
    description: "An active US checking account in your name for verification and deposit.",
  },
];

export const rateHighlights = [
  { label: "Fixed APR", value: "10%" },
  { label: "Loan amounts", value: "$2,000 – $35,000" },
  { label: "Repayment terms", value: "12 – 60 months" },
  { label: "Origination fee", value: "$0" },
];

export type Fee = { name: string; charged: "Never" | "If applicable"; details: string };

export const fees: Fee[] = [
  { name: "Origination fee", charged: "Never", details: "We never deduct a fee from your loan proceeds." },
  { name: "Prepayment penalty", charged: "Never", details: "Pay off early at any time at no extra cost." },
  { name: "Application fee", charged: "Never", details: "Checking your rate and applying are always free." },
  {
    name: "Late payment fee",
    charged: "If applicable",
    details: "May apply if a payment is more than 15 days past due, as permitted by state law.",
  },
  {
    name: "Returned payment fee",
    charged: "If applicable",
    details: "May apply if a scheduled payment is returned by your bank, as permitted by state law.",
  },
];

export const values: Feature[] = [
  {
    icon: LockKeyhole,
    title: "Security first",
    description: "Encryption and strict access controls protect every application from start to finish.",
  },
  {
    icon: Scale,
    title: "Fair, clear terms",
    description: "Your APR, payment, and total cost are disclosed upfront before you sign anything.",
  },
  {
    icon: Banknote,
    title: "Speed that matters",
    description: "A streamlined digital process means decisions in minutes and funding in as little as a day.",
  },
];

export const milestones = [
  { year: "2019", text: "Founded with a goal of replacing paperwork-heavy lending with a clear online flow." },
  { year: "2021", text: "Launched instant bank verification, cutting average review time to minutes." },
  { year: "2023", text: "Expanded service to borrowers nationwide." },
  { year: "2025", text: "Surpassed $45M+ in loans funded." },
];

export type FaqItem = { question: string; answer: string };
export type FaqCategory = { id: string; title: string; items: FaqItem[] };

export const faqCategories: FaqCategory[] = [
  {
    id: "applying",
    title: "Applying",
    items: [
      homeFaqs[0],
      homeFaqs[1],
      homeFaqs[2],
    ],
  },
  {
    id: "verification",
    title: "Verification",
    items: [
      homeFaqs[3],
      {
        question: "Is my information secure?",
        answer:
          "Yes. Your data is protected with 256-bit encryption in transit and at rest, and access is limited to the staff and service providers who need it to process your application. We never sell your personal information.",
      },
    ],
  },
  {
    id: "funding",
    title: "Funding",
    items: [
      {
        question: "How fast will I receive my funds?",
        answer:
          "Once you sign your loan agreement, funds are typically deposited to your checking account within 24 to 48 hours. Some applications need extra verification, and bank processing times can vary.",
      },
      {
        question: "How much can I borrow?",
        answer:
          "Loans range from $2,000 to $35,000. The amount you're offered depends on your income, existing obligations, credit history, and the state you live in.",
      },
    ],
  },
  {
    id: "repayment",
    title: "Repayment",
    items: [
      {
        question: "Are there prepayment penalties?",
        answer:
          "No. You can pay off your loan early at any time without penalty, which may reduce the total interest you pay.",
      },
      {
        question: "How do I make payments?",
        answer:
          "Payments are automatically debited from your checking account on your due date each month. You can also make a one-time or extra payment by contacting our support team.",
      },
      {
        question: "What happens if I miss a payment?",
        answer:
          "Contact us as soon as you can. A late fee may apply if a payment is more than 15 days past due, as permitted by state law, and missed payments may be reported to credit bureaus. We'll work with you on options where possible.",
      },
    ],
  },
];

export const contactTopics = [
  "General question",
  "My application",
  "Payments & billing",
  "Rates & fees",
  "Technical issue",
  "Other",
] as const;

export type ApplicationStage = { id: string; title: string; description: string };

/** Ordered processing stages shown on the tracking page. */
export const applicationStages: ApplicationStage[] = [
  {
    id: "received",
    title: "Application received",
    description: "We have your loan and personal details and have started our review.",
  },
  {
    id: "verification",
    title: "Banking verification",
    description: "We're confirming your identity, income, and checking account.",
  },
  {
    id: "underwriting",
    title: "Underwriting review",
    description: "An underwriter reviews your file and may schedule a short specialist call.",
  },
  {
    id: "approved",
    title: "Approved, ready to sign",
    description: "Your offer is ready. Review your terms and sign your agreement digitally.",
  },
  {
    id: "funded",
    title: "Funds sent",
    description: "Your funds are on their way to your checking account, typically within 24–48 hours.",
  },
];
