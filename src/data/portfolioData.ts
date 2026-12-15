export interface QuickLink {
  id: 'github' | 'linkedin' | 'resume';
  label: string;
  url: string;
}

export type ProjectCategory = 'All' | 'C# / .NET' | 'React' | 'Python' | 'Other';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  tagline?: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  techStack: string[];
  description: string;
  architectureHighlights: string;
  liveUrl?: string;
  repoUrl?: string;
  docsUrl?: string;
  accentColor: string;
}

export interface TechSkillGroup {
  id: string;
  category: string;
  description: string;
  skills: string[];
}

export interface WorkExperienceItem {
  id: string;
  company: string;
  shortName: string;
  role: string;
  location: string;
  period: string;
  techStack: string[];
  highlights: {
    title?: string;
    detail: string;
  }[];
}

export interface EducationCertItem {
  id: string;
  title: string;
  issuer: string;
  periodOrDate: string;
  subtitle: string;
  credentialUrl?: string;
}

export const BIRTHDATE_ISO = '2001-08-24';

/**
 * Dynamically calculates JM's age from August 24, 2001 (matching jpysus.github.io).
 */
export function calculateAge(referenceDate: Date = new Date()): number {
  const birthDate = new Date(2001, 7, 24); // Month is 0-indexed: 7 = August
  let age = referenceDate.getFullYear() - birthDate.getFullYear();
  const monthDiff = referenceDate.getMonth() - birthDate.getMonth();
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && referenceDate.getDate() < birthDate.getDate())
  ) {
    age--;
  }
  return age;
}

