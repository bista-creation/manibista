import { images } from "./images";

export type ArticleSection = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
};

export const restaurantGuide = {
  slug: "how-to-open-a-successful-restaurant-in-nepal",
  path: "/blog/how-to-open-a-successful-restaurant-in-nepal",
  title:
    "How to Open a Successful Restaurant in Nepal: A Complete Step-by-Step Guide",
  description:
    "A practical, source-based guide to opening a restaurant in Nepal — from feasibility and budgets to licensing, staffing, menu costing, marketing, and the first 90 days.",
  excerpt:
    "A practical, source-based guide to opening a restaurant in Nepal — from feasibility and budgets to licensing, staffing, menu costing, marketing, and the first 90 days.",
  navLabel: "Opening a Restaurant in Nepal",
  navDescription: "The complete step-by-step guide",
  category: "Business Guide",
  published: "2026-11-10",
  updated: "2026-11-10",
  readingMinutes: 56,
  wordCount: 14000,
  author: {
    name: "Chef Mani Bista",
    role: "Private chef · Kathmandu",
    path: "/story",
    image: images.portrait,
  },
  image: images.overlook,
  keywords: [
    "how to open a restaurant in Nepal",
    "restaurant business in Nepal",
    "restaurant startup cost Nepal",
    "restaurant license Nepal",
    "food business license Nepal",
    "restaurant menu costing",
    "Kathmandu restaurant business",
    "Nepal hospitality industry",
    "restaurant SOP",
    "restaurant marketing Nepal",
    "Nepal VAT restaurant",
    "restaurant feasibility study Nepal",
  ],
} as const;

export const startupCostGuide = {
  slug: "restaurant-startup-cost-in-nepal",
  path: "/blog/restaurant-startup-cost-in-nepal",
  title:
    "Restaurant Startup Cost in Nepal: Complete Investment Breakdown (2026)",
  description:
    "Restaurant licence fees in Nepal, official tax and municipal sources, commercial kitchen equipment evidence, and five 2026 startup cost models.",
  excerpt:
    "Five detailed 2026 investment models for a café, neighbourhood restaurant, family restaurant, premium casual room, and fine-dining room — with the numbers behind each.",
  navLabel: "Restaurant Startup Cost in Nepal",
  navDescription: "Five 2026 investment models",
  category: "Investment Guide",
  published: "2026-11-10",
  updated: "2026-11-10",
  readingMinutes: 70,
  wordCount: 17500,
  author: {
    name: "Chef Mani Bista",
    role: "Private chef · Kathmandu",
    path: "/story",
    image: images.portrait,
  },
  image: images.atWork,
  keywords: [
    "restaurant licence fees in Nepal",
    "restaurant registration in Nepal",
    "restaurant food licence Nepal",
    "liquor licence fee Nepal",
    "restaurant tax rate Nepal",
    "foreign investment in Nepal restaurant",
    "commercial kitchen equipment price Nepal",
    "restaurant equipment suppliers Nepal",
    "restaurant startup cost in Nepal",
    "cost to open a restaurant in Nepal",
    "restaurant investment Nepal",
    "restaurant startup budget Nepal",
    "cafe startup cost Nepal",
    "restaurant cost Kathmandu",
    "restaurant licence cost Nepal",
    "restaurant equipment cost Nepal",
    "restaurant working capital Nepal",
    "restaurant break-even Nepal",
    "restaurant construction cost Nepal",
    "restaurant business plan Nepal 2026",
  ],
} as const;

export const licenceFeesGuide = {
  slug: "restaurant-licence-fees-in-nepal",
  path: "/blog/restaurant-licence-fees-in-nepal",
  title:
    "Restaurant Licence Fees in Nepal: Official 2083/84 Guide (2026)",
  description:
    "Restaurant licence fees in Nepal for 2083/84, with official OCR, municipal, food, liquor and VAT sources, renewal rules and local verification checks.",
  excerpt:
    "A source-based guide to restaurant licence fees in Nepal: the official fees that are fixed, the local charges that are not, and the checks to run before paying.",
  navLabel: "Restaurant Licence Fees in Nepal",
  navDescription: "Official 2083/84 fees and renewals",
  category: "Compliance Guide",
  published: "2026-11-10",
  updated: "2026-11-10",
  readingMinutes: 33,
  wordCount: 8100,
  author: {
    name: "Chef Mani Bista",
    role: "Private chef · Kathmandu",
    path: "/story",
    image: images.portrait,
  },
  image: images.modern,
  keywords: [
    "restaurant licence fees in Nepal",
    "restaurant registration in Nepal",
    "restaurant food licence Nepal",
    "liquor licence fee Nepal",
    "restaurant tax rate Nepal",
    "restaurant licence renewal Nepal",
    "company registration fee Nepal",
    "PAN registration Nepal",
    "VAT registration Nepal restaurant",
    "municipal business tax Nepal",
    "Food Act 2081 restaurant",
    "excise licence Nepal restaurant",
    "foreign investment in Nepal restaurant",
    "restaurant compliance Nepal",
    "Kathmandu restaurant licence",
    "Biratnagar restaurant licence",
    "Dharan restaurant licence",
    "Itahari restaurant licence",
    "Pokhara restaurant licence",
    "Sangurigadhi restaurant licence",
  ],
} as const;

