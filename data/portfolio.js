export const siteConfig = {
  name: "Syed Muhammad Zaryab Haider Naqvi",
  shortName: "Zaryab Haider",
  initials: "ZH",
  headline: "I build software. I question its security.",
  descriptor:
    "Software Engineer and Computer Science graduate working across enterprise digital banking, Android application security, vulnerability testing, and secure software design.",
  location: "Karachi, Pakistan",
  email: "zaryabhaider88@gmail.com",
  github: "https://github.com/ZaryabXProgrammer",
  linkedin: "https://www.linkedin.com/in/zaryab-haider-b13680227/",
  cvPath: "/cv/Syed-Muhammad-Zaryab-Haider-Naqvi-CV.pdf",
  cvFilename: "Syed-Muhammad-Zaryab-Haider-Naqvi-CV.pdf",
  dossierStats: [
    { label: "Degree Level", value: "Undergraduate qualification · Bachelor's level" },
    { label: "Undergraduate Project", value: "Centralized Digital Healthcare Platform (FYP)" },
    { label: "Industry Role", value: "Software Engineer, Techlogix (OBDX Banking)" },
    {
      label: "Research Interests",
      value: "Application Security · System Security · Privacy & Security Assurance",
    },
  ],
  highlights: [
    {
      kicker: "Academic Standing",
      metric: "3.795 / 4.00",
      label: "B.Sc. Computer Science CGPA",
      href: "#academic",
    },
    {
      kicker: "Production Security",
      metric: "Android & AppSec",
      label: "Enterprise banking security & code auditing",
      href: "#experience",
    },
    {
      kicker: "Competitions",
      metric: "2× Runner-Up",
      label: "Anryton Hackathon & NEDUET WebCode",
      href: "#awards",
    },
    {
      kicker: "Verified Learning",
      metric: "6+ Credentials",
      label: "Google Cybersecurity, Cisco & Linux",
      href: "#academic",
    },
  ],
};

export const aboutSection = {
  paragraphs: [
    "I am a Computer Science graduate from NED University of Engineering and Technology (NEDUET) working in enterprise software engineering across web and mobile systems.",
    "Building production software changed how I think about engineering. When real people rely on a platform, reliability and security belong in the design from the start. My work focuses on maintainable architecture, application security, and keeping complex systems dependable under load.",
    "My academic and personal projects sit where software engineering meets security. I focus on privacy-aware architecture, access control, and threat detection, and I plan to deepen this foundation through a master's in cybersecurity.",
  ],
  researchInterests: [
    {
      title: "System & Software Security",
      detail:
        "Secure software development lifecycles, mobile and web resilience, and defending production applications against real-world attacks.",
    },
    {
      title: "eHealth Security & Data Privacy",
      detail:
        "Privacy-enhancing design, role-based access control, audit trails, and protecting sensitive data in healthcare and financial platforms.",
    },
    {
      title: "Network Security & Dependability",
      detail:
        "Protecting networked services, analyzing unusual traffic patterns, and using machine learning to spot rare network intrusions.",
    },
    {
      title: "Cybersecurity Assurance & Risk",
      detail:
        "Security testing, vulnerability verification, and practical risk management across critical digital services.",
    },
  ],
};

