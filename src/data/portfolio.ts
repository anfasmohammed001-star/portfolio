export const PERSONAL = {
  name: 'Mohammed Anfas',
  shortName: 'Anfas',
  role: 'Full Stack Developer | Software Engineer | AI Enthusiast',
  title: 'Full Stack Developer | Software Engineer | AI Enthusiast',
  location: 'Kerala, India',
  email: 'mohammedanfas012@gmail.com',
  phone: '+91 8921485944',
  whatsapp: 'https://wa.me/918921485944',
  linkedin: 'https://www.linkedin.com/in/mohammed-anfas-j',
  github: 'https://github.com/anfasmohammed001-star',
  objective:
    'I design and build reliable web products, data-aware systems, and AI-assisted experiences with a focus on clean architecture, polished interfaces, and measurable business value.',
  story:
    'My path combines computer application studies, hands-on full stack projects, and real client-facing operations experience. I enjoy translating messy requirements into structured products that are simple to use and practical to maintain.',
};

export const STATS = [
  { label: 'Projects', value: '06+' },
  { label: 'Certifications', value: '03' },
  { label: 'Core Skills', value: '18+' },
  { label: 'Client Ops', value: '01 yr' },
];

export const EDUCATION = [
  {
    level: 'Master of Computer Applications',
    school: 'Nehru College of Management, Bharathiar University',
    year: '2024 - 2026',
    note: 'Advanced computing, software engineering, cloud systems, and AI fundamentals.',
  },
  {
    level: 'Bachelor of Computer Applications',
    school: 'Nehru Arts and Science College',
    year: '2020 - 2023',
    note: 'Programming, databases, web development, and computer science foundations.',
  },
  {
    level: 'Higher Secondary',
    school: 'GHSS Kozhinjampara',
    year: '2020',
    note: 'Built the academic discipline that shaped my technical learning path.',
  },
  {
    level: 'Secondary School',
    school: 'GHSS Kozhinjampara',
    year: '2018',
    note: 'Early foundation in analytical thinking and structured study.',
  },
];

export const EXPERIENCE = [
  {
    title: 'Client Service Executive',
    company: 'Acidus Management Solutions Pvt. Ltd.',
    period: 'Jun 2024 - May 2025',
    summary:
      'Handled client communication, operational documentation, KPI reporting, and cross-team coordination while improving reporting workflows with automation-minded thinking.',
    responsibilities: [
      'Managed end-to-end client communication across active service portfolios.',
      'Resolved support queries with a professional, detail-oriented service approach.',
      'Created KPI reporting workflows to improve management visibility.',
      'Coordinated with internal teams to maintain SLA discipline and delivery quality.',
      'Documented recurring issues and improved handoff clarity between teams.',
    ],
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Frontend',
    summary: 'Interfaces that feel crisp, responsive, and easy to scan.',
    skills: [
      { name: 'React / Next.js', level: 82 },
      { name: 'TypeScript', level: 78 },
      { name: 'Tailwind CSS', level: 86 },
      { name: 'Framer Motion', level: 74 },
    ],
  },
  {
    category: 'Backend',
    summary: 'Practical server logic, APIs, and database-connected systems.',
    skills: [
      { name: 'Python', level: 85 },
      { name: 'PHP', level: 72 },
      { name: 'REST APIs', level: 80 },
      { name: 'Auth / RBAC', level: 76 },
    ],
  },
  {
    category: 'AI / Data',
    summary: 'Automation, analysis, and intelligent product features.',
    skills: [
      { name: 'AI Workflows', level: 76 },
      { name: 'Data Analysis', level: 84 },
      { name: 'Excel Dashboards', level: 90 },
      { name: 'Prompt Systems', level: 78 },
    ],
  },
  {
    category: 'Databases',
    summary: 'Reliable data models, queries, and operational reporting.',
    skills: [
      { name: 'PostgreSQL', level: 80 },
      { name: 'MySQL', level: 78 },
      { name: 'SQL Design', level: 82 },
      { name: 'CDC Concepts', level: 70 },
    ],
  },
  {
    category: 'Cloud',
    summary: 'Deployment-aware architecture and scalable product thinking.',
    skills: [
      { name: 'Cloud Native Basics', level: 74 },
      { name: 'Vercel', level: 80 },
      { name: 'Performance Tuning', level: 76 },
      { name: 'Monitoring Mindset', level: 72 },
    ],
  },
  {
    category: 'Professional',
    summary: 'The communication layer that makes technical work land well.',
    skills: [
      { name: 'Client Communication', level: 95 },
      { name: 'Documentation', level: 90 },
      { name: 'Team Coordination', level: 92 },
      { name: 'Problem Solving', level: 88 },
    ],
  },
];