export const menuCostingWorkbook = {
  slug: "restaurant-menu-costing-workbook",
  path: "/blog/restaurant-menu-costing-workbook",
  title:
    "The Restaurant Menu Costing Workbook: Recipe Yields, Plate Cost, and Menu Engineering (2026)",
  description:
    "A fill-in workbook for costing a Nepali restaurant menu: usable yield, recipe cards, plate cost, food-cost percentage, contribution margin, prime cost, and menu engineering — with worked examples in NPR.",
  excerpt:
    "A fill-in workbook that follows one plate of chicken momo from the supplier invoice to the guest bill, then across the whole menu: yields, recipe cards, portion cost, contribution margin, and menu engineering.",
  navLabel: "Restaurant Menu Costing Workbook",
  navDescription: "Recipe yields, plate cost and menu engineering",
  category: "Toolkit",
  published: "2026-12-20",
  updated: "2026-12-20",
  readingMinutes: 20,
  wordCount: 4400,
  author: {
    name: "Chef Mani Bista",
    role: "Private chef · Kathmandu",
    path: "/story",
    image: images.portrait,
  },
  image: images.plateTwo,
  keywords: [
    "restaurant menu costing",
    "restaurant menu costing workbook",
    "food cost percentage",
    "plate cost",
    "portion cost",
    "recipe yield",
    "usable yield",
    "restaurant food cost Nepal",
    "menu engineering",
    "contribution margin restaurant",
    "prime cost restaurant",
    "restaurant pricing Nepal",
    "recipe costing template",
    "restaurant menu pricing",
    "food cost calculator Nepal",
    "Nepal restaurant menu engineering",
    "restaurant portion control",
    "how to cost a menu",
    "restaurant food cost formula",
    "restaurant menu engineering matrix",
  ],
} as const;

export const articleSections: ArticleSection[] = [
  {
    id: "industry",
    number: "01",
    title: "The Nepali restaurant industry in 2026",
    shortTitle: "The industry in 2026",
  },
  {
    id: "research",
    number: "02",
    title: "Market research and feasibility",
    shortTitle: "Research and feasibility",
  },
  {
    id: "concept",
    number: "03",
    title: "Building a concept that can survive",
    shortTitle: "Concept and positioning",
  },
  {
    id: "budget",
    number: "04",
    title: "The startup budget",
    shortTitle: "The startup budget",
  },
  {
    id: "location",
    number: "05",
    title: "Choosing the right location",
    shortTitle: "Location strategy",
  },
  {
    id: "kitchen",
    number: "06",
    title: "Kitchen design, equipment, and infrastructure",
    shortTitle: "Kitchen and infrastructure",
  },
  {
    id: "legal",
    number: "07",
    title: "Registration, licensing, and compliance",
    shortTitle: "Registration and licensing",
  },
  {
    id: "menu",
    number: "08",
    title: "Menu costing and pricing",
    shortTitle: "Menu costing and pricing",
  },
  {
    id: "people",
    number: "09",
    title: "Hiring, training, and labour law",
    shortTitle: "Hiring and labour law",
  },
  {
    id: "operations",
    number: "10",
    title: "SOPs and daily operations",
    shortTitle: "SOPs and operations",
  },
  {
    id: "technology",
    number: "11",
    title: "Technology, payments, and data",
    shortTitle: "Technology and systems",
  },
  {
    id: "marketing",
    number: "12",
    title: "Marketing, launch, and filling the room",
    shortTitle: "Marketing and launch",
  },
  {
    id: "finance",
    number: "13",
    title: "Financial management and unit economics",
    shortTitle: "Financial management",
  },
  {
    id: "first-90-days",
    number: "14",
    title: "The first 90 days",
    shortTitle: "The first 90 days",
  },
  {
    id: "growth",
    number: "15",
    title: "Growth, second outlets, and exit options",
    shortTitle: "Growth and exit",
  },
  {
    id: "faq",
    number: "16",
    title: "Frequently asked questions",
    shortTitle: "FAQ",
  },
  {
    id: "sources",
    number: "17",
    title: "Sources and further reading",
    shortTitle: "Sources",
  },
];