export const experiences = [
  {
    role: "Software Engineer",
    organization: "Techlogix Pakistan",
    location: "Karachi, Pakistan",
    period: "Dec 2025 – Present",
    type: "Full-time",
    summary:
      "Customizing and maintaining Oracle Banking Digital Experience (OBDX) mobile and web portals for one of Pakistan's largest banks.",
    contributions: [
      "Developed and maintained the mobile application and web portal, delivering new features, client change requests, and production fixes.",
      "Built and debugged REST APIs and SQL/Oracle database workflows across core banking modules including payee and biller flows.",
      "Strengthened Android application security against banking threats through runtime integrity defenses, mobile threat detection, and hardened client-server transport controls.",
      "Introduced Redis caching for high-traffic endpoints to reduce database load and improve API responsiveness.",
      "Moved financial and non-financial notifications from synchronous REST calls to Redis Streams for asynchronous processing.",
      "Audited the enterprise application codebase for security vulnerabilities, fixed them, and shipped security patches to production.",
      "Analyzed production crash reports from Google Play Console, isolated root causes, and improved mobile stability.",
      "Built a Spring Boot bulk-download service linked to OBDX, compressing large CSV files into ZIP archives and reducing download time for 1M+ entries to under 5 seconds.",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "OBDX",
      "Native Android",
      "Redis",
      "Oracle DB",
      "REST APIs",
    ],
  },
  {
    role: "Software Development Trainee Engineer",
    organization: "Techlogix Pakistan",
    location: "Karachi, Pakistan",
    period: "Sep 2025 – Dec 2025",
    type: "Full-time",
    summary:
      "Completed enterprise banking engineering onboarding and built full-stack enterprise web features.",
    contributions: [
      "Developed a web application using Oracle JET with Knockout.js on the frontend and Java Spring Boot on the backend.",
      "Studied existing enterprise architecture, API conventions, and database workflows across multi-tier banking modules.",
    ],
    stack: ["Oracle JET", "Knockout.js", "Java", "Spring Boot", "SQL"],
  },
  {
    role: "Full Stack Developer",
    organization: "Upwork (Independent)",
    location: "Remote",
    period: "May 2024 – Aug 2025",
    type: "Freelance",
    summary:
      "Delivered full-stack web applications and Web3 platforms for international clients.",
    contributions: [
      "Built end-to-end web applications including blockchain ecosystems with wallet connection, smart contract interaction, and payment gateway integrations.",
      "Implemented authentication and role-based authorization workflows across client platforms.",
    ],
    stack: [
      "Next.js",
      "React",
      "Node.js",
      "TypeScript",
      "Solidity",
      "Ethers.js",
      "Stripe",
    ],
  },
  {
    role: "React Developer",
    organization: "Neuro Computation Lab (NCL - NED)",
    location: "Karachi, Pakistan",
    period: "Mar 2024 – May 2024",
    type: "Internship",
    summary:
      "Contributed frontend engineering improvements to the Dastaan.io React application.",
    contributions: [
      "Diagnosed and resolved frontend bugs to improve application stability.",
      "Refined UI components for visual consistency and responsive behavior across screen sizes.",
    ],
    stack: ["React.js", "JavaScript", "CSS"],
  },
];

