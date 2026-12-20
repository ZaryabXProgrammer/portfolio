export const siteConfig = {
  name: "Syed Muhammad Zaryab Haider Naqvi",
  shortName: "Zaryab Naqvi",
  initials: "ZN",
  headline: "Building software. Exploring security.",
  descriptor:
    "Computer Science graduate (NEDUET, 3.795 CGPA) and Software Engineer specializing in enterprise digital banking, Android application security, and secure software systems.",
  location: "Karachi, Pakistan",
  email: "zaryabhaider88@gmail.com",
  github: "https://github.com/ZaryabXProgrammer",
  linkedin: "https://www.linkedin.com/in/zaryab-haider-b13680227/",
  cvPath: "/cv/Syed-Muhammad-Zaryab-Haider-Naqvi-CV.pdf",
  cvFilename: "Syed-Muhammad-Zaryab-Haider-Naqvi-CV.pdf",
  dossierStats: [
    { label: "Academic Standing", value: "B.S. CS, NEDUET · 3.795 / 4.00 (EQF 6)" },
    { label: "Undergraduate Thesis", value: "HIPAA-Aligned Centralized Healthcare Platform" },
    { label: "Industry Role", value: "Software Engineer, Techlogix (OBDX Banking)" },
    { label: "Research Focus", value: "Application, Mobile & Network Security" },
  ],
  highlights: [
    { metric: "3.795 / 4.00", label: "B.S. Computer Science CGPA (132 credits)" },
    { metric: "Android & AppSec", label: "Production banking security & vulnerability auditing" },
    { metric: "2× Runner-Up", label: "Anryton Hackathon & NEDUET WebCode" },
    { metric: "5 Credentials", label: "Google Cybersecurity & Cisco Networking" },
  ],
};

export const aboutSection = {
  paragraphs: [
    "I hold a Bachelor of Science in Computer Science from NED University of Engineering and Technology (NEDUET), graduating with a 3.795/4.00 CGPA, and currently work as a Software Engineer at Techlogix Pakistan on enterprise digital banking web and mobile systems.",
    "Working on production financial software reshaped how I approach engineering. When systems support real-world financial workflows, reliability and security cannot be afterthoughts. Addressing Android application security challenges, auditing enterprise codebases for risk, and improving backend resilience under load showed me firsthand how architectural decisions govern both performance and user trust.",
    "My academic and technical work sits at the intersection of software engineering and cybersecurity—from designing RBAC and encryption controls in my undergraduate healthcare thesis to evaluating machine learning classifiers on imbalanced network intrusion datasets. I am actively expanding this foundation toward graduate-level research in secure software systems, mobile security, and applied network defense.",
  ],
  researchInterests: [
    {
      title: "Mobile & Android Runtime Security",
      detail:
        "Android application security, runtime integrity defenses, mobile threat mitigation, and hardening client-server communication.",
    },
    {
      title: "Application & API Security",
      detail:
        "Threat-aware software architecture, authentication/authorization boundaries, automated vulnerability verification, and defensive remediation.",
    },
    {
      title: "Secure & Privacy-Preserving Systems",
      detail:
        "Designing role-based access control, audit logging, and end-to-end encryption into sensitive healthcare and financial platforms.",
    },
    {
      title: "ML-Assisted Network Intrusion Detection",
      detail:
        "Studying class imbalance and balancing strategies to improve detection recall on rare, high-impact network attacks.",
    },
  ],
};