export const PROJECTS = [
  {
    name: 'PSC-AI',
    fullName: 'AI-Powered Kerala PSC Parallel Question Generator',
    category: 'Generative AI & OCR Pipeline',
    image: '/images/avatar-fallback.png',
    description:
      'An MCA Capstone Project generating concept-matched parallel practice questions from Kerala PSC PDFs. Features multi-lingual vision extraction, quality validation, and dynamic PDF compilation.',
    impact: 'Automates custom exam paper creation with vision OCR, similarity checks, and Noto Sans Malayalam PDF generation.',
    tech: ['Next.js', 'Flask', 'Gemini 2.0 Flash', 'Vision OCR', 'WeasyPrint', 'Python'],
    features: ['Vision OCR parser (pdf2image/Poppler)', 'Embeddings-based similarity checks', 'A4 PDF compilation with WeasyPrint', 'Interactive dashboard with Flask APIs'],
    github: 'https://github.com/anfasmohammed001-star/psc-ai.git',
    demo: 'https://psc-ai.vercel.app',
  },
  {
    name: 'FinSight',
    fullName: 'FinSight - Personal Finance Dashboard',
    category: 'Full Stack Financial Web App',
    image: '/images/avatar-fallback.png',
    description:
      'A personal finance tracker and dashboard that allows users to monitor income, categorize expenses, and extract intelligent rule-based spending insights.',
    impact: 'Enables seamless personal cash flow monitoring with visual charts, transaction logs, and rule-based budget alerts.',
    tech: ['Next.js', 'Express', 'Node.js', 'REST APIs', 'Lucide React', 'Tailwind CSS'],
    features: ['Income & expense categorization', 'Interactive charts & dashboards', 'Intelligent rule-based insights', 'Transaction logging & management'],
    github: 'https://github.com/anfasmohammed001-star/Fintech-Dashboard.git',
    demo: 'https://fintech-dashboard-eight-umber.vercel.app',
  },
  {
    name: 'WBSP',
    fullName: 'Worker Booking & Service Platform',
    category: 'Cloud-Native Marketplace',
    image: '/images/avatar-fallback.png',
    description:
      'A service marketplace concept for connecting customers with skilled workers through role-aware workflows, booking logic, and secure operational data handling.',
    impact: 'Designed for fast service discovery, accountable worker flows, and admin visibility.',
    tech: ['Python', 'PHP', 'PostgreSQL', 'RLS', 'CDC', 'Role-Based Access'],
    features: ['Real-time booking model', 'Worker/customer/admin roles', 'Secure data policies', 'Operational reporting'],
    github: 'https://github.com/anfasmohammed001-star/WBSP.git',
    demo: '#contact',
  },
  {
    name: 'AGRO',
    fullName: 'AGRO - Smart Agriculture Platform',
    category: 'Full Stack & IoT Web App',
    image: '/images/avatar-fallback.png',
    description:
      'An agricultural platform designed to optimize farming operations with crop analytics, weather tracking, and soil moisture monitoring dashboards.',
    impact: 'Provides farmers and consultants with structured, data-driven farming insights.',
    tech: ['React', 'Next.js', 'Python', 'Tailwind CSS', 'SQL'],
    features: ['Crop analytics dashboard', 'Real-time sensor graphs', 'Weather forecast widgets', 'Actionable soil reports'],
    github: 'https://github.com/anfasmohammed001-star/AGRO.git',
    demo: 'https://agro-zeta-tawny.vercel.app',
  },
  {
    name: 'Client Service Reporting System',
    fullName: 'Client Service Reporting System',
    category: 'Analytics Automation',
    image: '/images/avatar-fallback.png',
    description:
      'A reporting workflow for turning recurring client service data into clear monthly KPI views for faster review and better follow-up decisions.',
    impact: 'Reduced manual reporting effort and improved management readability.',
    tech: ['Excel', 'SQL', 'Python', 'Data Cleaning', 'Reporting'],
    features: ['Monthly KPI tracking', 'Data validation', 'Client status summaries', 'Actionable reporting'],
    github: 'https://github.com/anfasmohammed001-star/Client-Service-Reporting-System.git',
    demo: '#contact',
  },
  {
    name: 'AI Portfolio Guide',
    fullName: 'Interactive Portfolio Assistant',
    category: 'AI Experience',
    image: '/images/avatar-fallback.png',
    description:
      'A guided portfolio experience that helps visitors understand background, skills, projects, and contact options through lightweight conversational UX.',
    impact: 'Turns a static portfolio into a more memorable recruiter and client experience.',
    tech: ['Next.js', 'Framer Motion', 'AI UX', 'Content Systems'],
    features: ['Guided Q&A', 'Portfolio knowledge base', 'Smooth interactions', 'Contact routing'],
    github: 'https://github.com/anfasmohammed001-star/portfolio.git',
    demo: 'https://portfolio-gold-kappa-79.vercel.app',
  },
];