export const projects = [
  {
    slug: "website-vulnerability-scanner",
    title: "Website Vulnerability Scanner",
    category: "Security Tooling",
    year: "2025",
    featured: true,
    summary:
      "Python-based web security scanner combining passive inspection with active exploitability checks for OWASP-aligned vulnerabilities.",
    repoUrl: "https://github.com/ZaryabXProgrammer/WEBSITE-VULNERABILITY-SCANNER",
    liveUrl: "",
    coverImage: null,
    stack: ["Python", "HTTP/TLS", "OWASP Top 10", "Socket Programming"],
    context:
      "Most basic web scanners check surface headers alone and return false positives without testing whether a flaw is exploitable.",
    contribution:
      "I designed and built a modular Python vulnerability scanner that pairs passive configuration checks with controlled active verification.",
    technicalApproach: [
      "Checks web targets for Cross-Site Scripting (XSS), Cross-Site Request Forgery (CSRF), and SQL Injection (SQLi) vectors.",
      "Runs passive checks covering HTTP security headers, SSL/TLS configuration gaps, and exposed open ports.",
      "Pairs passive detection with active Python routines to confirm exploitability in authorized test environments.",
    ],
    challenges:
      "Balancing thorough payload tests against false positives while keeping every scan scoped to authorized targets and labs.",
    learned:
      "I saw firsthand how HTTP parsing, missing security headers, and weak input handling create exploitable flaws, and how defensive coding blocks them.",
    gallery: [],
  },
  {
    slug: "carecentral-healthcare-platform",
    title: "CareCentral — Centralized Healthcare Platform",
    category: "Final Year Project (Thesis)",
    year: "2025",
    featured: true,
    summary:
      "B.Sc. Computer Science final year project at NEDUET unifying patient medical records, remote consultations, e-prescriptions, and HIPAA-aligned security controls.",
    repoUrl: "",
    liveUrl: "",
    coverImage: {
      src: "/images/carecentral-ui.jpg",
      alt: "CareCentral web and mobile interface showing doctor profiles, specialist categories, and video consultation booking",
      width: 1200,
      height: 675,
    },
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Python",
      "Swagger",
      "Stripe",
      "RBAC & Encryption",
    ],
    context:
      "Paper medical records get scattered across clinics, forcing patients to repeat their history and slowing down treatment. We built CareCentral as our NEDUET Final Year Project (supervised by Dr. Shariq Mahmood Khan) to keep patient records in one secure digital platform.",
    contribution:
      "Co-designed and engineered the platform architecture, separate doctor and patient portals, remote video consultation and e-prescription flows, and core security controls.",
    technicalApproach: [
      "Implemented Role-Based Access Control (RBAC) separating doctor and patient permissions across sensitive health records.",
      "Added audit logging and encryption in transit and at rest, aligned with selected HIPAA security principles.",
      "Built remote consultations, digital e-prescriptions, PMC doctor verification workflows, multilingual (English/Urdu) support, and Swagger API documentation.",
    ],
    challenges:
      "Designing an access model that keeps patient records private while allowing smooth consultation handoffs and verifiable e-prescriptions.",
    learned:
      "Healthcare software needs privacy built into the database from the start. Trying to add access control, audit logs, and encryption after launch is much harder and riskier.",
    gallery: [
      {
        src: "/images/carecentral-ui.jpg",
        alt: "CareCentral desktop and mobile application UI",
        caption: "Responsive doctor directory, specialist search, and remote consultation booking interface.",
        width: 1200,
        height: 675,
      },
      {
        src: "/images/carecentral-poster.jpg",
        alt: "NEDUET Final Year Project poster for CareCentral",
        caption: "Official NEDUET Final Year Project exhibition poster outlining architecture and tech stack.",
        width: 800,
        height: 1131,
      },
      {
        src: "/images/carecentral-team.jpg",
        alt: "CareCentral project team with thesis supervisor Dr. Shariq Mahmood Khan at NEDUET",
        caption: "Final Year Project team alongside supervisor Dr. Shariq Mahmood Khan at NEDUET.",
        width: 1200,
        height: 900,
      },
    ],
  },
  {
    slug: "sentinel-blockchain-ecosystem",
    title: "Sentinel Blockchain Ecosystem (UBX)",
    category: "Web3 & Full-Stack",
    year: "2024",
    featured: true,
    summary:
      "Blockchain and Web3 gaming ecosystem web platform featuring decentralized wallet connection, smart contract integration, and ecosystem roadmap.",
    repoUrl: "",
    liveUrl: "https://sentinel-black.vercel.app/",
    coverImage: {
      src: "/images/sentinel-hero.jpg",
      alt: "Sentinel Blockchain Ecosystem UBX hero section with Connect Wallet action",
      width: 1200,
      height: 588,
    },
    stack: ["Next.js", "React.js", "Tailwind CSS", "Ethers.js", "Solidity", "Web3 Wallet"],
    context:
      "Built for the Sentinel UBX blockchain gaming ecosystem, this web platform gives players and participants a single interface to connect Web3 wallets, inspect contract details, and explore NFT and gaming assets.",
    contribution:
      "Engineered the responsive frontend architecture, Web3 Connect Wallet workflow, smart contract address presentation, and multi-section ecosystem experience deployed on Vercel.",
    technicalApproach: [
      "Integrated browser wallet connection flows so users can authenticate and interact with on-chain UBX ecosystem contracts.",
      "Structured the application for fast initial paint and responsive rendering across desktop and mobile viewports.",
      "Presented transparent contract verification details, ecosystem value architecture, and milestone roadmap.",
    ],
    challenges:
      "Ensuring reliable wallet connection state handling and clear user feedback across different browser wallet providers and network states.",
    learned:
      "In Web3 apps, clear transaction details and visible contract addresses build user trust and help people avoid phishing scams.",
    gallery: [
      {
        src: "/images/sentinel-hero.jpg",
        alt: "Sentinel Blockchain Ecosystem UBX landing view",
        caption: "Landing interface with Web3 Connect Wallet integration.",
        width: 1200,
        height: 588,
      },
      {
        src: "/images/sentinel-ecosystem.jpg",
        alt: "Sentinel ecosystem overview and smart contract address view",
        caption: "Ecosystem overview displaying on-chain contract reference and gaming asset modules.",
        width: 1200,
        height: 525,
      },
      {
        src: "/images/sentinel-roadmap.jpg",
        alt: "Sentinel Blockchain Ecosystem UBX roadmap",
        caption: "Project delivery roadmap covering architecture design, smart contract verification, and NFT rollout.",
        width: 1200,
        height: 666,
      },
    ],
  },
  {
    slug: "network-intrusion-detection-unsw-nb15",
    title: "Network Intrusion Detection with ML (UNSW-NB15)",
    category: "Security ML",
    year: "2026",
    featured: true,
    summary:
      "Tested Logistic Regression, Random Forest, and XGBoost on the UNSW-NB15 dataset to detect network attacks and see how data balancing helps catch rare threats.",
    repoUrl: "",
    liveUrl: "",
    coverImage: null,
    stack: ["Python", "Scikit-learn", "XGBoost", "UNSW-NB15", "Data Preprocessing"],
    context:
      "Most network traffic is normal, while attacks like Shellcode and Worms make up a tiny fraction of records. Standard machine learning models often miss these rare attacks even when overall accuracy looks high.",
    contribution:
      "Built and tested a Python pipeline comparing three ML models across normal traffic and nine attack types (including DoS, Exploits, Reconnaissance, Worms, and Shellcode).",
    technicalApproach: [
      "Trained and compared Logistic Regression, Random Forest, and XGBoost on multi-class network traffic.",
      "Measured how uneven class sizes hide poor detection on rare attack types.",
      "Applied data-balancing methods to see how much they improve detection of minority attacks.",
    ],
    challenges:
      "Catching rare attacks like Shellcode and Worms without triggering too many false alarms on normal traffic.",
    learned:
      "In security machine learning, headline accuracy hides failures on rare threats. Tracking per-attack recall shows whether a model catches real intrusions.",
    gallery: [],
  },
  {
    slug: "due-diligence-ai",
    title: "Due Diligence AI",
    category: "Full-Stack SaaS",
    year: "2024",
    featured: false,
    summary:
      "Financial due-diligence SaaS platform combining AI document extraction, Plaid bank account integration, ratio analysis, and Stripe subscriptions.",
    repoUrl: "",
    liveUrl: "",
    coverImage: null,
    stack: ["Next.js", "Node.js", "Plaid API", "Stripe", "AI Extraction"],
    context:
      "Manual financial due diligence requires analysts to parse lengthy statements and compute core liquidity and leverage metrics across disconnected sources.",
    contribution:
      "Developed the full-stack SaaS workflow enabling document upload, automated AI data extraction and risk scoring, live bank data retrieval, and subscription billing.",
    technicalApproach: [
      "Integrated Plaid to connect user bank accounts and retrieve structured financial data.",
      "Automated calculation of cash flow, EBITDA, and debt ratios alongside AI-extracted document risk scores.",
      "Implemented Stripe subscription billing and gated workspace access.",
    ],
    challenges:
      "Handling sensitive banking tokens safely and turning different financial document formats into clean, consistent numbers for ratio calculations.",
    learned:
      "Strengthened hands-on experience with fintech API security boundaries, webhook verification, and clean data pipelines.",
    gallery: [],
  },
];