export const PORTFOLIO_OWNER = {
  fullName: 'John Michael De Borja',
  nickname: 'JM',
  initials: 'JMDB',
  heroHeading: 'JM De Borja',
  heroSubheading: 'full stack developer',
  location: 'Metro Manila, Philippines',
  birthdateDisplay: 'August 24, 2001',
  cellphone: '(+63) 999 170 0870',
  email: 'johnmichaeldb@gmail.com',
  // Set `customAvatarUrl` to a local imported image later if JM wants to swap the illustrated SVG avatar.
  customAvatarUrl: null as string | null,
  quickLinks: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/jpysus',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/johnmichaeldb/',
    },
    {
      id: 'resume',
      label: 'Resume',
      url: 'https://drive.google.com/file/d/1PUevGEdAep4qMH9NnOaHN9ygWbcd_wUR/view',
    },
  ] satisfies QuickLink[],
  aboutParagraphs: [
    "Hey there! I'm John Michael De Borja (or just JM), a developer from Metro Manila, Philippines who kinda likes coding, and squeezing in occasional gaming sessions.",
    'Previously, I worked as a Software Developer at DENR crafting ASP.NET MVC/Core C# and React systems, alongside banking and enterprise experience at Metrobank and Unionbank (under UBX). I graduated with a BS in Computer Science (Cum Laude) from the Technological Institute of the Philippines (2019–2023) and earned the Google Cloud Cybersecurity Certificate on January 26, 2025.',
    'This website is almost entirely made with Gemini! I made it to learn how to do AI-Driven Development w/ multiple agents composing at least a Developer and QA agent. :D',
  ],
  careerGoal:
    'Moving forward, I would like to focus on pursuing developer roles—continuing to sharpen my craft and hoping to grow into a capable senior someday.',
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'C# / .NET',
  'React',
  'Python',
  'Other',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'stray-thoughts',
    title: 'Stray Thoughts',
    tagline: 'A cozy corner of the internet for thoughts big, small, and in-between.',
    categories: ['C# / .NET', 'React'],
    techStack: ['C# ASP.NET Core', 'React', 'MS SQL', 'IIS', 'GitHub Copilot'],
    description:
      'A personal cozy web space designed for capturing, organizing, and browsing everyday thoughts in a calm, responsive interface.',
    architectureHighlights:
      'C# ASP.NET Core Web API backend with MS SQL persistence hosted on IIS, paired with a cozy, responsive React SPA frontend deployed on Vercel.',
    liveUrl: 'https://straythoughts.vercel.app',
    accentColor: '#e07a5f',
  },
  {
    id: 'transpose',
    title: 'Transpose',
    subtitle: 'Thesis Study Output',
    categories: ['Python'],
    techStack: ['Python', 'Flask', 'NLP'],
    description:
      'Thesis study output: "English Sentence to Math Expression Translator Using Natural Language Processing For 7th Grade Students."',
    architectureHighlights:
      'Flask backend running NLP tokenization and rule/syntax parsing to convert English math word problems into algebraic expressions.',
    liveUrl: 'https://transpose.vercel.app/translate',
    repoUrl: 'https://github.com/JPysus/Transpose',
    accentColor: '#3d9970',
  },
  {
    id: 'action-center',
    title: 'Action Center Complaint Management & Monitoring System',
    subtitle: 'DENR Enterprise System',
    categories: ['C# / .NET',],
    techStack: ['C# ASP.NET Core', 'MS SQL', 'Azure', 'IIS'],
    description:
      'End-to-end complaint intake, tracking, and monitoring platform built for the Department of Environment and Natural Resources.',
    architectureHighlights:
      'Built solo from database schema & ASP.NET Core API and Azure/IIS server setup; Go-Live.',
    accentColor: '#4f7cac',
  },
  {
    id: 'denr-accounting-portal',
    title: 'DENR National Capital Accounting Knowledge Portal',
    subtitle: 'DENR Internal Portal',
    categories: ['C# / .NET'],
    techStack: ['C# ASP.NET Core', 'React.js'],
    description:
      'Knowledge and management portal built for DENR National Capital accounting workflows and reference access.',
    architectureHighlights:
      'Built solo from database schema & ASP.NET Core API and Azure/IIS server setup.',
    accentColor: '#6d597a',
  },
  {
    id: 'pcss',
    title: 'Patient Consultation Scheduler System (PCSS)',
    categories: ['Other'],
    techStack: ['PHP', 'MySQL', 'Bootstrap'],
    description:
      'Digital medical appointment scheduling web application designed to streamline patient consultation bookings and admin management.',
    architectureHighlights:
      'Server-rendered PHP application backed by relational MySQL appointment tables and responsive Bootstrap views.',
    repoUrl: 'https://github.com/JPysus/CS32S2-PCSS',
    accentColor: '#2a9d8f',
  },
  {
    id: 'pickrev',
    title: 'PickRev',
    subtitle: 'Machine Learning Study',
    categories: ['Python'],
    techStack: ['Python', 'Machine Learning', 'NLP'],
    description:
      'Research model predicting sentiment (positive, negative, neutral) and emotion from curated online store reviews.',
    architectureHighlights:
      'Supervised text preprocessing and classification pipeline analyzing e-commerce review datasets for polarity and emotional cues.',
    docsUrl:
      'https://drive.google.com/file/d/1odXUSePb-jq-bRXK1oNLKv9XJKl6ANwa/view?usp=drive_link',
    accentColor: '#e9c46a',
  },
  {
    id: 'click-me',
    title: 'Click Me!',
    subtitle: 'Java Desktop Utility',
    categories: ['Other'],
    techStack: ['Java', 'Desktop GUI'],
    description:
      'Desktop utility displaying real-time key-presses and mouse-clicks on screen for demos and tutorials.',
    architectureHighlights:
      'Lightweight Java GUI overlay capturing input events in real time for screen recordings and live walkthroughs.',
    docsUrl:
      'https://drive.google.com/drive/folders/1sb_Om48voeBmOHuavHzs9Bb9IZ_t_quP?usp=drive_link',
    accentColor: '#f4a261',
  },
  {
    id: 'app-dissection',
    title: 'App Dissection',
    subtitle: 'Mobile / Educational',
    categories: ['Other'],
    techStack: ['Mobile', 'Educational'],
    description:
      'Simple educational app teaching curious learners about common components inside a smartphone application.',
    architectureHighlights:
      'Interactive guided breakdown introducing UI building blocks and mobile app anatomy for beginners.',
    docsUrl:
      'https://drive.google.com/drive/folders/14zSxGu2L-I1KhvKGrE74txezxDos5WTc?usp=drive_link',
    accentColor: '#8d99ae',
  },
];

export const TECH_STACK_GROUPS: TechSkillGroup[] = [
  {
    id: 'backend',
    category: 'Backend',
    description: 'APIs, server architecture, and enterprise logic',
    skills: [
      'C#',
      'ASP.NET Core (MVC & Web API)',
      'Python',
      'Flask',
      'PHP',
      'Laravel',
      'VB.NET',
    ],
  },
  {
    id: 'frontend',
    category: 'Frontend',
    description: 'Responsive SPAs, UI systems, and interactive motion',
    skills: [
      'React',
      'HTML5 / CSS3 / JavaScript',
      'TypeScript',
      'Angular',
      'Tailwind CSS',
      'Bootstrap',
      'FlutterFlow',
    ],
  },
  {
    id: 'cloud-ai',
    category: 'Cloud & AI',
    description: 'Deployments, security, and agentic AI tooling',
    skills: [
      'Azure',
      'IIS',
      'Git',
      'Google Cloud Cybersecurity',
      'GitHub Copilot',
      'Antigravity',
      'Gemini',
      'Codex',
      'Self-Hosting Ollama w/ Odysseus (building agents, skills, memory)',
    ],
  },
  {
    id: 'db-platforms',
    category: 'Databases & Platforms',
    description: 'Relational data stores and enterprise low-code suites',
    skills: [
      'Microsoft SQL Server (MS SQL)',
      'MySQL',
      'Appian',
      'Salesforce',
      'OutSystems',
    ],
  },
];

