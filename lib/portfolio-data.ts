export type ProjectItem = {
  id: string;
  index: string;
  title: string;
  category: 'Full-Stack' | 'GIS & Data' | 'Game Dev';
  year: string;
  summary: string;
  description: string;
  image_url: string;
  image_alt: string;
  tech_stack: string[];
  github_url?: string;
  demo_url?: string;
};

export type ExperienceItem = {
  id: string;
  role: string;
  organization: string;
  period: string;
  category: 'Leadership' | 'Technical Programs';
  detail: string;
};

export type EducationItem = {
  id: string;
  program: string;
  institution: string;
  period: string;
  status: string;
};

export type CertificateItem = {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  image: string;
};

export type SkillGroup = {
  index: string;
  label: string;
  summary: string;
  items: string[];
};

export const PROFILE = {
  wordmark: 'zikri.',
  fullName: 'Muhammad Zikri Rausyan Hermawan',
  shortName: 'Zikri Rausyan',
  role: 'Full-Stack Web & Machine Learning',
  location: 'Yogyakarta, Indonesia',
  availability: 'AVAILABLE FOR WORK / ID',
  university: 'Information Systems, UPN Veteran Yogyakarta',
  email: 'zikrirausyan@gmail.com',
  github: 'https://github.com/zikri034',
  githubHandle: 'github.com/zikri034',
  linkedin:
    'https://www.linkedin.com/in/muhammad-zikri-rausyan-hermawan-2ba902335/',
  formspreeEndpoint: 'https://formspree.io/f/mrejkdko',
} as const;