export const startupCostSections: ArticleSection[] = [
  {
    id: "investment-reality",
    number: "01",
    title: "What a restaurant really costs in 2026",
    shortTitle: "The investment reality",
  },
  {
    id: "method",
    number: "02",
    title: "How this guide was researched",
    shortTitle: "Research method",
  },
  {
    id: "cost-drivers",
    number: "03",
    title: "What drives startup cost in Nepal",
    shortTitle: "Cost drivers",
  },
  {
    id: "models",
    number: "04",
    title: "Five investment models, from café to fine dining",
    shortTitle: "Five investment models",
  },
  {
    id: "property",
    number: "05",
    title: "Property, rent, and deposits",
    shortTitle: "Property and rent",
  },
  {
    id: "construction",
    number: "06",
    title: "Renovation, construction, and building works",
    shortTitle: "Construction and renovation",
  },
  {
    id: "interiors",
    number: "07",
    title: "Interiors, furniture, and the guest experience",
    shortTitle: "Interiors and furniture",
  },
  {
    id: "kitchen",
    number: "08",
    title: "Real Commercial Kitchen Equipment Prices in Nepal",
    shortTitle: "Kitchen equipment prices",
  },
  {
    id: "refrigeration-ventilation-fire",
    number: "09",
    title: "Refrigeration, ventilation, and fire safety",
    shortTitle: "Refrigeration and safety",
  },
  {
    id: "utilities",
    number: "10",
    title: "Electrical, plumbing, water, and gas",
    shortTitle: "Utilities and services",
  },
  {
    id: "compliance",
    number: "11",
    title: "Government Licences, Tax and Regulatory Costs for Restaurants in Nepal",
    shortTitle: "Licences, tax and regulation",
  },
  {
    id: "technology",
    number: "12",
    title: "POS, payments, and technology",
    shortTitle: "POS and technology",
  },
  {
    id: "inventory-working-capital",
    number: "13",
    title: "Opening inventory and working capital",
    shortTitle: "Inventory and working capital",
  },
  {
    id: "staffing",
    number: "14",
    title: "Recruitment, training, and payroll",
    shortTitle: "Staffing and payroll",
  },
  {
    id: "marketing",
    number: "15",
    title: "Pre-opening marketing and launch",
    shortTitle: "Pre-opening marketing",
  },
  {
    id: "viability",
    number: "16",
    title: "Break-even, sales targets, and viability",
    shortTitle: "Break-even and viability",
  },
  {
    id: "funding",
    number: "17",
    title: "Funding, debt, and undercapitalisation",
    shortTitle: "Funding and risk",
  },
  {
    id: "geography",
    number: "18",
    title: "Kathmandu, secondary cities, and tourism markets",
    shortTitle: "Geographic differences",
  },
  {
    id: "cost-control",
    number: "19",
    title: "The cost-control checklist",
    shortTitle: "Cost-control checklist",
  },
  {
    id: "faq",
    number: "20",
    title: "Frequently asked questions",
    shortTitle: "FAQ",
  },
  {
    id: "sources",
    number: "21",
    title: "Sources and further reading",
    shortTitle: "Sources",
  },
];