export const WORK_EXPERIENCE: WorkExperienceItem[] = [
  {
    id: 'metrobank',
    company: 'Metropolitan Trust & Bank Company (Metrobank)',
    shortName: 'Metrobank',
    role: 'Programmer Analyst, Assistant Manager',
    location: 'Taguig City',
    period: 'August 2026 - November 2026',
    techStack: ['Enterprise Banking Systems', 'Application Support'],
    highlights: [
      {
        title: 'Core Banking Initiatives',
        detail: '2 Projects: Online Customer Updating and eSavings.',
      },
      {
        title: 'Lead Application Support',
        detail:
          'Acting as subject matter expert and main focal person for tracking project progress and providing guidance to ticket resolution.',
      },
    ],
  },
  {
    id: 'denr',
    company: 'Department of Environment and Natural Resources (DENR)',
    shortName: 'DENR',
    role: 'Software Developer',
    location: 'Quezon City',
    period: 'April 2025 - June 2026',
    techStack: ['C# (ASP.NET Core)', 'Azure', 'IIS', 'MS SQL', 'React.js'],
    highlights: [
      {
        title: 'Action Center Complaint Management and Monitoring System',
        detail:
          'Project Lead / Solo Developer start to completion (db, backend, frontend, server setup); conducted nationwide UAT, prepared for ToT and Go Live.',
      },
      {
        title: 'DENR National Capital Accounting Knowledge Portal',
        detail:
          'Project Lead / Solo Developer; built management modules & main functions; used React.js for UI and mockup project presentation.',
      },
      {
        title: 'DENR Issues Assessment Logging System (DIALS)',
        detail:
          'Import dev, bug fixing, refactoring, & feature adding (Frontend & Backend); conducted UAT.',
      },
      {
        title: 'Other Responsibilities',
        detail:
          'Documentation for 5+ projects, import devs to DIALS/DDAS/ESRS, monitoring outsourced systems (EAMIS), IT Staff for events (Ms. Earth, UAT & Go Live).',
      },
    ],
  },
  {
    id: 'ubx',
    company: 'UBX Philippines Corporation',
    shortName: 'UBX Philippines',
    role: 'Junior Software Engineer',
    location: 'Pasig City',
    period: 'August 2023 - April 2025',
    techStack: [
      'Appian',
      'Salesforce',
      'VB.NET',
      'TypeScript',
      'OutSystems',
      'FlutterFlow',
    ],
    highlights: [
      {
        title: 'Appian',
        detail:
          'International Transactions Reporting System (ITRS) built from scratch for business-side users to cross-reference transaction data; Medallia Integration to internal IAM system.',
      },
      {
        title: 'Macro & Spreadsheet Automation',
        detail:
          'VB.NET Excel discrepancy checker between financial data; TypeScript / Apps Script spreadsheet automation for invoices, reports, and employee tracking.',
      },
      {
        title: 'Salesforce & Low-Code',
        detail:
          'Bug fixing, testing, Apex component modifications, query optimization, MOP creation & execution, OutSystems & FlutterFlow.',
      },
    ],
  },
  {
    id: 'gp-next',
    company: 'GP Next Solutions Inc.',
    shortName: 'GP Next Solutions',
    role: 'Full Stack Developer Intern',
    location: 'Internship',
    period: 'Feb 2023 - May 2023',
    techStack: [
      'Laravel',
      'PHP',
      'MySQL',
      'Livewire',
      'Alpine.js',
      'CoreUI',
      'Bitbucket',
    ],
    highlights: [
      {
        title: 'Internal Web Platform',
        detail:
          'Developed frontend & backend (CRUD, database, Laravel configs, page routing) for internal project website; assisted fellow interns.',
      },
    ],
  },
];

export const EDUCATION_AND_CERTIFICATES: EducationCertItem[] = [
  {
    id: 'tip-bscs',
    title: 'BS Computer Science — Cum Laude',
    issuer: 'Technological Institute of the Philippines',
    periodOrDate: '2019 - 2023',
    subtitle: 'Graduated with Latin honors (Cum Laude)',
  },
  {
    id: 'gcp-cybersecurity',
    title: 'Google Cloud Cybersecurity Certificate',
    issuer: 'Google Cloud / Credly',
    periodOrDate: 'Jan 26, 2025',
    subtitle: 'Verified cloud cybersecurity credential',
    credentialUrl:
      'https://www.credly.com/badges/9f489f8d-76fb-4df8-b461-cafc83c84eaa/public_url',
  },
];