export const FALLBACK_PROJECTS: ProjectItem[] = [
  {
    id: '1',
    index: '01',
    title: 'PlayZone Rental Management System',
    category: 'Full-Stack',
    year: '2026',
    summary:
      'Console rental web app for PS4 and PS5 unit availability, reservations, and session tracking.',
    description:
      'Full-stack rental management platform for gaming console services. Built with React, TypeScript, Tailwind CSS, and Supabase to track live unit availability, handle reservations, and separate admin operations from customer views.',
    tech_stack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    image_url: '/pess.png',
    image_alt:
      'PlayZone Rental Management System dashboard showing console availability and reservation controls',
    github_url: 'https://github.com/zikri034/playzone-rental',
    demo_url: 'https://playzone-rental.vercel.app/',
  },
  {
    id: '2',
    index: '02',
    title: 'Bekasi Spatial Facility Mapping',
    category: 'GIS & Data',
    year: '2025',
    summary:
      'QGIS thematic map plotting senior high schools, major mosques, and district boundaries in Bekasi.',
    description:
      'Spatial distribution map created in QGIS for Information Systems coursework at UPN Veteran Yogyakarta. Combines OpenStreetMap basemaps with custom vector layers to map senior high schools, major mosques, rivers, and administrative boundaries across Bekasi Selatan and Rawalumbu.',
    tech_stack: ['QGIS', 'Spatial Analysis', 'OpenStreetMap'],
    image_url: '/gis.png',
    image_alt:
      'QGIS thematic map displaying high schools, mosques, and district boundaries across Bekasi Selatan and Rawalumbu',
  },
  {
    id: '3',
    index: '03',
    title: 'Tetris Game Clone',
    category: 'Game Dev',
    year: '2025',
    summary:
      'Desktop Tetris built from scratch in C++ with Raylib, collision checks, and persistent high scores.',
    description:
      'Classic Tetris recreation written in C++ using Raylib. Implements piece rotation states, grid collision detection, progressive drop-speed scaling, next-piece preview, pause controls, and local high-score persistence.',
    tech_stack: ['C++', 'Raylib', 'Game Dev'],
    image_url: '/tetris.png',
    image_alt:
      'Tetris desktop game window built with C++ and Raylib showing active blocks, speed, next piece, and high score',
    github_url: 'https://github.com/zikri034/tetris-cpp-raylib.git',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    label: 'Full-Stack Web',
    summary:
      'Type-safe React and Next.js interfaces backed by PostgreSQL and Supabase authentication.',
    items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
  },
  {
    index: '02',
    label: 'Data, ML & Spatial',
    summary:
      'Applied classification models, LLM workflow prototyping, and vector mapping with QGIS.',
    items: ['Machine Learning', 'QGIS', 'C++'],
  },
  {
    index: '03',
    label: 'Interface & Prototyping',
    summary:
      'Structured component layouts, interactive Figma flows, and visual communication assets.',
    items: ['Figma', 'Canva'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'upn',
    program: 'B.Sc. in Information Systems',
    institution: 'UPN Veteran Yogyakarta',
    period: '2024 - Present',
    status: 'Active',
  },
  {
    id: 'sman8',
    program: 'Senior High School',
    institution: 'SMAN 8 Kota Bekasi',
    period: '2021 - 2024',
    status: 'Completed',
  },
  {
    id: 'smpn41',
    program: 'Junior High School',
    institution: 'SMPN 41 Kota Bekasi',
    period: '2018 - 2021',
    status: 'Completed',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ibm-skillsbuild',
    role: 'IBM SkillsBuild University Education (IT)',
    organization: 'IBM SkillsBuild & Hacktiv8 Indonesia',
    period: 'May 2026',
    category: 'Technical Programs',
    detail:
      'Completed university IT track covering Large Language Model fundamentals and practical AI agent design.',
  },
  {
    id: 'dibimbing-uiux',
    role: 'UI/UX Strategy & Motion Workshop',
    organization: 'Dibimbing',
    period: 'Apr 2026',
    category: 'Technical Programs',
    detail:
      'Focused on visual hierarchy, interaction communication, and purposeful interface motion.',
  },
  {
    id: 'dibimbing-qa',
    role: 'Quality Assurance Testing Workshop',
    organization: 'Dibimbing',
    period: 'Apr 2026',
    category: 'Technical Programs',
    detail:
      'Examined failure modes in public web systems released without structured QA testing.',
  },
  {
    id: 'idn-n8n',
    role: 'AI Assistant Automation with n8n',
    organization: 'ID-Networkers',
    period: 'Apr 2026',
    category: 'Technical Programs',
    detail:
      'Built workflow-driven AI assistant pipelines using n8n node orchestration.',
  },
  {
    id: 'dibimbing-dsml',
    role: 'Data Science & Machine Learning Session',
    organization: 'Dibimbing',
    period: 'Apr 2026',
    category: 'Technical Programs',
    detail:
      'Practiced tabular classification pipelines and structured GitHub documentation for ML work.',
  },
  {
    id: 'pr-coord',
    role: 'Public Relations Coordinator Meeting',
    organization: 'IS Student Association, UPN Veteran Yogyakarta',
    period: '2025 - 2026',
    category: 'Leadership',
    detail:
      'Coordinated external communication agendas across Information Systems student association teams.',
  },
  {
    id: 'advocacy',
    role: 'Advocacy Staff',
    organization: 'IS Student Association, UPN Veteran Yogyakarta',
    period: '2025 - 2026',
    category: 'Leadership',
    detail:
      'Gathered student academic feedback and mediated discussions between cohorts and faculty.',
  },
  {
    id: 'chair-is',
    role: 'Chairperson of IS Study Program Discussion',
    organization: 'IS Student Association, UPN Veteran Yogyakarta',
    period: '2025',
    category: 'Leadership',
    detail:
      'Led formal forum sessions addressing curriculum and operational feedback within Information Systems.',
  },
  {
    id: 'chair-inf',
    role: 'Chairperson of Informatics Department Discussion',
    organization: 'IS Student Association, UPN Veteran Yogyakarta',
    period: '2025',
    category: 'Leadership',
    detail:
      'Moderated cross-program student discussions at the Informatics department level.',
  },
  {
    id: 'pkkbn',
    role: 'Facilitator for Campus Life Introduction (PKKBN-SI)',
    organization: 'Information Systems, UPN Veteran Yogyakarta',
    period: 'Aug 2025',
    category: 'Leadership',
    detail:
      'Guided incoming Information Systems freshmen through academic onboarding and group sessions.',
  },
  {
    id: 'eksplora',
    role: 'Event Division Staff (EKSPLORA-SI)',
    organization: 'Information Systems, UPN Veteran Yogyakarta',
    period: '2024',
    category: 'Leadership',
    detail:
      'Managed rundowns and stage logistics for the annual Information Systems orientation program.',
  },
  {
    id: 'english-club',
    role: 'Vice President of English Club',
    organization: 'SMAN 8 Kota Bekasi',
    period: '2022 - 2023',
    category: 'Leadership',
    detail:
      'Co-led weekly speaking and debate sessions and coordinated internal club schedules.',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'buildai',
    title: 'Intelligent by Design: Build an AI Agent',
    issuer: 'IBM SkillsBuild',
    issued: '13 May 2026',
    image: '/BUILDAI.png',
  },
  {
    id: 'llm',
    title: 'Introduction to Large Language Models',
    issuer: 'IBM SkillsBuild',
    issued: '12 May 2026',
    image: '/LLM.png',
  },
  {
    id: 'uiux',
    title: 'UI/UX Strategy & Motion Workshop',
    issuer: 'Dibimbing',
    issued: '30 Apr 2026',
    image: '/uiux.png',
  },
  {
    id: 'qa',
    title: 'Quality Assurance Online Event',
    issuer: 'Dibimbing',
    issued: '29 Apr 2026',
    image: '/qa.png',
  },
  {
    id: 'n8n',
    title: 'Building an AI Assistant with n8n',
    issuer: 'ID-Networkers',
    issued: '23 Apr 2026',
    image: '/ai.png',
  },
  {
    id: 'efset',
    title: 'EF SET English Certificate',
    issuer: 'EF SET',
    issued: '19 Apr 2026',
    image: '/efset.png',
  },
  {
    id: 'dsml',
    title: 'Data Science & Machine Learning Event',
    issuer: 'Dibimbing',
    issued: '17 Apr 2026',
    image: '/dscert.png',
  },
  {
    id: 'pkkbn-cert',
    title: 'PKKBN-SI 2025 Facilitator',
    issuer: 'IS Student Association, UPN Veteran Yogyakarta',
    issued: '13 Aug 2025',
    image: '/fasil.png',
  },
];
