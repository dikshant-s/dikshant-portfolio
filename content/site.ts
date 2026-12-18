export const site = {
  name: 'Dikshant Singh',
  role: 'Backend Engineer',
  location: 'Hyderabad, India',
  headline: 'Building secure systems. Designing for scale.',
  intro:
    'I build reliable backend services with Java, Spring Boot and microservices, and bring them to life with thoughtful full-stack experiences.',
  about:
    'I am a backend engineer at Insight Global, working across Java, Spring Boot, distributed applications and AI-assisted workflows. I enjoy understanding systems from the request boundary to the database and making the engineering decisions visible.',
  github: 'https://github.com/dikshant-s',
  linkedIn: '',
  email: '',
  resume: '/resume.pdf',
  updated: '2026-12-14',
  // TODO: Add LinkedIn and public contact email; replace resume.pdf if preferred.
} as const;
export const experience = [
  {
    id: 'ig-fulltime',
    company: 'Insight Global',
    role: 'Backend Engineer (full-time)',
    period: 'After June 2026 – Present',
    description: 'Converted to a full-time position following the internship.',
    bullets: [
      'TODO: Add confirmed full-time start date, responsibilities and outcomes.',
    ],
    stack: ['Java', 'Spring Boot', 'Microservices'],
  },
  {
    id: 'ig-intern',
    company: 'Insight Global',
    role: 'Software Engineer Intern',
    period: 'Jan 2026 – Jun 2026',
    description:
      'Developed AI document intelligence and enterprise backend solutions.',
    bullets: [
      'Built chatbot and document intelligence solutions supporting conversational access to 50+ documents.',
      'Indexed 100+ document chunks and reported context-aware responses under 3 seconds.',
      'Contributed to 25+ API-driven features and secure REST endpoints across application modules.',
      'Applied microservices principles across 8+ services with gateway routing, discovery and RBAC.',
    ],
    stack: ['Java', 'Spring Boot', 'FastAPI', 'SQL', 'RAG'],
  },
] as const;
export const skills = [
  { name: 'Languages', items: ['Java', 'JavaScript', 'Python'] },
  {
    name: 'Backend',
    items: [
      'Spring Boot',
      'Spring Cloud',
      'JPA / Hibernate',
      'REST APIs',
      'FastAPI',
      'Microservices',
    ],
  },
  { name: 'Frontend', items: ['React', 'HTML', 'CSS', 'Bootstrap', 'Node.js'] },
  { name: 'Databases', items: ['SQL', 'Database Design'] },
  { name: 'Messaging', items: ['Kafka'] },
  {
    name: 'Cloud & DevOps',
    items: [
      'AWS (skill)',
      'Docker',
      'Jenkins',
      'Kubernetes',
      'Maven',
      'SonarQube',
    ],
  },
  {
    name: 'AI & Tools',
    items: [
      'RAG',
      'LangChain',
      'LangGraph',
      'Ollama',
      'FAISS',
      'Streamlit',
      'Git',
      'OpenAPI',
    ],
  },
] as const;
export const education = {
  degree: 'B.Tech in Information Technology',
  school: 'Chaitanya Bharathi Institute of Technology',
  period: 'Nov 2022 – May 2026',
  gpa: '8.60 / 10',
};
export const certifications: { title: string; issuer: string; url?: string }[] =
  []; // TODO: add verified credentials.