export const education = {
  degree: "Bachelor of Science in Computer Science",
  institution: "NED University of Engineering and Technology (NEDUET)",
  location: "Karachi, Pakistan",
  period: "Oct 2021 – Sep 2025",
  cgpa: "3.795 / 4.00",
  credits: "132 Credit Hours · Bachelor's level",
  thesis: "A Centralized Healthcare Platform with Enhanced Services and Consultations",
  coursework: [
    "Network & Information Security",
    "Introduction to Cyber Security",
    "Computer Communication Networks",
    "Operating Systems",
    "Database Management Systems",
    "Software Engineering",
    "Object Oriented Programming",
    "Artificial Intelligence & Expert Systems",
  ],
};

export const certifications = [
  {
    title: "Connect and Protect: Networks and Network Security",
    issuer: "Google",
    date: "Nov 2026",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/records/LX9Z3LQLEITZ",
  },
  {
    title: "Play It Safe: Manage Security Risks",
    issuer: "Google",
    date: "Oct 2026",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/records/CABXTZXV45TQ",
  },
  {
    title: "Foundations of Cybersecurity",
    issuer: "Google",
    date: "Oct 2026",
    credentialUrl:
      "https://coursera.org/share/e93a49ecc7784c878b168212fd609a6a",
  },
  {
    title: "Network Technician Career Path Exam",
    issuer: "Cisco",
    date: "Aug 2026",
    credentialUrl:
      "https://www.credly.com/badges/19486f36-ac50-4ed0-a45d-937558a8aff8",
  },
  {
    title: "Network Support and Security",
    issuer: "Cisco",
    date: "Aug 2026",
    credentialUrl:
      "https://www.credly.com/badges/cbfa135b-680d-4d0f-89b5-3f663fed719c",
  },
  {
    title: "Linux Unhatched",
    issuer: "Cisco",
    date: "Jul 2026",
    credentialUrl:
      "https://www.credly.com/badges/680f2936-8fb5-423a-bfe1-5b31d841ff47",
  },
  {
    title: "Intermediate Foundry – Ethereum & Solidity",
    issuer: "Cyfrin Updraft",
    date: "Jul 2025",
    credentialUrl: "",
  },
];

