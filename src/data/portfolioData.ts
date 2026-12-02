export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  scopeNote: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  focus: string;
}

export interface AchievementItem {
  title: string;
  context: string;
  dateOrTag: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  detail: string;
}

export const PORTFOLIO_PROFILE = {
  heroName: 'Saranya Mani Bala',
  fullName: 'Saranya Mani Bala Dontu',
  headline: 'Aspiring Software Developer | AI & ML Enthusiast | Creative Entrepreneur',
  introduction:
    'Building meaningful digital experiences through technology, creativity and innovation.',
  location: 'Bangalore, India',
  university: 'REVA University',
  degree: 'B.Tech in Computer Science and Engineering (AI & ML)',
  cgpa: '9.33',
  heroImage: '/assets/aistudio/professional_profile_92ee05aa.jpeg',
  heroImageAlt:
    'Professional studio portrait of Saranya Mani Bala Dontu in a black blazer and cream top',
  aboutParagraphs: [
    'I am Saranya Mani Bala Dontu, a B.Tech Computer Science and Engineering student specialising in Artificial Intelligence and Machine Learning at REVA University, Bangalore.',
    'My work sits at the intersection of software development, artificial intelligence, and creative design. Alongside building responsive full-stack web applications, I explore entrepreneurship, visual communication, and content creation—combining technical structure with thoughtful storytelling.',
  ],
  social: {
    linkedin: 'https://www.linkedin.com/in/saranya-mani-bala-dontu-59514430b/',
    github: 'https://github.com/saranya-codes3',
  },
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    category: 'Programming',
    items: ['Python', 'C', 'SQL', 'JavaScript'],
  },
  {
    id: 'frontend',
    category: 'Frontend',
    items: ['HTML', 'CSS', 'React.js', 'TypeScript'],
  },
  {
    id: 'tools',
    category: 'Tools',
    items: ['Git', 'GitHub', 'Vite', 'Supabase'],
  },
  {
    id: 'creative',
    category: 'Creative Skills',
    items: ['Canva', 'Graphic Design', 'Video Editing', 'Digital Marketing'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'admisia',
    title: 'Admisia',
    subtitle: 'Online Admission Management System',
    summary:
      'A web-based admission management application built to organise student admission workflows and structured institutional records using React.js, Supabase, and PostgreSQL.',
    scopeNote:
      'Built with a Vite and React.js frontend connected to Supabase and PostgreSQL for structured data persistence and responsive multi-step administration.',
    technologies: ['React.js', 'JavaScript', 'Supabase', 'PostgreSQL', 'Vite'],
    image: '/src/assets/images/project_admisia_showcase_1796206868356.jpg',
    imageAlt:
      'Admisia online admission management system interface displayed on a laptop on a cream travertine desk',
    liveUrl: 'https://seeaimlb-admisia.vercel.app/',
  },
  {
    id: 'creator-os',
    title: 'CreatorOS',
    subtitle: 'Creator Management Workspace',
    summary:
      'A structured creator management workspace built with React, TypeScript, Tailwind CSS, Vite, and Express to organise creative projects, workflows, and deliverables.',
    scopeNote:
      'Combines a typed React and Tailwind CSS client interface with an Express backend architecture designed for modular creator workflow organisation.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Express'],
    image: '/src/assets/images/project_creatoros_showcase_1796206868988.jpg',
    imageAlt:
      'CreatorOS workspace application shown on a minimalist desktop monitor in a warm sunlit studio',
    githubUrl: 'https://github.com/saranya-codes3/CreatorOS',
  },
  {
    id: 'flight-booking',
    title: 'Responsive Flight Booking Website',
    subtitle: 'Multi-Device Travel Booking Interface',
    summary:
      'A responsive flight search and booking web interface designed with semantic HTML, modern CSS layouts, and interactive JavaScript across desktop, tablet, and mobile viewports.',
    scopeNote:
      'Focused on adaptive layout grids, intuitive booking flow controls, and clean visual hierarchy built purely with core web technologies.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: '/src/assets/images/project_flight_showcase_1796206869529.jpg',
    imageAlt:
      'Responsive Flight Booking Website shown across both a laptop and tablet on a cream stone surface',
    githubUrl: 'https://github.com/saranya-codes3/Responsive-flight-booking',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Marketing Head',
    organization: 'MIMO (Vision Print)',
    focus:
      'Leading marketing initiatives, brand messaging, and digital outreach campaigns to strengthen audience engagement and visual presence.',
  },
  {
    role: 'Graphic Design Intern',
    organization: 'Design & Visual Communications',
    focus:
      'Designing cohesive digital assets, social creatives, and visual layouts aligned with brand guidelines and campaign goals.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Aarambh Hackathon Participant',
    context: 'REVA University',
    dateOrTag: 'November 2026',
  },
  {
    title: 'Lead Campus Ambassador',
    context: 'Sheinverse Campus Ambassador Program, Under 25',
    dateOrTag: 'Campus Leadership',
  },
  {
    title: 'Author of "The Goddess You Forgot You Were"',
    context: 'Published Literary Work',
    dateOrTag: 'Author',
  },
  {
    title: 'Student Club Participation',
    context: 'REVA University',
    dateOrTag: 'Campus Community',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'The Complete Data Structures and Algorithms Course in Python',
    issuer: 'Udemy',
    detail: '46.5 hours',
  },
  {
    title: 'Aarambh Hackathon Certificate of Participation',
    issuer: 'REVA University',
    detail: 'November 2026',
  },
  {
    title: 'Sheinverse Lead Campus Ambassador Certificate of Appreciation',
    issuer: 'Under 25',
    detail: 'Leadership Recognition',
  },
];
