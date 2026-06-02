// Portfolio content data — Mohammed Anfas

export const PERSONAL = {
  name: 'Mohammed Anfas',
  title: 'MCA Student · Full Stack Developer · AI Enthusiast',
  location: 'Kerala, India',
  email: 'mohammedanfas012@gmail.com',
  phone: '+91 XXXXX XXXXX',
  linkedin: 'https://linkedin.com/in/m-anfas-connect',
  github: 'https://github.com/m-anfas',
  objective:
    'Aspiring Full-Stack Developer passionate about building modern, user-friendly digital solutions that solve real problems. Eager to contribute to innovative organizations through cloud-native development and smart engineering.',
};

export const EDUCATION = [
  {
    level: '10th Grade',
    school: 'GHSS Kozhinjampara',
    year: '2018',
    icon: '🏫',
    color: '#38BDF8',
  },
  {
    level: '12th Grade (Higher Secondary)',
    school: 'GHSS Kozhinjampara',
    year: '2020',
    icon: '📚',
    color: '#8B5CF6',
  },
  {
    level: 'BCA — Bachelor of Computer Applications',
    school: 'Nehru Arts and Science College',
    year: '2020–2023',
    icon: '🎓',
    color: '#38BDF8',
  },
  {
    level: 'MCA — Master of Computer Applications',
    school: 'Nehru College of Management · Bharathiar University',
    year: '2024–2026',
    icon: '⭐',
    color: '#8B5CF6',
  },
];

export const EXPERIENCE = {
  title: 'Client Service Executive',
  company: 'Acidus Management Solutions Pvt. Ltd.',
  period: 'Jun 2024 — May 2025',
  responsibilities: [
    { icon: '💬', label: 'Client Communication', desc: 'Managed end-to-end client relationships across multiple service portfolios.' },
    { icon: '🎯', label: 'Customer Support', desc: 'Resolved client queries professionally, maintaining high satisfaction rates.' },
    { icon: '📊', label: 'Documentation', desc: 'Developed automated reporting scripts reducing manual handling by 40%.' },
    { icon: '🤝', label: 'Relationship Management', desc: 'Coordinated cross-functional teams to ensure strict SLA compliance.' },
    { icon: '📈', label: 'Data Collection & KPIs', desc: 'Created monthly KPI dashboards to support management decision review.' },
  ],
};

export const SKILLS = [
  { name: 'Python', level: 85, icon: '🐍', category: 'Programming' },
  { name: 'SQL', level: 80, icon: '🗄️', category: 'Database' },
  { name: 'PHP & MySQL', level: 70, icon: '🔧', category: 'Web' },
  { name: 'Microsoft Excel', level: 90, icon: '📊', category: 'Analytics' },
  { name: 'PowerPoint', level: 88, icon: '📑', category: 'Presentation' },
  { name: 'Microsoft Word', level: 92, icon: '📝', category: 'Documentation' },
  { name: 'Communication', level: 95, icon: '🗣️', category: 'Soft Skill' },
];

export const PROJECTS = [
  {
    name: 'WBSP — Worker Booking & Service Platform',
    tagline: 'Cloud-native marketplace connecting skilled workers with real-time service requests.',
    category: 'Cloud-Native Architecture',
    description:
      'A high-concurrency marketplace connecting skilled workers with real-time service requests. Built with database Change Data Capture pipelines and row-level security policy sets.',
    features: [
      'Real-time Booking System',
      'PostgreSQL with CDC',
      'Row-Level Security (RLS)',
      'Role-Based Access Control',
      'Cloud-Native Architecture',
      'Sub-100ms geo-location queries',
    ],
    tech: ['Python', 'PostgreSQL', 'PHP', 'CDC', 'RLS'],
    color: '#38BDF8',
    icon: '🏗️',
    github: '#',
    demo: '#',
  },
];

export const CERTIFICATIONS = [
  {
    name: 'Python Programming',
    issuer: 'Certified Course',
    year: '2023',
    icon: '🐍',
    color: '#38BDF8',
    description: 'Core Python programming, data structures, OOP concepts.',
  },
  {
    name: 'PHP & MySQL',
    issuer: 'Certified Course',
    year: '2023',
    icon: '🔧',
    color: '#8B5CF6',
    description: 'Web development with PHP backend and MySQL database integration.',
  },
  {
    name: 'Data Analysis with Excel',
    issuer: 'Certified Course',
    year: '2024',
    icon: '📊',
    color: '#38BDF8',
    description: 'Advanced Excel for data analysis, pivot tables, and visualization.',
  },
];

export const HIRE_ME_POINTS = [
  { icon: '🧩', label: 'Problem Solving', value: 92, desc: 'Break complex problems into elegant solutions.' },
  { icon: '🤝', label: 'Team Collaboration', value: 95, desc: 'Work efficiently in cross-functional teams.' },
  { icon: '⚡', label: 'Quick Learner', value: 98, desc: 'Adapt rapidly to new technologies and challenges.' },
  { icon: '🔄', label: 'Adaptability', value: 90, desc: 'Thrive in dynamic, fast-paced environments.' },
  { icon: '🎯', label: 'Customer Handling', value: 93, desc: 'Client-first mindset from real industry experience.' },
];

export const STATS = [
  { label: 'Projects Completed', value: 5, suffix: '+' },
  { label: 'Certifications', value: 3, suffix: '' },
  { label: 'Skills Mastered', value: 7, suffix: '+' },
  { label: 'Years Learning', value: 3, suffix: '+' },
];

// FAQ for AI Chat Assistant
export const CHAT_FAQ = [
  {
    keywords: ['skill', 'skills', 'know', 'technology', 'tech', 'language'],
    answer: 'I am skilled in Python, SQL, PHP & MySQL, Microsoft Excel, PowerPoint, and Word. I love building with modern web technologies and cloud-native architectures.',
  },
  {
    keywords: ['wbsp', 'project', 'work', 'built', 'build'],
    answer: 'WBSP stands for Worker Booking & Service Platform — a cloud-native marketplace I built to connect skilled workers with real-time service requests using PostgreSQL, CDC, and Row-Level Security.',
  },
  {
    keywords: ['education', 'study', 'degree', 'college', 'university', 'mca', 'bca'],
    answer: 'I completed my BCA from Nehru Arts and Science College and am currently pursuing my MCA from Nehru College of Management under Bharathiar University (2024–2026).',
  },
  {
    keywords: ['experience', 'job', 'work', 'acidus'],
    answer: 'I worked as a Client Service Executive at Acidus Management Solutions Pvt. Ltd. from June 2024 to May 2025, handling client communication, KPI dashboards, and cross-team coordination.',
  },
  {
    keywords: ['contact', 'hire', 'email', 'phone', 'reach', 'connect'],
    answer: 'You can reach me at mohammedanfas012@gmail.com or connect on LinkedIn at m-anfas-connect. I am open to full-time roles, freelance projects, and internship opportunities!',
  },
  {
    keywords: ['location', 'where', 'from', 'india', 'kerala'],
    answer: 'I am based in Kerala, India. I am open to remote work as well as relocating for the right opportunity.',
  },
  {
    keywords: ['certif', 'python', 'excel', 'php'],
    answer: 'I hold certifications in Python Programming, PHP & MySQL, and Data Analysis with Excel — all of which I use actively in my projects.',
  },
];