export const CERTIFICATIONS = [
  {
    name: 'Python Programming',
    issuer: 'Certified Course',
    year: '2023',
    description: 'Core Python, data structures, procedural programming, and OOP fundamentals.',
  },
  {
    name: 'PHP & MySQL',
    issuer: 'Certified Course',
    year: '2023',
    description: 'Dynamic web application development with PHP backend and relational databases.',
  },
  {
    name: 'Data Analysis with Excel',
    issuer: 'Certified Course',
    year: '2024',
    description: 'Spreadsheet modeling, data cleaning, pivot analysis, and dashboard-style reporting.',
  },
];

export const HIRE_ME_POINTS = [
  { label: 'Product-minded engineering', value: 'Clean interfaces backed by practical systems thinking.' },
  { label: 'Client-ready communication', value: 'Real experience supporting clients and coordinating delivery.' },
  { label: 'Fast learning curve', value: 'Comfortable picking up new tools and applying them with discipline.' },
  { label: 'AI-aware development', value: 'Interested in building useful AI workflows, not empty buzzwords.' },
];

export const CHAT_FAQ = [
  {
    keywords: ['skill', 'skills', 'technology', 'tech', 'language'],
    answer:
      'Mohammed Anfas works across React, Next.js, TypeScript, Python, PHP, SQL, PostgreSQL, MySQL, Excel analytics, and AI-assisted product workflows.',
  },
  {
    keywords: ['project', 'projects', 'work', 'built', 'wbsp', 'psc', 'finance', 'fintech', 'agro'],
    answer:
      'Mohammed Anfas has built several key projects: PSC-AI (an AI-powered Kerala PSC Parallel Question Generator using Gemini 2.0 Flash Vision), FinSight (a full-stack personal finance tracker), WBSP (Worker Booking & Service Platform), and AGRO (Smart Agriculture Platform).',
  },
  {
    keywords: ['education', 'study', 'degree', 'college', 'mca', 'bca'],
    answer:
      'He completed BCA at Nehru Arts and Science College and is pursuing MCA at Nehru College of Management under Bharathiar University from 2024 to 2026.',
  },
  {
    keywords: ['experience', 'job', 'acidus'],
    answer:
      'He worked as a Client Service Executive at Acidus Management Solutions Pvt. Ltd. from June 2024 to May 2025, handling client communication, KPI reporting, and coordination.',
  },
  {
    keywords: ['contact', 'hire', 'email', 'reach'],
    answer:
      'You can reach Mohammed Anfas at mohammedanfas012@gmail.com or connect on LinkedIn at linkedin.com/in/mohammed-anfas-j.',
  },
];
