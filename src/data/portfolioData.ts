export interface SkillCategory {
  id: string;
  label: string;
  accent: string;
  items: string[];
}

export interface ProjectItem {
  id: 'api-sentinel' | 'employee-management';
  title: string;
  subtitle: string;
  badge: string;
  stack: string[];
  summary: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  repoUrl: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  tag: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
  gpa: string;
  focus: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  category: 'GenAI & LLMs' | 'Cloud & Agents' | 'Programming';
}

export const PROFILE = {
  name: 'Jayanth Sai Mallisetti',
  initials: 'JM',
  headline: 'AI/ML Engineer & Python Backend Developer',
  subheadline:
    'Recent B.Tech graduate in Artificial Intelligence & Machine Learning building reliable REST APIs, database-driven platforms, and applied Generative AI solutions.',
  objective:
    'Recent B.Tech graduate in Artificial Intelligence and Machine Learning with a strong foundation in Python, SQL, and software development. Hands-on experience building projects using Flask, SQLite, REST APIs, HTML, CSS, and JavaScript, including an API Monitoring and Health Analytics Platform and an Employee Management System. Familiar with database management, backend development, and problem-solving. A quick learner with a strong interest in developing practical software solutions and starting a career in the IT industry.',
  location: 'Vijayawada, Andhra Pradesh, India',
  email: 'jayanthsaimallisetti@gmail.com',
  phone: '+91-6300685530',
  availability: 'Open to Software & AI/ML Roles',
  // Update these URLs with your exact profile links when deploying
  links: {
    linkedin: 'https://www.linkedin.com',
    github: 'https://github.com',
  },
  quickStats: [
    { label: 'B.Tech AI/ML GPA', value: '7.8 / 10' },
    { label: 'Internships', value: '2 Roles' },
    { label: 'Certifications', value: '4 Earned' },
    { label: 'Core Stack', value: 'Python · Flask · SQL' },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    accent: 'emerald',
    items: ['Python', 'SQL', 'JavaScript (Basic)'],
  },
  {
    id: 'backend',
    label: 'Backend & Frameworks',
    accent: 'cyan',
    items: ['Flask', 'REST APIs', 'Node.js', 'Express.js'],
  },
  {
    id: 'ai-ml',
    label: 'AI & Machine Learning',
    accent: 'violet',
    items: [
      'Machine Learning',
      'Natural Language Processing (NLP)',
      'Artificial Intelligence',
      'Generative AI',
      'Large Language Models',
    ],
  },
  {
    id: 'database',
    label: 'Databases',
    accent: 'amber',
    items: ['MySQL', 'MongoDB', 'SQLite'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    accent: 'sky',
    items: ['HTML5', 'CSS3'],
  },
  {
    id: 'core',
    label: 'Core CS & Tools',
    accent: 'slate',
    items: [
      'Object-Oriented Programming (OOP)',
      'Data Structures & Algorithms',
      'DBMS',
      'Git',
      'GitHub',
      'VS Code',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'api-sentinel',
    title: 'API Sentinel',
    subtitle: 'API Monitoring & Health Analytics Platform',
    badge: 'Personal Project',
    stack: ['Python', 'Flask', 'REST APIs', 'HTML', 'CSS', 'JavaScript'],
    summary:
      'A web-based API observability platform engineered to track endpoint availability, response latency, uptime metrics, and API incidents in real time.',
    highlights: [
      'Developed a web-based API monitoring platform to track endpoint availability and performance.',
      'Implemented automated API health checks to classify healthy, degraded, and failed endpoints.',
      'Built analytics dashboard views displaying response times, uptime statistics, and API incidents.',
      'Designed an interactive interface to monitor, inspect, and analyze API health trends.',
    ],
    metrics: [
      { label: 'Health States', value: 'Healthy · Degraded · Failed' },
      { label: 'Telemetry', value: 'Latency & Uptime' },
      { label: 'Architecture', value: 'Flask + REST' },
    ],
    repoUrl: 'https://github.com',
  },
  {
    id: 'employee-management',
    title: 'Employee Management System',
    subtitle: 'Full-Stack CRUD & Workforce Analytics App',
    badge: 'Personal Project',
    stack: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    summary:
      'A structured employee directory and management platform powered by Flask REST APIs and SQLite with real-time search, filtering, and department insights.',
    highlights: [
      'Developed an employee management web application using Flask and SQLite.',
      'Implemented REST API operations to create, retrieve, update, and delete employee records.',
      'Built an interactive dashboard displaying employee statistics and department information.',
      'Added employee search, filtering, form validation, and record management features.',
    ],
    metrics: [
      { label: 'API Pattern', value: 'Full REST CRUD' },
      { label: 'Storage', value: 'SQLite RDBMS' },
      { label: 'UX Features', value: 'Search · Filter · Validation' },
    ],
    repoUrl: 'https://github.com',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Generative AI Intern',
    company: 'Codegnan IT Solutions Pvt. Ltd.',
    period: "May '24 — Jul '24",
    location: 'Andhra Pradesh, India',
    tag: 'AI / GenAI Internship',
    highlights: [
      'Completed an internship focused on Generative AI concepts and real-world applications.',
      'Explored fundamental concepts of Artificial Intelligence, Machine Learning, and Generative AI technologies.',
      'Gained practical learning experience using Generative AI tools and techniques for foundational use cases.',
    ],
  },
  {
    role: 'Technical Intern',
    company: 'Efftronics Systems Pvt. Ltd.',
    period: "Dec '22 — Jun '23",
    location: 'Ranchi, Jharkhand, India',
    tag: 'Industrial Systems & Networks',
    highlights: [
      'Assisted with installation and maintenance of data logger systems for real-time monitoring.',
      'Monitored network performance and gained hands-on exposure to system and connectivity troubleshooting.',
      'Developed practical knowledge of industrial systems, technical maintenance, and operational support.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Technology (B.Tech) in Artificial Intelligence & Machine Learning (AI/ML)',
    institution: 'NRI Institute of Technology',
    period: "'23 — '26",
    location: 'Vijayawada, Andhra Pradesh, India',
    gpa: '7.8 / 10',
    focus: 'Artificial Intelligence, Machine Learning, NLP, DBMS, Data Structures & Software Engineering',
  },
  {
    degree: 'Diploma in Electronics and Communication Engineering',
    institution: 'Usha Rama College of Engineering & Technology',
    period: "'20 — '23",
    location: 'Vijayawada, Andhra Pradesh, India',
    gpa: '7.5 / 10',
    focus: 'Embedded Systems, Networking Fundamentals, Hardware-Software Troubleshooting',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Salesforce Certified Agentforce Specialist',
    issuer: 'Salesforce',
    date: "Dec '25",
    category: 'Cloud & Agents',
  },
  {
    title: 'Generative AI for IT: Transforming IT with Generative AI',
    issuer: 'Infosys Springboard',
    date: "Jun '25",
    category: 'GenAI & LLMs',
  },
  {
    title: 'Navigating Large Language Models: Fundamentals and Techniques for Your Use Case',
    issuer: 'SAP',
    date: "Nov '24",
    category: 'GenAI & LLMs',
  },
  {
    title: 'Python Programming',
    issuer: 'Dhaapps',
    date: "Jun '24",
    category: 'Programming',
  },
];