export const licenceFeesSections: ArticleSection[] = [
  {
    id: "short-answer",
    number: "01",
    title: "The short answer: what restaurant licences cost in Nepal",
    shortTitle: "The short answer",
  },
  {
    id: "what-counts",
    number: "02",
    title: "What counts as a licence fee",
    shortTitle: "What counts as a fee",
  },
  {
    id: "method",
    number: "03",
    title: "How this guide was verified",
    shortTitle: "Research method",
  },
  {
    id: "company-pan",
    number: "04",
    title: "Company registration and PAN",
    shortTitle: "Company and PAN",
  },
  {
    id: "vat-tax",
    number: "05",
    title: "VAT registration and tax status",
    shortTitle: "VAT and tax",
  },
  {
    id: "municipal",
    number: "06",
    title: "Local business registration and municipal restaurant tax",
    shortTitle: "Municipal tax",
  },
  {
    id: "food-licence",
    number: "07",
    title: "Food business licence under the Food Act 2081",
    shortTitle: "Food licence",
  },
  {
    id: "liquor",
    number: "08",
    title: "Liquor licence fees under the Excise Rules",
    shortTitle: "Liquor licence",
  },
  {
    id: "tourism-fire",
    number: "09",
    title: "Tourism, star classification, music and fire safety",
    shortTitle: "Tourism and safety",
  },
  {
    id: "labour",
    number: "10",
    title: "Labour and social-security registration",
    shortTitle: "Labour and SSF",
  },
  {
    id: "foreign-investment",
    number: "11",
    title: "Foreign investment and restaurant licensing",
    shortTitle: "Foreign investment",
  },
  {
    id: "cost-types",
    number: "12",
    title: "One-time, annual and renewal costs",
    shortTitle: "Cost types",
  },
  {
    id: "cities",
    number: "13",
    title: "City-by-city verification: six local levels",
    shortTitle: "City verification",
  },
  {
    id: "mistakes",
    number: "14",
    title: "Common overcharging and compliance mistakes",
    shortTitle: "Common mistakes",
  },
  {
    id: "renewal-calendar",
    number: "15",
    title: "Renewal calendar and document file",
    shortTitle: "Renewal calendar",
  },
  {
    id: "faq",
    number: "16",
    title: "Frequently asked questions",
    shortTitle: "FAQ",
  },
  {
    id: "sources",
    number: "17",
    title: "Sources and further reading",
    shortTitle: "Sources",
  },
];

export const menuCostingSections: ArticleSection[] = [
  {
    id: "short-version",
    number: "01",
    title: "The short version: how a menu is costed",
    shortTitle: "The short version",
  },
  {
    id: "why",
    number: "02",
    title: "Why menu costing makes or breaks a Nepali restaurant",
    shortTitle: "Why costing matters",
  },
  {
    id: "yield",
    number: "03",
    title: "Purchase units, edible yield, and usable cost",
    shortTitle: "Yield and usable cost",
  },
  {
    id: "recipe-card",
    number: "04",
    title: "The recipe card: costing a dish line by line",
    shortTitle: "The recipe card",
  },
  {
    id: "batch",
    number: "05",
    title: "Batch cooking, shared prep, and the spice problem",
    shortTitle: "Sub-recipes and batches",
  },
  {
    id: "pricing",
    number: "06",
    title:
      "From portion cost to menu price: food-cost %, contribution margin, and prime cost",
    shortTitle: "From cost to price",
  },
  {
    id: "engineering",
    number: "07",
    title: "Menu engineering: stars, ploughhorses, puzzles, and dogs",
    shortTitle: "Menu engineering",
  },
  {
    id: "market",
    number: "08",
    title: "Willingness to pay: checking the price against the room",
    shortTitle: "Willingness to pay",
  },
  {
    id: "nepal",
    number: "09",
    title:
      "Costing for the Nepali menu: VAT, service charge, seasonality, and inflation",
    shortTitle: "Nepal specifics",
  },
  {
    id: "waste",
    number: "10",
    title: "Wastage, spoilage, and the drift between paper and plate",
    shortTitle: "Waste and variance",
  },
  {
    id: "software",
    number: "11",
    title: "Spreadsheet, POS, or both: keeping the workbook alive",
    shortTitle: "Spreadsheet and POS",
  },
  {
    id: "team",
    number: "12",
    title: "Training the team on portion control",
    shortTitle: "Team and portion control",
  },
  {
    id: "rhythm",
    number: "13",
    title: "The weekly and monthly costing rhythm",
    shortTitle: "The costing rhythm",
  },
  {
    id: "faq",
    number: "14",
    title: "Frequently asked questions",
    shortTitle: "FAQ",
  },
  {
    id: "method",
    number: "15",
    title: "Method, assumptions, and further reading",
    shortTitle: "Method and assumptions",
  },
];

export const publishedArticles = [
  menuCostingWorkbook,
  licenceFeesGuide,
  startupCostGuide,
  restaurantGuide,
] as const;

export const businessNavigation = [
  {
    label: "All Guides",
    href: "/blog",
    description: "The Journal index",
  },
  ...publishedArticles.map((article) => ({
    label: article.navLabel,
    href: article.path,
    description: article.navDescription,
  })),
];

export const upcomingArticles = [
  {
    title: "The Nepal food licensing checklist",
    description:
      "A practical document list for local-level food licensing, renewal, and inspection readiness.",
    category: "Compliance",
  },
  {
    title: "The Kathmandu location scorecard",
    description:
      "How to compare rent, footfall, access, utilities, and lease risk before you sign.",
    category: "Real estate",
  },
  {
    title: "Hiring and training the first team",
    description:
      "Job descriptions, trial shifts, onboarding, and the first two weeks of service training.",
    category: "People",
  },
];
