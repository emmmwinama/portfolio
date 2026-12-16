/**
 * Single source of truth for the portfolio's content.
 * Edit this file to update the site. Every section reads from here.
 *
 * Project content comes from the ByteBridge Systems portfolio (bytebridgemw.tech/portfolio)
 * and the old personal site (emmmwinama.github.io). Items marked TODO still need your input.
 */

/**
 * Public URL of the site, used for SEO, the sitemap and link previews.
 * Order: SITE_URL (set this once you have a custom domain), then the domain
 * Railway generates for the service, then a local fallback.
 */
const siteUrl =
  process.env.SITE_URL ??
  (process.env.RAILWAY_PUBLIC_DOMAIN ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}` : "http://localhost:3000");

export const site = {
  url: siteUrl.replace(/\/$/, ""),
  locale: "en_US",
};

export const profile = {
  name: "Emmanuel Mwinama",
  role: "Senior Programmer",
  location: "Lilongwe, Malawi",
  availability: "Open to new opportunities", // set to "" to hide the badge
  headline:
    "Senior Programmer at the Public Procurement and Disposal of Assets Authority (PPDA), working on procurement systems, business software and information security.",
  // Hero paragraphs, shown under the headline. Formal, specific: names, numbers, places.
  intro: [
    "My work centres on public procurement systems. I developed PPDA e-Services, which more than 50 ministries, departments and agencies (MDAs) use to submit supplier applications and prior-review requests. Since June 2024 I have trained staff from at least 220 institutions on MANePS, Malawi's national e-procurement system, which became fully operational in April 2026.",
    "I am also the founder and lead developer of ByteBridge Systems, which develops business software, including a procurement system for NGOs and a farm management platform.",
  ],
  summary: [
    "I hold a BSc in Information Technology from the University of Malawi, The Polytechnic, where I also served as a student assistant, preparing course materials and conducting tutorials. I then worked as a systems administration intern at Afri-Oils Limited and as a database administrator at the Public Private Partnership Commission, on the project that implemented Malawi's e-Government Procurement System.",
    "Much of my work concerns the rules behind business processes: approval levels, procurement thresholds and audit requirements. Because these rules change, I design systems so that administrators can update them through configuration, without changes to the code.",
    "I hold the ISC2 Certified in Cybersecurity credential and apply data-protection principles in the systems I build, including keeping data on the user's device where the application allows it.",
    "I have lectured in Java and mobile application development at the Malawi College of Accountancy, and I have trained procurement officers across government in the use of e-procurement systems.",
  ],
  // Short profile used at the top of the generated CV (/cv and /cv.pdf).
  cvSummary:
    "Senior Programmer with six years' experience across software development, database administration and cybersecurity, mostly on public procurement systems in Malawi. Built PPDA e-Services, now used by more than 50 government MDAs, and trained staff from at least 220 MDAs on MANePS through its national rollout. ISC2 Certified in Cybersecurity, and part of the team that won the Zindi IndabaX 2021 hackathon.",
  email: "mwinamaemmanuel@gmail.com",
  // Generated from this file by src/lib/cv-pdf.tsx. No referees, phone or address.
  resumeUrl: "/cv.pdf",
  avatar: "/profile.jpg",
  timezone: "Africa/Blantyre",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/emmmwinama/" },
    { label: "GitHub", href: "https://github.com/emmmwinama" },
    { label: "Zindi", href: "https://zindi.africa/users/emmmwinama" },
    { label: "ByteBridge", href: "https://www.bytebridgemw.tech" },
  ],
};

export type Experience = {
  company: string;
  href?: string;
  role: string;
  start: string;
  end: string;
  location?: string;
  highlights: string[];
  stack?: string[];
};

// Most recent first.
export const experience: Experience[] = [
  {
    company: "Public Procurement and Disposal of Assets Authority (PPDA)",
    role: "Senior Programmer",
    start: "2022",
    end: "Present",
    location: "Lilongwe, Malawi",
    highlights: [
      "Developed and deployed the PPDA website, improving public access to procurement information for government MDAs.",
      "Trained at least 220 MDAs on MANePS, Malawi's national e-procurement system, since June 2024, and supported them through the full rollout in April 2026 (World Bank PforR).",
      "Develop, modify and enhance existing systems; install, configure and maintain e-procurement systems and applications.",
      "Advise on e-procurement system matters and provide user support and staff training.",
    ],
    stack: ["e-Procurement", "PHP", "Java", "SQL", "Linux"],
  },
  {
    company: "ByteBridge Systems",
    href: "https://www.bytebridgemw.tech",
    role: "Founder & Lead Developer",
    start: "2024",
    end: "Present",
    location: "Lilongwe, Malawi",
    highlights: [
      "Designed and built 15 products across business systems, SaaS, public-sector websites, education, health and cybersecurity.",
      "Built ProcureFlow, a procure-to-pay platform for NGOs with configurable policy, per-grant donor rules and an audit trail that cannot be edited.",
      "Launched Farmis, a farm-management SaaS, and delivered the Cannabis Regulatory Authority's public website.",
    ],
    stack: ["Next.js", "TypeScript", "Laravel", "Flutter", "Spring Boot", "Python"],
  },
  {
    company: "Malawi College of Accountancy",
    role: "Substitute Part-Time Lecturer",
    start: "Sep 2022",
    end: "Oct 2023",
    location: "Lilongwe, Malawi",
    highlights: ["Taught Mobile App Development and Java Object-Oriented Programming, one semester each."],
    stack: ["Java", "OOP", "Android"],
  },
  {
    company: "Public Private Partnership Commission (PPPC)",
    role: "Database Administrator",
    start: "2021",
    end: "2022",
    location: "Lilongwe, Malawi",
    highlights: [
      "Led database management and administration on the project team implementing the e-Government Procurement System and e-Government Marketplace.",
      "Developed and deployed PPDA e-Services, digitising supplier applications and procurement prior reviews, now used by more than 50 MDAs.",
    ],
    stack: ["SQL", "Database administration", "e-GP"],
  },
  {
    company: "Afri-Oils Limited",
    role: "Systems Administrator (Intern)",
    start: "2020",
    end: "2021",
    location: "Lilongwe, Malawi",
    highlights: [
      "Managed computer systems, including software, hardware and networks.",
      "Administered email, the company website and other services, and supported stock and inventory tracking.",
    ],
  },
  {
    company: "University of Malawi, The Polytechnic",
    role: "Student Assistant",
    start: "2018",
    end: "2020",
    location: "Blantyre, Malawi",
    highlights: ["Prepared course materials, delivered lectures and tutorials, and administered exams on behalf of lecturers."],
  },
];

/** Certifications, awards and affiliations. */
export const credentials = [
  {
    kind: "Award",
    title: "Overall winner, Zindi IndabaX 2021 hackathon",
    issuer: "Zindi Africa",
    year: "2021",
    note: "First place in a team of three. The challenge was to predict bank account ownership across four East African countries.",
    href: "https://zindi.africa/users/emmmwinama/competitions/certificate",
  },
  {
    kind: "Certification",
    title: "Certified in Cybersecurity (CC)",
    issuer: "ISC2",
    year: "2023",
  },
  {
    kind: "Course",
    title: "Database Essentials and Vulnerabilities",
    issuer: "IBM · Coursera",
    year: "2026",
    href: "https://coursera.org/verify/RZ6HTPBVQA86",
  },
  {
    kind: "Course",
    title: "Computer Networks and Network Security",
    issuer: "IBM · Coursera",
    year: "2026",
    href: "https://coursera.org/verify/KADGQ8AJ3H1D",
  },
  {
    kind: "Training",
    title: "e-Procurement",
    issuer: "e-enhancement · Nairobi",
    year: "2023",
  },
  {
    kind: "Course",
    title: "Cybersecurity Compliance Framework, Standards & Regulations",
    issuer: "IBM · Coursera",
    year: "2022",
    href: "https://coursera.org/verify/VMMJMKCQQ4GQ",
  },
  {
    kind: "Course",
    title: "Operating Systems: Overview, Administration and Security",
    issuer: "IBM · Coursera",
    year: "2022",
    href: "https://www.coursera.org/verify/QBU39767XEC4",
  },
  {
    kind: "Course",
    title: "Introduction to Cybersecurity Tools & Cyberattacks",
    issuer: "IBM · Coursera",
    year: "2021",
    href: "https://coursera.org/verify/Y8FTA59496Q7",
  },
  {
    kind: "Membership",
    title: "ICT Association of Malawi",
    issuer: "Member",
    year: "",
  },
];

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  client?: string;
  status?: string;
  /** Cover colour (0–360 hue) used when there is no screenshot. */
  hue: number;
  image?: string;
  role?: string;
  stack: string[];
  links: { label: string; href: string }[];
  problem: string;
  solution: string;
  sections: { title: string; items: string[] }[];
  featured?: boolean;
};

const bb = (slug: string) => ({ label: "On ByteBridge", href: `https://www.bytebridgemw.tech/portfolio/${slug}` });

