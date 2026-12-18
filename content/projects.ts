export type ArchitectureNode = {
  id: string;
  label: string;
  kind: 'client' | 'gateway' | 'service' | 'queue' | 'database' | 'ai';
};

export type ArchitectureEdge = {
  from: string;
  to: string;
  label?: string;
};

export type Project = {
  slug: string;
  name: string;
  category: 'Backend' | 'AI' | 'Full Stack' | 'Frontend';
  featured: boolean;
  tagline: string;
  problem: string;
  approach: string;
  features: string[];
  challenges: string[];
  results: string;
  stack: string[];
  repo?: string;
  demo?: string;
  status?: string;
  architecture: {
    nodes: ArchitectureNode[];
    edges: ArchitectureEdge[];
  };
  image?: string;
};

export const projects: Project[] = [
  // =====================================================
  // 1. BANKING MANAGEMENT SYSTEM (IG Bank)
  // =====================================================
  {
    slug: 'banking-system',
    name: 'Secure Banking System',
    category: 'Backend',
    featured: true,

    tagline:
      'IG Bank: a secure, event-driven microservices banking platform built with Java, Spring Boot, Kafka and React.',

    problem:
      'Banking operations need strong authentication, transfers that stay correct when requests run at the same time, protection against duplicate financial operations, and reliable customer notifications.',

    approach:
      'Built a microservices banking platform with Spring Boot, Spring Cloud, an API Gateway and Eureka service discovery. It uses multiple layers of security: JWT, passkey login, OTP validation and HTTPS/TLS. Critical operations are made safe with idempotency keys and pessimistic row-level locking on accounts. When a transfer completes, the Transaction Service publishes an event to Kafka. The Notification Service consumes it, saves the notification and sends an email or SMS.',

    features: [
      '8+ microservices and 25+ REST APIs',
      'Customer dashboard with balance, recent transactions and quick actions',
      'Fund transfers with transaction history',
      'Fixed deposits (Basic, Standard and Premium plans) and recurring deposits',
      'Bank statements with date filtering and PDF download',
      'Debit card view with lock control and card usage summary',
      'Employee dashboard showing customers, accounts, transactions and total balance',
      'Employee KYC verification (Verified / Pending / Rejected)',
      'Customer and account management for employees',
      'JWT authentication and role-based access control',
      'Passkey login and OTP validation',
      'HTTPS/TLS-secured banking operations',
      'Idempotent transfers that prevent duplicate financial operations',
      'Pessimistic account-row locking for concurrent transfers',
      'Kafka event pipeline from the Transaction Service to the Notification Service',
      'Saved notifications with email delivery and Twilio SMS integration',
      'Docker, Jenkins and Kubernetes integration',
    ],

    challenges: [
      'Preventing duplicate debits when requests are retried, by storing idempotency keys for critical banking operations.',
      'Keeping balances consistent under concurrent transfers by locking account rows (SELECT … FOR UPDATE) in a deterministic order to avoid deadlocks.',
      'Fixing a Hibernate/MariaDB locking-query incompatibility by replacing the bulk lock query with per-account locked lookups.',
      'Separating notifications from the transfer flow with Kafka, so a failed email or SMS never rolls back a completed transfer.',
      'Working within Twilio trial-account limits on SMS recipients and message content.',
      'TODO: Add final concurrency integration test results.',
    ],

    results:
      'Delivered a banking platform with 8+ microservices and 25+ REST APIs, separate customer and employee portals, idempotent lock-protected transfers, and an asynchronous Kafka notification pipeline that saves notifications and sends emails.',

    stack: [
      'Java',
      'Spring Boot',
      'Spring Cloud',
      'Spring Security',
      'JPA/Hibernate',
      'MariaDB',
      'Apache Kafka',
      'React',
      'JWT',
      'Twilio',
      'Docker',
      'Jenkins',
      'Kubernetes',
      'SonarQube',
    ],

    repo: 'https://github.com/DikshantInsightaccount/Banking-System',

    image: '/projects/banking-system-preview.png',

    architecture: {
      nodes: [
        { id: 'frontend', label: 'React Frontend', kind: 'client' },
        { id: 'gateway', label: 'API Gateway', kind: 'gateway' },
        { id: 'discovery', label: 'Eureka Service Discovery', kind: 'service' },
        { id: 'auth', label: 'Auth Service (JWT · Passkey · OTP)', kind: 'service' },
        { id: 'banking', label: 'Account & Deposit Services', kind: 'service' },
        { id: 'transaction', label: 'Transaction Service', kind: 'service' },
        { id: 'kafka', label: 'Apache Kafka', kind: 'queue' },
        { id: 'notification', label: 'Notification Service', kind: 'service' },
        { id: 'database', label: 'MariaDB', kind: 'database' },
      ],

      edges: [
        { from: 'frontend', to: 'gateway', label: 'HTTPS/TLS' },
        { from: 'gateway', to: 'discovery', label: 'Service Discovery' },
        { from: 'gateway', to: 'auth', label: 'Authentication' },
        { from: 'gateway', to: 'banking', label: 'REST APIs' },
        { from: 'gateway', to: 'transaction', label: 'Transfers' },
        { from: 'transaction', to: 'database', label: 'Idempotency + Row Locks' },
        { from: 'banking', to: 'database', label: 'JPA/Hibernate' },
        { from: 'transaction', to: 'kafka', label: 'Transfer Completed Event' },
        { from: 'kafka', to: 'notification', label: 'Consume Event' },
        { from: 'notification', to: 'database', label: 'Persist Notification' },
      ],
    },
  },

  // =====================================================
  // 2. PET CLINIC MANAGEMENT SYSTEM (PawCare / PetFriendly)
  // =====================================================
  {
    slug: 'pet-clinic-system',
    name: 'PetFriendly: Pet Clinic Management System',
    category: 'Full Stack',
    featured: true,

    tagline:
      'PawCare: a microservices-based pet healthcare platform with separate portals for pet owners, vets and admins.',

    problem:
      'Pet clinics need one secure system to manage pet records, veterinarians, appointment scheduling, visit history and owner support.',

    approach:
      'Built a full-stack platform with React and Spring Boot microservices, using an API Gateway, Eureka service discovery, and JWT-based authentication with role-based access for owners, vets and admins.',

    features: [
      '6+ microservices for pet, vet, appointment and visit management',
      '25+ REST APIs',
      'Owner dashboard with next appointment, quick actions and recent activity',
      'Pet profile management (add, view and delete pets)',
      'Health records with diagnosis, treatment, prescription and notes',
      'Vet dashboard with today’s patients and visit/prescription entry',
      'Vet working hours and break scheduling',
      'Admin portal for managing vets, owners and appointments',
      'Vet creation with assigned appointment types',
      'Support center with contact form, FAQs and an in-app chat assistant',
      'JWT authentication and role-based access control',
      'API Gateway routing and Eureka service discovery',
    ],

    challenges: [
      'Routing and securing requests across multiple services through a single gateway.',
      'Enforcing different access rules for owner, vet and admin roles.',
      'TODO: Add specific technical challenges and their solutions.',
    ],

    results:
      'Delivered a secure pet clinic platform with 8+ microservices, 25+ REST APIs and separate owner, vet and admin portals.',

    stack: [
      'Java',
      'Spring Boot',
      'Spring Cloud',
      'Eureka',
      'API Gateway',
      'JWT',
      'React',
    ],

    repo: 'https://github.com/DikshantInsightaccount/PetFriendly',

    image: '/projects/petfriendly-preview.png',

    architecture: {
      nodes: [
        { id: 'client', label: 'React Frontend (Owner · Vet · Admin)', kind: 'client' },
        { id: 'gateway', label: 'API Gateway', kind: 'gateway' },
        { id: 'discovery', label: 'Eureka Service Discovery', kind: 'service' },
        { id: 'auth', label: 'Auth Service (JWT · RBAC)', kind: 'service' },
        { id: 'pet', label: 'Pet & Vet Services', kind: 'service' },
        { id: 'appointment', label: 'Appointment & Visit Services', kind: 'service' },
      ],

      edges: [
        { from: 'client', to: 'gateway', label: 'REST' },
        { from: 'gateway', to: 'discovery', label: 'Service Discovery' },
        { from: 'gateway', to: 'auth', label: 'Authentication' },
        { from: 'gateway', to: 'pet', label: 'REST APIs' },
        { from: 'gateway', to: 'appointment', label: 'REST APIs' },
      ],
    },
  },

  // =====================================================
  // 3. EMPLOYEE ONBOARDING SYSTEM
  // =====================================================
  {
    slug: 'ai-onboarding-system',
    name: 'Employee Onboarding Platform',
    category: 'AI',
    featured: true,

    tagline:
      'A workflow-driven, AI-powered employee onboarding platform with phase tracking and an AI assistant.',

    problem:
      'New-hire onboarding spans many steps across HR, IT and security, so it is hard for employees and HR to track progress and know what comes next.',

    approach:
      'Built a Streamlit employee portal that guides each employee through a seven-phase onboarding workflow. It tracks progress and current status, and includes an AI assistant running on the Qwen2.5 model.',

    features: [
      'Employee portal with login by Employee ID',
      'Dashboard with employee profile, current phase and progress bar',
      'Onboarding timeline showing completed and pending phases',
      'Seven-phase workflow: Registration, Document Submission, Identity Verification, IT Provisioning, Policy Acknowledgement, Security Training and Team Onboarding',
      'Task forms for completing each onboarding phase',
      'AI assistant powered by Qwen2.5',
      'System status and active-model indicators',
    ],

    challenges: [
      'Modelling onboarding as ordered phases with clear completed and pending states.',
      'TODO: Document AI assistant implementation and other technical challenges.',
    ],

    results:
      'Built a working onboarding platform that tracks employees through seven phases, with an integrated AI assistant.',

    stack: ['Python', 'Streamlit', 'Qwen2.5', 'LLM'],

    // TODO: Add GitHub repository URL later.

    image: '/projects/employee-onboarding-preview.png',

    architecture: {
      nodes: [
        { id: 'portal', label: 'Streamlit Employee Portal', kind: 'client' },
        { id: 'workflow', label: 'Onboarding Workflow Engine', kind: 'service' },
        { id: 'assistant', label: 'AI Assistant', kind: 'service' },
        { id: 'llm', label: 'Qwen2.5 LLM', kind: 'ai' },
      ],

      edges: [
        { from: 'portal', to: 'workflow', label: 'Phase Tasks' },
        { from: 'portal', to: 'assistant', label: 'Questions' },
        { from: 'assistant', to: 'llm', label: 'Prompt' },
      ],
    },
  },

    // =====================================================
  // 4. AI-POWERED KNOWLEDGE ASSISTANT (HelperAI)
  // =====================================================
  {
    slug: 'ai-knowledge-assistant',
    name: 'AI-Powered Knowledge Assistant',
    category: 'AI',
    featured: true,

    tagline:
      'HelperAI: a fully local RAG assistant for chatting with your PDFs, with answers backed by source pages.',

    problem:
      'Finding specific information across long PDFs means reading or keyword-searching page by page. Hosted LLM tools also raise privacy and connectivity concerns for private documents.',

    approach:
      'Built a Streamlit app that runs entirely on local Ollama models. Uploaded PDFs are loaded with PyPDFLoader, split with a recursive character splitter, embedded with nomic-embed-text and indexed in a FAISS vector store. For each question, the top-k matching chunks are passed with their page numbers into a LangChain LCEL chain (prompt → LLM → output parser). The prompt tells the model to answer only from that context and to say so when the answer is not there. LangSmith tracing is enabled to inspect each run.',

    features: [
      'Upload and index multiple PDFs into a FAISS vector store',
      'Fully local inference and embeddings with Ollama (no external LLM API)',
      'nomic-embed-text embeddings for semantic search',
      'Chat-style Q&A over the indexed documents',
      'Source page numbers listed with every answer',
      'Retrieved source chunks shown for verification',
      'Sidebar listing indexed documents, plus a Clear Chat control',
      'Grounded answers: the model says when information is not in the documents',
      'Temperature 0 for consistent, factual responses',
      'LangSmith tracing for debugging and observability',
    ],

    challenges: [
      'Reducing hallucinations with a strict prompt that limits answers to the retrieved context and gives a fixed reply when the answer is not found.',
      'Making answers verifiable by keeping page metadata through chunking and showing source pages and chunks with each answer.',
      'Handling broad summary questions (for example, "what is this PDF about?"), which top-k similarity search answers less reliably than specific questions.',
      'Running the whole pipeline on local hardware with small models to avoid dependence on network and APIs.',
      'TODO: Add RAG evaluation results (retrieval accuracy, answer quality, response time).',
    ],

    results:
      'Built a working local document-chat assistant whose answers are grounded in the uploaded PDFs and traceable to their source pages. Retrieval accuracy and response times have not yet been formally measured.',

    stack: [
      'Python',
      'LangChain',
      'Ollama',
      'FAISS',
      'Streamlit',
      'nomic-embed-text',
      'LangSmith',
      'RAG',
    ],

    // TODO: Add GitHub repository URL later.

    image: '/projects/ai-knowledge-assistant-preview.png',

    status: 'GitHub repository will be added later.',

    architecture: {
      nodes: [
        { id: 'ui', label: 'Streamlit Chat UI', kind: 'client' },
        { id: 'loader', label: 'PyPDFLoader + Text Splitter', kind: 'service' },
        { id: 'embed', label: 'nomic-embed-text (Ollama)', kind: 'ai' },
        { id: 'faiss', label: 'FAISS Vector Store', kind: 'database' },
        { id: 'chain', label: 'LangChain LCEL Chain', kind: 'service' },
        { id: 'llm', label: 'Ollama Local LLM', kind: 'ai' },
      ],

      edges: [
        { from: 'ui', to: 'loader', label: 'Upload PDFs' },
        { from: 'loader', to: 'embed', label: 'Chunks' },
        { from: 'embed', to: 'faiss', label: 'Vectors' },
        { from: 'ui', to: 'chain', label: 'Question' },
        { from: 'chain', to: 'faiss', label: 'Top-k Retrieval' },
        { from: 'chain', to: 'llm', label: 'Context + Prompt' },
        { from: 'chain', to: 'ui', label: 'Answer + Source Pages' },
      ],
    },
  },

    // =====================================================
  // 5. CSI CBIT CHAPTER WEBSITE
  // =====================================================
  {
    slug: 'csi',
    name: 'CSI CBIT Chapter Website',
    category: 'Frontend',
    featured: true,

    tagline:
      'A multi-page, responsive website for the Computer Society of India (CSI) student branch at CBIT, Hyderabad.',

    problem:
      'The CSI CBIT student chapter needed one public place to present the chapter, publish events and news, show its office bearers and attract new members.',

    approach:
      'Built a multi-page static website with a shared header and navigation (including dropdown menus), deployed on GitHub Pages. The pages cover the chapter introduction, an events timeline, member profiles, a gallery, news and contact, with consistent CSI and CBIT branding.',

    features: [
      'Home page with an image carousel, chapter introduction and calls to action',
      'Upcoming-events slider with dates, timings and venues',
      'About section listing CSI objectives and chapter contacts',
      'Membership section with member, event and alumni counters and six benefit cards',
      'Events timeline with a year filter',
      'About Members page with office-bearer profile cards',
      'Event gallery',
      'Latest News cards with dates and Read More links',
      'Contact section with chapter details and a message form',
      'Navigation with Members Area and Latest Info dropdowns, a notification bell and social links',
      'Hosted on GitHub Pages',
    ],

    challenges: [
      'Keeping the header, navigation and branding consistent across multiple separate pages.',
      'Building the events timeline so events can be filtered by year.',
      'TODO: Add any other implementation challenges.',
    ],

    results:
      'Delivered and deployed a public multi-page website for the CSI CBIT student chapter covering events, members, gallery, news and membership.',

    stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],

    repo: 'https://github.com/dikshant-s/CSI',
    demo: 'https://dikshant-s.github.io/CSI/',

    image: '/projects/csi-preview.png',

    status: 'Live on GitHub Pages.',

    architecture: {
      nodes: [
        { id: 'browser', label: 'Browser', kind: 'client' },
        { id: 'pages', label: 'GitHub Pages (Static Hosting)', kind: 'gateway' },
        { id: 'site', label: 'Multi-page HTML/CSS/JS Site', kind: 'service' },
      ],

      edges: [
        { from: 'browser', to: 'pages', label: 'HTTPS' },
        { from: 'pages', to: 'site', label: 'Serves Pages' },
      ],
    },
  },
];

// =====================================================
// PROJECT LOOKUP
// =====================================================

export const projectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);