export const awards = [
  {
    title: "Achiever of the Month",
    issuer: "Techlogix Pakistan",
    date: "Apr 2026",
    highlight: "Engineering & Security Recognition",
    description:
      "Earned recognition for shipping production banking features, strengthening Android mobile security against emerging attack vectors, and providing extended onsite support.",
    image: {
      src: "/images/award-techlogix-achiever.jpg",
      alt: "Techlogix Achiever of the Month April 2026 certificate awarded to Syed Muhammad Zaryab Haider Naqvi",
      width: 1200,
      height: 980,
      fit: "contain",
    },
  },
  {
    title: "Runner-up — Anryton Blockchain Hackathon",
    issuer: "Anryton & NIC Karachi",
    date: "March 2025",
    highlight: "2nd Place · PKR 300,000 Prize",
    description:
      "Built a high-volume decentralized Web3 game on the Anryton mainnet supporting concurrent player interactions, securing 2nd place and a PKR 300,000 prize.",
    image: {
      src: "/images/competition-anryton.jpg",
      alt: "Team receiving the 2nd Place PKR 300,000 prize check at the Anryton Blockchain Hackathon at NIC Karachi",
      width: 1200,
      height: 675,
      fit: "cover",
    },
  },
  {
    title: "Runner-up — WebCode Competition (CSIT TechFest)",
    issuer: "NED University of Engineering & Technology",
    date: "Apr 2025",
    highlight: "2nd Position · PKR 10,000 Prize",
    description:
      "Developed a fintech web application featuring Stripe payments, authentication, authorization, and a responsive user interface under competition constraints.",
    image: {
      src: "/images/competition-webcode.jpg",
      alt: "Receiving 2nd position award at NEDUET CSIT TechFest WebCode Competition on April 26, 2025",
      width: 1200,
      height: 900,
      fit: "cover",
    },
  },
];

export const participation = [
  {
    badge: "Fellowship · Bytewise Limited",
    title: "Front-End Development Internship",
    organizer: "Bytewise Limited · 3-Month Fellowship Program",
    date: "Mar – Jun 2023",
    note: "Completed a 3-month front-end development internship at Bytewise Limited, building responsive web interfaces and practical frontend engineering skills.",
    image: {
      src: "/images/cert-bytewise.jpg",
      alt: "Bytewise Limited Certificate of Experience for 3-month Front-End Fellowship internship completed June 2023",
      width: 1200,
      height: 920,
    },
  },
  {
    badge: "Completion · Google Developer Student Clubs",
    title: "7-Day Flutter BootCamp",
    organizer: "Google Developer Student Club (GDSC) · NUML, Islamabad",
    date: "Mar 2023",
    note: "Completed a week-long intensive Flutter bootcamp hosted by Google Developer Student Club - NUML (arranged by Humair Shoukat), building cross-platform mobile apps and responsive UI with Flutter.",
    image: {
      src: "/images/cert-flutter-bootcamp.jpg",
      alt: "Certificate of completion for the 7-day Flutter BootCamp by Google Developer Student Club NUML Islamabad",
      width: 800,
      height: 450,
    },
  },
  {
    badge: "Participant · IEEE NEDUET",
    title: "Envision'22 — Web Development Competition",
    organizer: "IEEE Student Branch NEDUET · in collaboration with Folio3 Software & Wavetec",
    date: "Nov 2022",
    note: "Participated in the university-wide web development competition held at NED University (22–25 November 2022).",
    image: {
      src: "/images/cert-envision22.jpg",
      alt: "Certificate of participation in Envision'22 Web Development competition organized by IEEE Student Branch NEDUET with Folio3 and Wavetec",
      width: 800,
      height: 577,
    },
  },
];

export const skillGroups = [
  {
    category: "Languages",
    items: ["Java", "JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    category: "Backend & Databases",
    items: [
      "Spring Boot",
      "Node.js",
      "Express.js",
      "Nest.js",
      "Redis",
      "Oracle DB",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    category: "Frontend & Mobile",
    items: ["Next.js", "React.js", "Knockout.js", "Native Android"],
  },
  {
    category: "Security & Networking",
    items: [
      "Application & API Security",
      "Android App Security",
      "OWASP Top 10",
      "Burp Suite",
      "Wireshark",
      "Nmap",
      "JADX",
      "TCP/IP & DNS",
    ],
  },
  {
    category: "Blockchain & Enterprise",
    items: [
      "OBDX",
      "Oracle WebLogic",
      "Docker",
      "Solidity",
      "Smart Contracts",
      "Hardhat",
      "Ethers.js",
    ],
  },
];