export const projects: Project[] = [
  {
    slug: "ppda-e-services",
    title: "PPDA e-Services",
    tagline: "Digitised supplier applications and procurement prior reviews, used by more than 50 government MDAs.",
    category: "Government systems",
    client: "Public Procurement and Disposal of Assets Authority",
    hue: 210,
    stack: ["Web app", "SQL"], // TODO: add the actual stack
    links: [],
    problem:
      "Supplier applications and procurement prior reviews were handled on paper. Approvals were slow and it was hard to see where a given case had got to.",
    solution:
      "A web system where MDAs and suppliers submit applications and prior-review requests online, and PPDA staff process them in one place.",
    sections: [
      {
        title: "Where it is now",
        items: [
          "Used by more than 50 MDAs",
          "Supplier applications are submitted and processed online",
          "Prior-review requests can be tracked by the MDA that sent them",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "ppda-website",
    title: "PPDA Website",
    tagline: "The public website of Malawi's procurement regulator, opening up procurement information to the public and to MDAs.",
    category: "Government website",
    client: "Public Procurement and Disposal of Assets Authority",
    hue: 195,
    stack: ["Web", "CMS"], // TODO: add the actual stack and live URL
    links: [],
    problem:
      "Procurement information needs to be easy for the public, suppliers and government MDAs to find and trust.",
    solution:
      "A modern website that publishes procurement information and supports Malawi Government MDAs with an advanced platform.",
    sections: [
      {
        title: "Highlights",
        items: [
          "Improved public access to procurement information",
          "A central platform supporting government MDAs",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "procureflow",
    title: "ProcureFlow",
    tagline: "Procure-to-pay for NGOs, with each organisation's procurement rules and donor requirements built in.",
    category: "Business systems",
    hue: 22,
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    links: [bb("procureflow")],
    problem:
      "NGO procurement has to satisfy two rulebooks at once: the organisation's own procurement manual and the conditions on each donor grant. On paper and email it is slow, and hard to prove afterwards that every rule was followed.",
    solution:
      "One system for the full cycle: requisition, approval, procurement method, solicitation, evaluation, award, purchase order, receipt, invoice matching and payment. Every threshold, approval chain and control lives in an editable policy rather than in code, and donor conditions apply per grant.",
    sections: [
      {
        title: "Controls built in",
        items: [
          "Funds checks against grant budgets, with warnings about possible split purchases",
          "Sealed bids until closing, conflict-of-interest declarations and weighted scoring",
          "Two- or three-way invoice matching with tolerances, and duplicate-invoice detection",
          "Approvals inbox, attachments on every record and an audit trail that cannot be edited",
          "Spend reports by category, grant, supplier, method and department",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "farmis",
    title: "Farmis",
    tagline: "A farm-management SaaS that helps farmers run their farms like businesses.",
    category: "SaaS product",
    hue: 140,
    stack: ["Next.js", "TypeScript", "Prisma", "MySQL", "Flutter"],
    links: [{ label: "Visit Farmis", href: "https://farmis.bytebridgemw.tech" }, bb("farmis")],
    problem:
      "Farm information is often scattered across notebooks, spreadsheets and receipts, which makes it difficult for farmers to measure how their farms are performing.",
    solution:
      "A structured, single place to manage fields, crops, activities, workers, inputs, expenses, income, yields and reports, for farmers who want tighter operational control.",
    sections: [
      {
        title: "Core features",
        items: [
          "Farm and field management with a clear record of land use",
          "Crop and season planning per field",
          "Activity tracking: land preparation, planting, spraying, irrigation, harvesting",
          "Labour management for permanent and temporary workers, with labour costs",
          "Cost, income and sales records",
          "Crop, field, labour, input, yield and financial reports",
        ],
      },
      {
        title: "Technical approach",
        items: [
          "Web app in Next.js and TypeScript, with Prisma on MySQL and NextAuth for sign-in, including Google accounts",
          "Fields are drawn on a Leaflet map, and the app works out each field's area in hectares",
          "Charts in Recharts; interface in Tailwind CSS with shadcn/ui",
          "Flutter mobile app for Android and iOS, using Riverpod, a local SQLite database (Drift) and flutter_map",
          "Records and reports can be exported to PDF from the phone",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "farm-market-aggregator",
    title: "Farm Market Aggregator",
    tagline: "A commodity marketplace matching buyers' requests with supplier offers, on web and mobile.",
    category: "Business systems",
    hue: 45,
    stack: ["Laravel", "Next.js", "Flutter", "MySQL"],
    links: [bb("farm-market-aggregator")],
    problem:
      "Buyers of agricultural commodities need reliable volumes, and suppliers need a fair way to reach those buyers.",
    solution:
      "A platform that sits between them and manages every step of the deal, from declaration through approval, commission and delivery, with administrators reviewing each step.",
    sections: [
      {
        title: "How it works",
        items: [
          "Buyers declare a need; suppliers declare what they can provide against it",
          "Administrators approve or reject each declaration with a reason; shortfalls stop the request",
          "Commission from versioned rates that can change without losing history",
          "Delivery tracked from scheduled to confirmed",
          "Admin-defined documents per stage, and contracts generated from the agreed terms",
        ],
      },
      {
        title: "Architecture",
        items: [
          "Laravel and Next.js web apps sharing one API contract",
          "Flutter mobile app for buyers and suppliers on the same API",
        ],
      },
    ],
    featured: false,
  },
  {
    slug: "pezani-id",
    title: "Pezani ID",
    tagline: "A privacy-first prototype for recovering lost Malawi national ID cards through trusted custody points.",
    category: "Digital public services",
    status: "Prototype",
    hue: 200,
    stack: ["Node.js", "PWA", "OpenAPI", "Encryption"],
    links: [bb("pezani-id")],
    problem:
      "Replacing a lost national ID takes time, and a found card has nowhere obvious to go.",
    solution:
      "A working prototype that connects the finder, a trusted custody point and the owner, without exposing anyone's personal details.",
    sections: [
      {
        title: "Privacy by design",
        items: [
          "ID numbers encrypted at rest; matching uses keyed fingerprints",
          "Owners only see masked details; lookups can't reveal whether a card was found",
          "Unusual report volumes held for human review",
          "Admin sign-in with an authenticator app; sensitive actions need a second admin",
          "Runs on synthetic data and is designed to be piloted only with official approval",
        ],
      },
    ],
    featured: false,
  },
  {
    slug: "security-analysis-toolkit",
    title: "Security Analysis Toolkit",
    tagline: "Log analysis, phishing triage, threat-indicator extraction and an isolated detection lab.",
    category: "Cybersecurity",
    hue: 280,
    stack: ["Python", "Sigma", "Wazuh", "Sysmon", "Hyper-V"],
    links: [bb("security-analysis-toolkit")],
    problem: "Good security work depends on reading evidence quickly and accurately, and the same tasks come up again and again.",
    solution: "In-house tooling for those recurring tasks, built entirely on free and open-source software.",
    sections: [
      {
        title: "What's inside",
        items: [
          "Linux auth and Windows event log analysis that flags brute force, spraying, persistence and credential dumping, mapped to MITRE ATT&CK, with Sigma rules",
          "Phishing triage: SPF/DKIM/DMARC, look-alike domains, mismatched links and disguised attachments, with a scored verdict",
          "IOC extraction from text, HTML or PDF reports (including defanged indicators), exported to CSV, JSON or STIX 2.1",
          "A scripted lab with Active Directory, Sysmon and Wazuh SIEM for validating detections",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "regulatory-authority-website",
    title: "Cannabis Regulatory Authority",
    tagline: "The public website of Malawi's Cannabis Regulatory Authority.",
    category: "Website",
    client: "Cannabis Regulatory Authority (CRA)",
    hue: 100,
    stack: ["Laravel", "Tailwind CSS", "MySQL"],
    links: [bb("regulatory-authority-website")],
    problem:
      "The CRA licenses and regulates Malawi's medicinal and industrial cannabis value chain. Its website has to explain the Authority's work and give the public and licence holders reliable access to official information.",
    solution:
      "A content-managed site covering mandate, leadership, licensing, publications, notices, news and vacancies. News, publications, vacancies, staff profiles and the home carousel are all database-driven.",
    sections: [
      {
        title: "What it includes",
        items: [
          "Mandate, management team and board",
          "Licensing information for each regulated activity",
          "Publications, legal documents, notices and news",
          "Vacancies, each with its own page",
          "Contact form and office map",
        ],
      },
    ],
    featured: false,
  },
  {
    slug: "enable-commerce",
    title: "Enable",
    tagline: "Online selling and point of sale for small businesses in Malawi.",
    category: "Business systems",
    status: "In progress",
    hue: 330,
    stack: ["Java", "Spring Boot", "MySQL"],
    links: [bb("enable-commerce")],
    problem: "Many small businesses sell from a counter and on WhatsApp, and keep stock in a notebook.",
    solution: "An online shop and the records behind it in one system: a variant-aware catalogue plus a point-of-sale back office.",
    sections: [
      {
        title: "Back office",
        items: [
          "Products, categories and price history",
          "Suppliers and purchase orders",
          "Customers and invoices",
          "Status: POS API and catalogue data design built; shop front is next",
        ],
      },
    ],
  },
  {
    slug: "loan-management-system",
    title: "Loan Management System",
    tagline: "Borrower accounts, loans, repayment schedules and repayments, with an API for other systems.",
    category: "Business systems",
    hue: 180,
    stack: ["Laravel", "MySQL", "REST API"],
    links: [bb("loan-management-system")],
    problem: "Lenders that track loans in spreadsheets lose sight of what is due and what has been paid.",
    solution: "Every loan, schedule and repayment in one place, so outstanding balances are always clear.",
    sections: [
      {
        title: "What it does",
        items: [
          "Borrower accounts; loans with amount, term, rate and status",
          "Repayment schedules with each instalment's amount and due date",
          "Repayments recorded against each loan",
          "An API for mobile apps or accounting packages",
        ],
      },
    ],
  },
  {
    slug: "fluentpath",
    title: "FluentPath",
    tagline: "IELTS and TOEFL practice across all four skills, with instant feedback and an adaptive plan.",
    category: "Education",
    hue: 250,
    stack: ["JavaScript", "Speech recognition", "Offline-first"],
    links: [bb("fluentpath")],
    problem: "Preparing for an English test alone is hard to measure.",
    solution: "Every practice task becomes a score on one scale, so learners can see where they stand and what to work on next.",
    sections: [
      {
        title: "Highlights",
        items: [
          "IELTS Academic, General Training and TOEFL iBT formats",
          "Speech recognition to measure pace, pauses and filler words",
          "Spaced-repetition flashcards for vocabulary",
          "Adaptive weekly plan and full mock tests; progress as band, score or CEFR level",
          "Honest scoring: says plainly what a computer can and can't mark",
        ],
      },
    ],
  },
  {
    slug: "little-clickers",
    title: "Little Clickers",
    tagline: "A game that teaches children aged two to five to use a mouse and keyboard, with every instruction spoken.",
    category: "Education",
    hue: 50,
    stack: ["JavaScript", "Web Speech", "Offline"],
    links: [bb("little-clickers")],
    problem: "Young children can learn to use a computer long before they can read.",
    solution: "Short games where every instruction is spoken, right answers are celebrated and a wrong answer never ends the game.",
    sections: [
      {
        title: "Made for little hands",
        items: [
          "Clicking, dragging, letters, numbers, shapes and online safety",
          "Read-aloud picture books that highlight each word",
          "Big buttons, large pointer, full-screen and an extra-easy mode",
          "Parents and teachers can add their own lessons",
        ],
      },
    ],
  },
  {
    slug: "scholarship-scout",
    title: "Scholarship Scout",
    tagline: "Gathers Master's scholarships, checks them against a student's profile and tracks applications.",
    category: "Education",
    hue: 210,
    stack: ["Python", "Web scraping", "Local web UI"],
    links: [bb("scholarship-scout")],
    problem: "Scholarships are scattered across dozens of sites with different rules and deadlines, so good opportunities slip past.",
    solution: "A curated list of funded programmes combined with automatically collected opportunities, matched to the student.",
    sections: [
      {
        title: "What it does",
        items: [
          "Eligibility checks: study level, country rules and age limits",
          "Ranks the strongest matches and shows next deadlines",
          "Suggests preparation steps and tracks applications to submission",
          "Always links back to the official source",
        ],
      },
    ],
  },
  {
    slug: "recovery-plus",
    title: "Recovery+",
    tagline: "A private, offline companion app for adults changing a compulsive habit.",
    category: "Health & wellbeing",
    status: "In development",
    hue: 160,
    stack: ["Flutter", "SQLCipher", "Offline"],
    links: [bb("recovery-plus")],
    problem: "People changing a compulsive habit often struggle alone, held back by shame and privacy worries.",
    solution: "Private, non-judgemental support in urge moments, with planning and reflection.",
    sections: [
      {
        title: "Private by design",
        items: [
          "No accounts, cloud, analytics or ads; no network connections at all",
          "Encrypted on-device data behind a PIN or fingerprint",
          "Automated tests verify the no-network guarantee on every change",
          "Urge button within three taps; if-then plans; progress that never resets to zero",
        ],
      },
    ],
  },
  {
    slug: "work-journal",
    title: "Work Journal",
    tagline: "A private daily work log, so appraisal time starts from evidence rather than memory.",
    category: "Productivity",
    hue: 30,
    stack: ["React", "Vite", "Browser storage"],
    links: [bb("work-journal")],
    problem: "At appraisal time, most people struggle to remember what they did months ago.",
    solution: "Note accomplishments as they happen, in a minute a day, and pull ready-made reports later.",
    sections: [
      {
        title: "What it does",
        items: [
          "Quick daily entries",
          "Monthly, quarterly and six-month reports",
          "No account or server; unlocked with a personal key file",
          "Export for safekeeping",
        ],
      },
    ],
  },
  {
    slug: "financial-inclusion-model",
    title: "Financial Inclusion Model",
    tagline: "Winning entry: machine learning that predicts bank-account ownership across four East African countries.",
    category: "Data & ML",
    client: "Zindi IndabaX Malawi 2021",
    status: "1st place",
    hue: 265,
    stack: ["Python", "pandas", "XGBoost", "Jupyter"],
    links: [bb("financial-inclusion-model"), { label: "Zindi certificate", href: "https://zindi.africa/users/emmmwinama/competitions/certificate" }],
    problem:
      "Knowing who is likely to be financially excluded helps banks, NGOs and policymakers decide where to focus.",
    solution:
      "A gradient-boosted model predicting bank-account ownership in Kenya, Rwanda, Tanzania and Uganda from demographic, location and employment survey data.",
    sections: [
      {
        title: "How it was built",
        items: ["Cleaning and encoding survey data", "Training and comparing XGBoost models", "Preparing competition predictions"],
      },
      {
        title: "Result",
        items: ["Overall winner: 1st place as a team of three, against ML practitioners worldwide"],
      },
    ],
    featured: true,
  },
  {
    slug: "unique-properties",
    title: "Unique Property Consultancy",
    tagline: "A marketing website built around property listings for sale and rent.",
    category: "Website",
    client: "Unique Property Consultancy",
    hue: 15,
    image: "/projects/unique-properties.png",
    stack: ["Laravel", "MySQL", "Bootstrap"],
    links: [bb("property-consultancy-website")],
    problem:
      "For a property consultancy the website is the shop window: buyers and tenants browse listings, and owners judge how their property will be presented.",
    solution: "A listings-first site for sales and rentals, supported by service pages and clear routes to contact.",
    sections: [
      {
        title: "What it includes",
        items: ["Listings for sale and rent", "Service pages", "Home page leading to listings, services and contact", "Responsive layout"],
      },
    ],
  },
  {
    slug: "gropro-farm-management",
    title: "GroPro",
    tagline: "A desktop farm-management system with in-depth analysis of input usage and farm performance.",
    category: "Desktop software",
    hue: 120,
    image: "/projects/gropro.png",
    stack: ["Desktop", "SQL"], // TODO: confirm the actual stack
    links: [],
    problem: "Farm records lived on paper and in scattered spreadsheets, which made it hard to see whether inputs were paying off.",
    solution: "A central desktop system for farm records and resources, with dashboards analysing input usage and key metrics.",
    sections: [
      {
        title: "Highlights",
        items: ["Farm records and digital resources in one place", "Input-usage and expense analysis dashboards"],
      },
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Java", "PHP", "Python", "JavaScript", "TypeScript", "C++", "Dart", "SQL"] },
  { group: "Web & APIs", items: ["Next.js", "React", "Laravel", "Node.js", "Spring Boot", "REST / OpenAPI"] },
  { group: "Mobile & desktop", items: ["Android", "Flutter", "Qt5", "PWAs"] },
  { group: "Databases", items: ["MySQL", "PostgreSQL", "NoSQL", "Prisma", "Database administration"] },
  { group: "Security", items: ["ISC2 CC", "Sigma", "Wazuh", "Sysmon", "MITRE ATT&CK"] },
  { group: "Systems", items: ["Linux", "Windows Server", "Networking", "e-Procurement systems"] },
  { group: "Data & ML", items: ["pandas", "XGBoost", "Jupyter"] },
  { group: "Ways of working", items: ["Systems analysis & design", "Agile", "Waterfall", "OOP", "User training"] },
];

export const education = [
  {
    school: "University of Malawi, The Polytechnic",
    degree: "BSc Information Technology",
    years: "2015 – 2020",
    note: "Distinction in years one to three; class representative in years three and four.",
  },
];
