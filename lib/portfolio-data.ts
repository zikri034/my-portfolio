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

export type CertificateCategory =
  | 'AI & Agents'
  | 'Data & Cloud'
  | 'Software & Python'
  | 'Campus & General';

export type CertificateItem = {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  category: CertificateCategory;
  image: string;
  pdfUrl: string;
  verifyUrl?: string;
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
      'Applied Python, Azure AI Foundry, Microsoft Fabric pipelines, IBM Granite classification, and QGIS vector mapping.',
    items: ['Python', 'Machine Learning', 'Microsoft Azure', 'QGIS', 'C++'],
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
    id: 'maju-bareng-ai',
    role: 'Maju Bareng AI: AI Productivity & API Integration',
    organization: 'Hacktiv8 Indonesia, Google.org & AVPN',
    period: 'Oct 2026',
    category: 'Technical Programs',
    detail:
      'Completed 10-hour developer track with a final project integrating AI APIs into practical software workflows.',
  },
  {
    id: 'ms-elevate',
    role: 'Microsoft Elevate Training Center Skill Sprint',
    organization: 'Microsoft Indonesia & Dicoding',
    period: 'Sep 2026',
    category: 'Technical Programs',
    detail:
      'Completed 14-hour sprint covering end-to-end Data Science in Microsoft Fabric and Gen AI applications on Microsoft Azure.',
  },
  {
    id: 'ibm-skillsbuild',
    role: 'IBM SkillsBuild University Education: AI Agent for Programming',
    organization: 'IBM SkillsBuild & Hacktiv8 Indonesia',
    period: 'May - Aug 2026',
    category: 'Technical Programs',
    detail:
      'Built an end-to-end AI agent capstone prototype with Langflow and IBM tools, earning a final project score of 90.',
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
    organization: 'HIMASISFO, UPN Veteran Yogyakarta',
    period: '2025 - 2026',
    category: 'Leadership',
    detail:
      'Coordinated external communication agendas across Information Systems student association teams.',
  },
  {
    id: 'advocacy',
    role: 'Advocacy Staff (Departemen ADVOKESMA)',
    organization: 'HIMASISFO, UPN Veteran Yogyakarta',
    period: '2025 - 2026',
    category: 'Leadership',
    detail:
      'Served in Kabinet Gelora Harmoni gathering academic feedback and mediating cohort discussions with faculty.',
  },
  {
    id: 'chair-is',
    role: 'Chairperson of IS Study Program Discussion',
    organization: 'HIMASISFO, UPN Veteran Yogyakarta',
    period: '2025',
    category: 'Leadership',
    detail:
      'Led formal forum sessions addressing curriculum and operational feedback within Information Systems.',
  },
  {
    id: 'chair-inf',
    role: 'Chairperson of Informatics Department Discussion',
    organization: 'HIMASISFO, UPN Veteran Yogyakarta',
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
    id: 'ibm-unleashing-ai-agents',
    title: 'Unleashing the Power of AI Agents',
    issuer: 'IBM SkillsBuild',
    issued: '30 Oct 2026',
    category: 'AI & Agents',
    image: '/Certifications/previews/ibm-unleashing-ai-agents.jpg',
    pdfUrl:
      '/Certifications/Completion%20Certificate%20_%20Unleashing%20the%20Power%20of%20AI%20Agents_SkillsBuild.pdf',
  },
  {
    id: 'ibm-classifying-data-granite',
    title: 'Classifying Data Using IBM Granite',
    issuer: 'IBM SkillsBuild',
    issued: '29 Oct 2026',
    category: 'Data & Cloud',
    image: '/Certifications/previews/ibm-classifying-data-granite.jpg',
    pdfUrl:
      '/Certifications/Completion%20Certificate%20_Classifying%20Data%20Using%20IBM%20Granite_SkillsBuild.pdf',
  },
  {
    id: 'ibm-getting-started-data',
    title: 'Getting Started with Data',
    issuer: 'IBM SkillsBuild',
    issued: '29 Oct 2026',
    category: 'Data & Cloud',
    image: '/Certifications/previews/ibm-getting-started-data.jpg',
    pdfUrl:
      '/Certifications/Completion%20Certificate%20_%20Started%20Data_SkillsBuild.pdf',
  },
  {
    id: 'hacktiv8-maju-bareng-ai',
    title: 'AI Productivity and AI API Integration for Developers',
    issuer: 'Hacktiv8 Indonesia (Maju Bareng AI / Google.org)',
    issued: '27 Oct 2026',
    category: 'AI & Agents',
    image: '/Certifications/previews/hacktiv8-maju-bareng-ai.jpg',
    pdfUrl:
      '/Certifications/1793094350333-447dbba1-c297-4299-b0ac-6d90bf253588.pdf',
  },
  {
    id: 'microsoft-elevate-fabric-azure',
    title: 'Data Science with Microsoft Fabric & Gen AI with Microsoft Azure',
    issuer: 'Microsoft Elevate & Dicoding',
    issued: '30 Sep 2026',
    category: 'Data & Cloud',
    image: '/Certifications/previews/microsoft-elevate-fabric-azure.jpg',
    pdfUrl: '/Certifications/microsoftelevate.pdf',
  },
  {
    id: 'dicoding-azure-genai',
    title: 'Membangun Aplikasi Gen AI dengan Microsoft Azure',
    issuer: 'Dicoding & Microsoft',
    issued: '23 Sep 2026',
    category: 'Data & Cloud',
    image: '/Certifications/previews/dicoding-azure-genai.jpg',
    pdfUrl: '/Certifications/sertifikat_course_azure.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/N9ZO05VG8XG5',
  },
  {
    id: 'dicoding-microsoft-fabric',
    title: 'Belajar Penerapan Data Science dengan Microsoft Fabric',
    issuer: 'Dicoding & Microsoft',
    issued: '19 Sep 2026',
    category: 'Data & Cloud',
    image: '/Certifications/previews/dicoding-microsoft-fabric.jpg',
    pdfUrl: '/Certifications/sertifikat_course_fabric.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/N9ZO0597YXG5',
  },
  {
    id: 'dicoding-python',
    title: 'Memulai Pemrograman dengan Python (60 Hours)',
    issuer: 'Dicoding Indonesia',
    issued: '16 Sep 2026',
    category: 'Software & Python',
    image: '/Certifications/previews/dicoding-python.jpg',
    pdfUrl: '/Certifications/sertifikat_course_python.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/6RPNOW2J5X2M',
  },
  {
    id: 'dicoding-dasar-ai',
    title: 'Belajar Dasar AI',
    issuer: 'Dicoding Indonesia',
    issued: '10 Sep 2026',
    category: 'AI & Agents',
    image: '/Certifications/previews/dicoding-dasar-ai.jpg',
    pdfUrl: '/Certifications/sertifikat_course_dasar-ai.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/MEPJMKD3JP3V',
  },
  {
    id: 'dicoding-prompt-engineering',
    title: 'Prompt Engineering untuk Software Developer',
    issuer: 'Dicoding Indonesia',
    issued: '07 Sep 2026',
    category: 'AI & Agents',
    image: '/Certifications/previews/dicoding-prompt-engineering.jpg',
    pdfUrl:
      '/Certifications/sertifikat_course_753_6021519_070926210402.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/81P2K8NMOXOY',
  },
  {
    id: 'dicoding-financial-literacy',
    title: 'Introduction to Financial Literacy',
    issuer: 'Dicoding (Coding Camp DBS Foundation)',
    issued: '07 Sep 2026',
    category: 'Campus & General',
    image: '/Certifications/previews/dicoding-financial-literacy.jpg',
    pdfUrl: '/Certifications/sertifikat_course_keuangan.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/L4PQW61K4PO1',
  },
  {
    id: 'google-gemini-student',
    title: 'Siswa Tersertifikasi Gemini (Universitas)',
    issuer: 'Google for Education',
    issued: '05 Sep 2026',
    category: 'AI & Agents',
    image: '/Certifications/previews/google-gemini-student.jpg',
    pdfUrl: '/Certifications/Gemini%20Certifications%201.pdf',
  },
  {
    id: 'google-gemini-educator',
    title: 'Pendidik Tersertifikasi Gemini',
    issuer: 'Google for Education',
    issued: '05 Sep 2026',
    category: 'AI & Agents',
    image: '/Certifications/previews/google-gemini-educator.jpg',
    pdfUrl: '/Certifications/Gemini%20Certifications%202.pdf',
  },
  {
    id: 'hacktiv8-ibm-ai-agent',
    title: 'IT: AI Agent for Programming (Certificate of Accomplishment)',
    issuer: 'Hacktiv8 Indonesia & IBM SkillsBuild',
    issued: '10 Aug 2026',
    category: 'AI & Agents',
    image: '/Certifications/previews/hacktiv8-ibm-ai-agent.jpg',
    pdfUrl: '/Certifications/Hacktiv8.pdf',
  },
  {
    id: 'hacktiv8-ibm-transcript',
    title: 'IT: AI Agent for Programming (Student Transcript, Score 90)',
    issuer: 'Hacktiv8 Indonesia & IBM SkillsBuild',
    issued: '10 Aug 2026',
    category: 'AI & Agents',
    image: '/Certifications/previews/hacktiv8-ibm-transcript.jpg',
    pdfUrl: '/Certifications/hacktiv8_2.pdf',
  },
  {
    id: 'ibm-build-ai-agent-badge',
    title: 'Build an AI Agent (Credly Digital Badge)',
    issuer: 'IBM SkillsBuild',
    issued: '13 May 2026',
    category: 'AI & Agents',
    image: '/Certifications/previews/ibm-build-ai-agent-badge.jpg',
    pdfUrl: '/Certifications/BuildanAIAgent_Badge.pdf',
    verifyUrl: 'https://www.credly.com/go/hKsqkfo9',
  },
  {
    id: 'ibm-intelligent-by-design',
    title: 'Intelligent by Design: Build an AI Agent',
    issuer: 'IBM SkillsBuild',
    issued: '13 May 2026',
    category: 'AI & Agents',
    image: '/Certifications/previews/ibm-intelligent-by-design.jpg',
    pdfUrl:
      '/Certifications/Completion%20Certificate_Build%20Your%20AI%20Agent%20_%20SkillsBuild.pdf',
  },
  {
    id: 'ibm-intro-llm',
    title: 'Introduction to Large Language Models',
    issuer: 'IBM SkillsBuild',
    issued: '12 May 2026',
    category: 'AI & Agents',
    image: '/Certifications/previews/ibm-intro-llm.jpg',
    pdfUrl: '/Certifications/Completion%20Certificate%20_%20SkillsBuild.pdf',
  },
  {
    id: 'dibimbing-uiux',
    title: 'UI/UX Strategy & Motion Workshop',
    issuer: 'Dibimbing',
    issued: '30 Apr 2026',
    category: 'Software & Python',
    image: '/Certifications/previews/dibimbing-uiux.jpg',
    pdfUrl: '/Certifications/UIUX%20Webinar%20Certification.pdf',
  },
  {
    id: 'dibimbing-qa',
    title: 'Quality Assurance Online Event',
    issuer: 'Dibimbing',
    issued: '29 Apr 2026',
    category: 'Software & Python',
    image: '/Certifications/previews/dibimbing-qa.jpg',
    pdfUrl: '/Certifications/QA%20Webinar%20Certification.pdf',
  },
  {
    id: 'idn-n8n-ai-assistant',
    title: 'Building an AI Assistant with n8n',
    issuer: 'ID-Networkers',
    issued: '23 Apr 2026',
    category: 'AI & Agents',
    image: '/Certifications/previews/idn-n8n-ai-assistant.jpg',
    pdfUrl:
      '/Certifications/Muhammad%20Zikri%20Rausyan%20Hermawan%20Sertifikat%20Webinar%20IT%20AI%20Automation.pdf',
  },
  {
    id: 'efset-c1-english',
    title: 'EF SET English Certificate (69/100, C1 Advanced)',
    issuer: 'EF SET',
    issued: '19 Apr 2026',
    category: 'Campus & General',
    image: '/Certifications/previews/efset-c1-english.jpg',
    pdfUrl: '/Certifications/EF%20SET%20Certificate%20Zikri.pdf',
    verifyUrl: 'https://cert.efset.org/kn6N9w',
  },
  {
    id: 'dibimbing-dsml',
    title: 'Data Science & Machine Learning Event',
    issuer: 'Dibimbing',
    issued: '17 Apr 2026',
    category: 'Data & Cloud',
    image: '/Certifications/previews/dibimbing-dsml.jpg',
    pdfUrl: '/Certifications/DS%20Webinar%20Certification.pdf',
  },
  {
    id: 'himasisfo-advokesma',
    title: 'Staf Departemen ADVOKESMA (Kabinet Gelora Harmoni)',
    issuer: 'HIMASISFO, UPN Veteran Yogyakarta',
    issued: 'Mar 2026',
    category: 'Campus & General',
    image: '/Certifications/previews/himasisfo-advokesma.jpg',
    pdfUrl: '/Certifications/HIMASISFO%20CERTIFICATE.pdf',
  },
  {
    id: 'himasisfo-pkkbn-fasil',
    title: 'PKKBN-SI 2025 Staff Fasilitator',
    issuer: 'HIMASISFO, UPN Veteran Yogyakarta',
    issued: '13 Aug 2025',
    category: 'Campus & General',
    image: '/Certifications/previews/himasisfo-pkkbn-fasil.jpg',
    pdfUrl: '/Certifications/SERTIF%20FASIL.pdf',
  },
];
