export type ProjectCategory = 'All' | 'Full Stack' | 'AI & ML' | 'Generative AI';

export interface ProjectItem {
  id: string;
  index: string;
  rank: 'S-RANK' | 'A-RANK' | 'B-RANK';
  title: string;
  subtitle: string;
  oneLiner: string;
  problem: string;
  features: string[];
  technologies: string[];
  contribution: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  githubUrl: string;
  secondaryGithubUrl?: { label: string; url: string };
  liveUrl?: string;
  apiDocsUrl?: string;
  imageUrl?: string;
  imageAlt: string;
  statusLabel: string;
  architectureSummary: string[];
}

export interface SkillGroup {
  index: string;
  kanji: string;
  formTitle: string;
  category: string;
  items: string[];
}

export interface ExperienceItem {
  index: string;
  arcLabel: string;
  period: string;
  role: string;
  organization: string;
  type: 'Education' | 'Internship' | 'Leadership' | 'Training';
  summary: string;
  highlights: string[];
  verifiedRepoUrl?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export interface GitHubRepoSummary {
  name: string;
  description: string;
  language: string;
  url: string;
  homepage?: string;
  tag: string;
  updated: string;
}

export interface ContributionDay {
  date: string;
  level: number;
}

export const PROFILE = {
  name: 'Sanjivanee Todakar',
  shortName: 'SANJIVANEE TODAKAR',
  roleLine: 'Aspiring Software Engineer · AI & Data Science · Full-Stack & Generative AI',
  headline: 'Building thoughtful digital experiences through code and intelligent technology.',
  intro:
    "I'm Sanjivanee, an Artificial Intelligence and Data Science student passionate about software engineering, full-stack development, and building practical AI-powered applications.",
  availability: 'Open to Software Engineering & Applied AI Internships · Class of 2027',
  email: 'sanjivanee244@gmail.com',
  location: 'Miraj, Maharashtra',
  githubHandle: 'SANJIVANEE2903',
  githubUrl: 'https://github.com/SANJIVANEE2903',
  githubReposUrl: 'https://github.com/SANJIVANEE2903?tab=repositories',
  linkedinUrl: 'https://www.linkedin.com/in/sanjivanee-todakar-362823293/',
  portraitUrl: '/assets/aistudio/PassportSize_Image_57b0ebb3.jpeg',
  portraitAlt: 'Professional headshot of Sanjivanee Todakar in a navy blazer and white collared shirt',
  resumeUrl: '/assets/aistudio/Sanjivanee_Todakar_Resume_2fa49e63.pdf',
  resumeFileName: 'Sanjivanee_Todakar_Resume.pdf',
  education: {
    degree: 'B.Tech in Artificial Intelligence and Data Science',
    institution: "DKTE Society's Textile and Engineering Institute, Ichalkaranji",
    graduationYear: '2027',
    cgpa: '8.64 / 10',
    period: '2023 – 2027',
    status: 'Final Year Undergraduate',
  },
  aboutParagraphs: [
    "I am a final-year B.Tech student specializing in Artificial Intelligence and Data Science at DKTE Society's Textile and Engineering Institute, Ichalkaranji (CGPA: 8.64/10, graduating 2027). My focus sits at the intersection of software engineering, backend systems, and applied machine learning.",
    'When approaching a product, I start from the concrete user bottleneck—designing clean relational data models, building REST APIs across FastAPI, Spring Boot, ASP.NET Core MVC, and Node.js, and integrating AI capabilities only where they deliver measurable utility.',
    'With a strong foundation in OOP, Data Structures & Algorithms, DBMS, and MVC architecture, I am actively building production-focused full-stack and generative AI software while preparing for software engineering roles.',
  ],
  principles: [
    {
      label: 'Core Focus',
      value: 'Full-stack architecture, REST & WebSocket backends, and applied AI pipelines',
    },
    {
      label: 'Engineering Approach',
      value: 'Understand the problem, design maintainable modules, validate assumptions, iterate cleanly',
    },
    {
      label: 'Foundations & Stack',
      value: 'Java, Python, C#, TypeScript, Spring Boot, FastAPI, React, MySQL, and RAG workflows',
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'deepdetect',
    index: '01',
    rank: 'S-RANK',
    title: 'DeepDetect: Truth Behind The Frame',
    subtitle: 'AI-Based Multimodal Deepfake & Synthetic Media Forensics',
    oneLiner:
      'Detects manipulated images, synthetic speech, and deepfake video using computer vision, OpenCV, spectrograms, and MFCC features.',
    problem:
      'As generative voice cloning and synthetic media become increasingly convincing, users and verification teams need explainable forensic tools to analyze media authenticity.',
    features: [
      'Python and FastAPI backend services analyzing manipulated image, audio, and video content',
      'Computer vision and audio-processing pipelines applying OpenCV, spectral spectrograms, and MFCC feature extraction',
      'Sentinel AI (Voice): CNN-based synthetic speech detection with interactive Wavesurfer.js waveform inspection and PDF reports',
      'TrustLens (TrustAi): Multimodal digital authenticity and biometric presentation attack detection interface',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'OpenCV',
      'Deep Learning',
      'Spectrograms & MFCC',
      'React',
      'TypeScript',
    ],
    contribution:
      'Built the Python/FastAPI forensic analysis pipeline, computer vision and audio-processing workflows (OpenCV, spectrograms, MFCCs), and React/TypeScript forensic UI across the Voice and TrustAi repositories.',
    categories: ['AI & ML', 'Full Stack'],
    githubUrl: 'https://github.com/SANJIVANEE2903/Voice',
    secondaryGithubUrl: {
      label: 'TrustLens Repo',
      url: 'https://github.com/SANJIVANEE2903/TrustAi',
    },
    imageUrl: '/src/assets/images/project_deepdetect_1797351058988.jpg',
    imageAlt:
      'Forensic spectrogram waveform and authenticity verification interface on an ultrawide studio monitor',
    statusLabel: 'Pinned R&D · Multimodal Forensics',
    architectureSummary: [
      'React + TypeScript + Wavesurfer.js UI',
      'Python / FastAPI Forensic Inference API',
      'OpenCV + Spectrogram / MFCC Feature Extraction',
    ],
  },
  {
    id: 'knowledge-quest',
    index: '02',
    rank: 'S-RANK',
    title: 'Knowledge Quest',
    subtitle: 'AI-Assisted Learning & Placement Preparation Platform',
    oneLiner:
      'Converts study documents into structured practice quizzes, mock tests, and gamified learning missions.',
    problem:
      'Students preparing for technical placements often rely on passive PDF reading without structured self-testing or adaptive progress tracking.',
    features: [
      'Student authentication flow with registration, OTP verification, and password reset',
      'PDF ingestion via PyMuPDF with AI question generation using Groq API or LM Studio plus offline demo fallback',
      'Gamified missions, XP progression, mock tests, and learning analytics',
      'Decoupled React + Vite frontend paired with a FastAPI and SQLite REST backend',
    ],
    technologies: ['React', 'Vite', 'FastAPI', 'Python', 'SQLite', 'PyMuPDF', 'Groq API'],
    contribution:
      'Designed and built across both the initial Python/Streamlit prototype (AI-Quest) and the decoupled React + FastAPI production architecture (Knowledge-Quest-React).',
    categories: ['Full Stack', 'Generative AI'],
    githubUrl: 'https://github.com/SANJIVANEE2903/Knowledge-Quest-React',
    secondaryGithubUrl: {
      label: 'Streamlit Prototype',
      url: 'https://github.com/SANJIVANEE2903/AI-Quest',
    },
    liveUrl: 'https://knowledge-quest-frontend.onrender.com/',
    apiDocsUrl: 'https://knowledge-quest-backend.onrender.com/docs',
    imageUrl: '/src/assets/images/project_knowledge_quest_1797351059017.jpg',
    imageAlt: 'Knowledge Quest analytics and quiz dashboard displayed on a matte-black laptop',
    statusLabel: 'Deployed · Live App & API Docs',
    architectureSummary: [
      'React + React Router + Axios SPA',
      'FastAPI + Uvicorn REST Service',
      'PyMuPDF Document Parser -> Groq / LM Studio',
    ],
  },
  {
    id: 'queueless',
    index: '03',
    rank: 'A-RANK',
    title: 'QueueLess',
    subtitle: 'Real-Time Digital Queue Management Platform',
    oneLiner:
      'Replaces physical waiting lines with QR check-ins, live WebSocket token updates, and counter analytics.',
    problem:
      'Physical service queues create crowding, unpredictable wait times, and manual coordination overhead for both visitors and staff.',
    features: [
      'QR-code self check-in and live digital token tracking pushed over WebSockets',
      'Staff counter console for calling, serving, and routing active queue tokens',
      'Explainable wait-time estimation and operational queue analytics',
      'Typed FastAPI + SQLAlchemy 2.0 + Pydantic v2 backend supporting PostgreSQL and SQLite',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'FastAPI',
      'SQLAlchemy',
      'PostgreSQL',
      'WebSockets',
    ],
    contribution:
      'Full-stack implementation covering typed REST/WebSocket APIs, Alembic database migrations, JWT authentication, and responsive client/staff dashboards.',
    categories: ['Full Stack'],
    githubUrl: 'https://github.com/SANJIVANEE2903/QueueLess',
    imageUrl: '/src/assets/images/project_queueless_1797351059194.jpg',
    imageAlt: 'QueueLess QR check-in and live digital token screen on a minimalist tablet',
    statusLabel: 'Full-Stack System · WebSockets',
    architectureSummary: [
      'React + TanStack Query + QR Check-in',
      'FastAPI + WebSocket Token Broadcaster',
      'SQLAlchemy + Alembic + PostgreSQL / SQLite',
    ],
  },
  {
    id: 'genai-rag-chatbot',
    index: '04',
    rank: 'A-RANK',
    title: 'Generative AI & Agentic RAG Chatbot',
    subtitle: 'Retrieval-Augmented Generation & Conversational AI',
    oneLiner:
      'Document-grounded RAG chatbot combining LangChain, ChromaDB, web scraping, and an interactive Streamlit interface.',
    problem:
      'Standard language models lack access to private or live domain documents without grounded semantic retrieval and structured NLP pipelines.',
    features: [
      'Chatbot built using LLMs, RAG, LangChain, and REST APIs for real-time automated responses',
      'Interactive Streamlit interface integrating web scraping and NLP pipelines for improved retrieval usability',
      'PDF ingestion and chunking with HuggingFace all-MiniLM-L6-v2 embeddings persisted in ChromaDB',
      'Agentic query routing (`Agentic_Rag_Assignment`) for structured document QA',
    ],
    technologies: ['Python', 'LangChain', 'ChromaDB', 'HuggingFace', 'Streamlit', 'REST APIs'],
    contribution:
      'Developed the RAG chatbot, web scraping/NLP retrieval pipelines, and Streamlit interface during the Generative AI internship at CDAC (Sunbeam Infotech).',
    categories: ['Generative AI', 'AI & ML'],
    githubUrl: 'https://github.com/SANJIVANEE2903/Sunbeam_95000',
    secondaryGithubUrl: {
      label: 'Extended GenAI Repo',
      url: 'https://github.com/SANJIVANEE2903/IIT-GENAI-08-95000-new',
    },
    imageUrl: '/src/assets/images/project_genai_rag_1797351060711.jpg',
    imageAlt: 'Architectural glass blocks and knowledge retrieval diagrams representing RAG architecture',
    statusLabel: 'GenAI Internship · RAG Pipeline',
    architectureSummary: [
      'Web Scraping & PyPDFLoader -> Sentence-Transformers',
      'Persistent ChromaDB Vector Store',
      'LangChain RAG Loop -> Streamlit UI',
    ],
  },
  {
    id: 'bloodbank',
    index: '05',
    rank: 'B-RANK',
    title: 'BloodBank Ecosystem — LifeLink AI & RaktSetu',
    subtitle: 'Emergency Hospital & Blood Inventory Coordination',
    oneLiner:
      'Component-level blood bank inventory, 60-minute SOS reservation locks, and demand forecasting.',
    problem:
      'Emergency blood requests suffer from fragmented inventory visibility across hospitals and delays in locking compatible blood units.',
    features: [
      '8 role-based coordination portals for donors, hospitals, blood banks, and logistics',
      '60-minute SOS reservation locks to prevent double allocation during emergencies',
      'Cold-chain transport tracking and component-level unit availability',
      'Machine learning demand forecasting and anomaly checks built with scikit-learn',
    ],
    technologies: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'FastAPI',
      'SQLAlchemy',
      'scikit-learn',
      'Supabase',
    ],
    contribution:
      'Co-engineered the multi-module emergency workflow uniting Next.js App Router interfaces with a FastAPI and Supabase backend.',
    categories: ['Full Stack', 'AI & ML'],
    githubUrl: 'https://github.com/SANJIVANEE2903/BloodBank',
    imageAlt: 'BloodBank Ecosystem architecture diagram',
    statusLabel: 'Healthcare System · Next.js + FastAPI',
    architectureSummary: [
      'Next.js App Router (8 Role Portals)',
      'FastAPI + scikit-learn Demand & Risk Engine',
      'Supabase Relational Store & SOS Locks',
    ],
  },
  {
    id: 'tourguardian',
    index: '06',
    rank: 'B-RANK',
    title: 'TourGuardian',
    subtitle: 'Smart Travel Safety & Assistance Platform',
    oneLiner:
      'Full-stack trip safety companion with live location tracking, SOS alerts, and risk assessment.',
    problem:
      'Travelers navigating unfamiliar regions need centralized itinerary awareness, rapid SOS escalation, and context-aware safety guidance.',
    features: [
      'JWT-authenticated trip planning, live location check-ins, and one-tap SOS alerting',
      'Modular rule-based risk assessment engine and offline-ready safety chatbot',
      'Dedicated admin monitoring dashboard backed by a normalized MySQL schema',
      'Clean separation of Express controllers, middleware, and React/Vite client',
    ],
    technologies: ['React', 'Vite', 'Node.js', 'Express', 'MySQL', 'JWT', 'Tailwind CSS'],
    contribution:
      'Built the Express + MySQL REST backend, SQL schema, risk-scoring utility modules, and React frontend.',
    categories: ['Full Stack', 'AI & ML'],
    githubUrl: 'https://github.com/SANJIVANEE2903/tourguardian',
    imageAlt: 'TourGuardian system architecture diagram',
    statusLabel: 'Full-Stack · Node.js + MySQL',
    architectureSummary: [
      'React + Vite + Axios Auth Context',
      'Express REST Controllers + JWT Middleware',
      'MySQL Relational Schema + Risk Engine',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    kanji: '壱',
    formTitle: 'First Form',
    category: 'Programming',
    items: ['Java', 'Python', 'C#', 'SQL', 'JavaScript', 'TypeScript'],
  },
  {
    index: '02',
    kanji: '弐',
    formTitle: 'Second Form',
    category: 'Frontend',
    items: ['React', 'Next.js', 'Vite', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    index: '03',
    kanji: '参',
    formTitle: 'Third Form',
    category: 'Backend',
    items: [
      'ASP.NET Core MVC',
      '.NET Framework',
      'Spring Boot',
      'Spring Data JPA',
      'FastAPI',
      'Node.js',
      'REST APIs',
    ],
  },
  {
    index: '04',
    kanji: '肆',
    formTitle: 'Fourth Form',
    category: 'Databases',
    items: [
      'MySQL',
      'PostgreSQL',
      'SQL Server Fundamentals',
      'SQLite',
      'Firebase',
      'Supabase',
      'ChromaDB',
    ],
  },
  {
    index: '05',
    kanji: '伍',
    formTitle: 'Fifth Form',
    category: 'AI, Core & Tools',
    items: [
      'OOP & MVC',
      'Data Structures & Algorithms',
      'DBMS & OS',
      'TensorFlow',
      'OpenCV',
      'LangChain & RAG',
      'Git & GitHub',
      'Docker',
      'Swagger',
    ],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    index: '01',
    arcLabel: 'Arc 01 · Foundation',
    period: '2023 – Expected 2027 · CGPA: 8.64 / 10',
    role: 'B.Tech, Artificial Intelligence and Data Science',
    organization: "DKTE Society's Textile and Engineering Institute, Ichalkaranji",
    type: 'Education',
    summary:
      'Undergraduate engineering degree grounded in OOP, Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, and applied machine learning.',
    highlights: [
      'Current CGPA: 8.64 / 10 (Expected graduation 2027)',
      'Prior schooling: 12th Science (73.17%, Vidya Mandir Prashala, Miraj) · 10th (89.90%, Jubilee English Girls School, Miraj)',
    ],
  },
  {
    index: '02',
    arcLabel: 'Arc 02 · Applied AI',
    period: 'December 2025 – January 2026',
    role: 'Generative AI Intern',
    organization: 'CDAC (Sunbeam Infotech)',
    type: 'Internship',
    summary:
      'Built conversational AI and Retrieval-Augmented Generation (RAG) workflows integrating LLMs, vector stores, web scraping, and REST APIs.',
    highlights: [
      'Developed a chatbot using LLMs, RAG, LangChain, and REST APIs to automate user interactions and provide real-time responses',
      'Built an interactive Streamlit interface integrating web scraping and NLP pipelines for improved information retrieval and usability',
    ],
    verifiedRepoUrl: 'https://github.com/SANJIVANEE2903/Sunbeam_95000',
  },
  {
    index: '03',
    arcLabel: 'Arc 03 · Leadership',
    period: 'August 2025 – August 2026',
    role: 'Data Manager',
    organization: 'DSSA Club (Data Science Student Association), DKTE',
    type: 'Leadership',
    summary:
      'Managed operational data workflows and member coordination across departmental student association initiatives.',
    highlights: [
      'Managed 400+ records for a 15-member student team using spreadsheets and structured form responses',
      'Collaborated with team members to maintain accurate data and support student activities and events',
    ],
  },
  {
    index: '04',
    arcLabel: 'Arc 04 · Mastery',
    period: 'Continuous Learning',
    role: 'Certifications & Hackathon Labs',
    organization: 'AWS Academy · HackerRank · HackOutsav’26',
    type: 'Training',
    summary:
      'Industry credentials and competitive problem-solving paired with applied DevOps and MLOps practice repositories.',
    highlights: [
      'AWS Academy Graduate – Data Engineering (2026) and SQL (Basic) – HackerRank (October 2025)',
      'Participant – HackOutsav’26 Hackathon, Team NightFury (2026)',
    ],
    verifiedRepoUrl: 'https://github.com/SANJIVANEE2903/GitHub-Lab-Practice',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'AWS Academy Graduate – Data Engineering',
    issuer: 'AWS Academy',
    year: '2026',
  },
  {
    title: 'SQL (Basic)',
    issuer: 'HackerRank',
    year: 'October 2025',
  },
  {
    title: "Participant – HackOutsav'26 Hackathon (Team NightFury)",
    issuer: "HackOutsav'26",
    year: '2026',
  },
];

export const SELECTED_REPOSITORIES: GitHubRepoSummary[] = [
  {
    name: 'Voice',
    description:
      'Sentinel AI: Forensic Audio Laboratory detecting synthetic speech via spectral analysis and CNNs.',
    language: 'TypeScript',
    url: 'https://github.com/SANJIVANEE2903/Voice',
    tag: 'Pinned · Forensic AI',
    updated: '2026',
  },
  {
    name: 'Knowledge-Quest-React',
    description: 'React + FastAPI AI-assisted gamified learning and placement preparation platform.',
    language: 'JavaScript',
    url: 'https://github.com/SANJIVANEE2903/Knowledge-Quest-React',
    homepage: 'https://knowledge-quest-frontend.onrender.com/',
    tag: 'Deployed · Full Stack',
    updated: '2026',
  },
  {
    name: 'QueueLess',
    description: 'QR-based digital queue management platform with WebSockets, FastAPI, and SQLAlchemy.',
    language: 'Python',
    url: 'https://github.com/SANJIVANEE2903/QueueLess',
    tag: 'Full Stack · Real-Time',
    updated: '2026',
  },
  {
    name: 'Try_in',
    description: 'RepoForge — AI-powered GitHub repository manager with Next.js frontend and FastAPI backend.',
    language: 'TypeScript',
    url: 'https://github.com/SANJIVANEE2903/Try_in',
    homepage: 'https://try-in-frontend.vercel.app',
    tag: 'Deployed · GenAI Tooling',
    updated: '2026',
  },
  {
    name: 'BloodBank',
    description:
      'LifeLink AI & RaktSetu emergency blood coordination platform with 60-minute SOS reservation locks.',
    language: 'TypeScript',
    url: 'https://github.com/SANJIVANEE2903/BloodBank',
    tag: 'Healthcare · Full Stack',
    updated: '2026',
  },
  {
    name: 'SmartFeedback-AI',
    description:
      'NLP & ML pipeline analyzing student feedback for sentiment, TF-IDF keywords, and topic summaries.',
    language: 'Python',
    url: 'https://github.com/SANJIVANEE2903/SmartFeedback-AI',
    tag: 'NLP · Machine Learning',
    updated: '2026',
  },
];