export const experiences = [
  {
    role: "Software Engineer",
    organization: "Techlogix Pakistan",
    location: "Karachi, Pakistan",
    period: "Dec 2025 — Present",
    type: "Full-time",
    summary:
      "Customizing and maintaining Oracle Banking Digital Experience (OBDX) mobile and web portals for a large-scale enterprise digital banking deployment.",
    contributions: [
      "Strengthened Android application security against banking threats through runtime integrity defenses, mobile threat detection, and hardened client-server transport controls.",
      "Introduced Redis caching for frequently accessed endpoints to reduce database load and improve API responsiveness.",
      "Audited enterprise application codebases for security vulnerabilities, implemented remediations, and shipped security patches to production.",
      "Analyzed production crash telemetry from Google Play Console to isolate root causes and significantly improve mobile stability.",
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
    period: "Sep 2025 — Dec 2025",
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
    period: "May 2024 — Aug 2025",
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
    period: "Mar 2024 — May 2024",
    type: "Lab Role",
    summary:
      "Contributed frontend engineering improvements to the Dastaan.io React application.",
    contributions: [
      "Diagnosed and resolved frontend bugs to improve overall application stability.",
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
      "Many introductory web scanners rely exclusively on surface-level header checks or produce high false-positive rates without verifying whether an issue is actually exploitable.",
    contribution:
      "Designed and implemented a modular Python vulnerability scanner that pairs passive configuration checks with controlled active verification.",
    technicalApproach: [
      "Checks web targets for Cross-Site Scripting (XSS), Cross-Site Request Forgery (CSRF), and SQL Injection (SQLi) vectors.",
      "Performs passive posture analysis covering HTTP security headers, SSL/TLS configuration gaps, and exposed open ports.",
      "Combines passive detection with active testing routines in Python to confirm exploitability in authorized test environments.",
    ],
    challenges:
      "Balancing thorough payload testing against false positives while keeping the scanning logic strictly scoped to authorized targets and educational labs.",
    learned:
      "Deepened practical understanding of how HTTP parsing, missing security headers, and improper input handling create exploitable attack surfaces—and how defensive coding prevents them.",
    gallery: [],
  },
  {
    slug: "carecentral-healthcare-platform",
    title: "CareCentral — Centralized Healthcare Platform",
    category: "Final Year Project (Thesis)",
    year: "2025",
    featured: true,
    summary:
      "B.S. Computer Science thesis at NEDUET unifying patient medical records, remote consultations, e-prescriptions, and HIPAA-aligned security controls.",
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
      "Fragmented paper-based medical records force patients to repeat histories across clinics and hinder timely clinical decisions. CareCentral was built as our NEDUET Final Year Project (supervised by Dr. Shariq Mahmood Khan) to centralize health records in a secure digital workflow.",
    contribution:
      "Co-designed and engineered the platform architecture, separate doctor and patient portals, remote video consultation and e-prescription flows, and core security controls.",
    technicalApproach: [
      "Implemented Role-Based Access Control (RBAC) separating doctor and patient permissions across sensitive health records.",
      "Added audit logging and encryption in transit and at rest, aligned with selected HIPAA security principles.",
      "Built remote consultations, digital e-prescriptions, PMC doctor verification workflows, multilingual (English/Urdu) support, and Swagger API documentation.",
    ],
    challenges:
      "Designing an access model that keeps patient records strictly private while still allowing seamless consultation handoffs and verifiable e-prescriptions.",
    learned:
      "Healthcare software requires privacy-by-design from schema creation onward—retrofitting RBAC, audit trails, and encryption after launch is far riskier and harder.",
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
      "Built to showcase and operate the Sentinel UBX blockchain gaming ecosystem, giving players and ecosystem participants a single interface to connect Web3 wallets, inspect contract details, and explore NFT/gaming assets.",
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
      "In Web3 interfaces, clear transaction context and verifiable contract visibility are essential to user trust and preventing phishing confusion.",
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
    category: "Academic & Security ML",
    year: "2025",
    featured: true,
    summary:
      "Tested Logistic Regression, Random Forest, and XGBoost on the UNSW-NB15 dataset to detect network attacks and see how data balancing helps catch rare threats.",
    repoUrl: "",
    liveUrl: "",
    coverImage: null,
    stack: ["Python", "Scikit-learn", "XGBoost", "UNSW-NB15", "Data Preprocessing"],
    context:
      "Most network traffic is normal, while serious attacks like Shellcode and Worms appear far less often. Because of this imbalance, standard machine learning models often miss rare attacks even when their overall accuracy looks high.",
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
      "In security machine learning, overall accuracy can be misleading—tracking per-attack recall is what actually shows whether a model catches real threats.",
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
      "Integrated Plaid to securely connect user bank accounts and retrieve structured financial data.",
      "Automated calculation of cash flow, EBITDA, and debt ratios alongside AI-extracted document risk scores.",
      "Implemented Stripe subscription billing and gated workspace access.",
    ],
    challenges:
      "Handling sensitive third-party financial tokens and normalizing heterogeneous financial documents into consistent ratio inputs.",
    learned:
      "Strengthened hands-on experience with fintech API security boundaries, webhook verification, and clean data pipelines.",
    gallery: [],
  },
];

export const education = {
  degree: "Bachelor of Science in Computer Science",
  institution: "NED University of Engineering and Technology (NEDUET)",
  location: "Karachi, Pakistan",
  period: "Oct 2021 — Sep 2025",
  cgpa: "3.795 / 4.00",
  credits: "132 Credit Hours (EQF Level 6)",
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
  },
  {
    title: "Play It Safe: Manage Security Risks",
    issuer: "Google",
    date: "Oct 2026",
  },
  {
    title: "Foundations of Cybersecurity",
    issuer: "Google",
    date: "Oct 2026",
  },
  {
    title: "Network Technician Career Path Exam",
    issuer: "Cisco",
    date: "Aug 2026",
  },
  {
    title: "Network Support and Security",
    issuer: "Cisco",
    date: "Aug 2026",
  },
];

export const awards = [
  {
    title: "Runner-up — Anryton Blockchain Hackathon",
    issuer: "Anryton & NIC Karachi",
    date: "2024 / 2025",
    highlight: "2nd Place · PKR 300,000 Prize",
    description:
      "Built a high-volume decentralized Web3 game on the Anryton mainnet supporting concurrent player interactions, placing 2nd overall.",
    image: {
      src: "/images/competition-anryton.jpg",
      alt: "Team receiving the 2nd Place PKR 300,000 prize check at the Anryton Blockchain Hackathon at NIC Karachi",
      width: 1200,
      height: 675,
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
    },
  },
  {
    title: "Achiever of the Month",
    issuer: "Techlogix Pakistan",
    date: "Apr 2026",
    highlight: "Engineering & Security Recognition",
    description:
      "Recognized for shipping production banking features including the transaction statement engine, adding Android native-layer security controls against an emerging screen-mirroring attack, and providing extended onsite support.",
    image: null,
  },
];

export const participation = [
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
