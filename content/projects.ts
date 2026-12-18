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
  // 4. AI-POWERED KNOWLEDGE ASSISTANT
  // =====================================================
  {
    slug: 'ai-knowledge-assistant',
    name: 'AI-Powered Knowledge Assistant',
    category: 'AI',
    featured: true,

    tagline:
      'A local, retrieval-augmented AI assistant for conversational Q&A over PDF documents.',

    problem:
      'Traditional document search forces users to manually dig through information spread across multiple files.',

    approach:
      'A personal capstone project that runs fully locally on Ollama models. It ingests PDFs, creates embeddings, and retrieves relevant chunks through vector search. LangGraph orchestrates the agent workflow to give context-aware answers.',

    features: [
      'Multi-PDF upload, ingestion and indexing',
      'Retrieval-Augmented Generation (RAG)',
      'Embedding-based semantic search',
      'Local LLM inference with Ollama',
      'LangChain and LangGraph agent workflow',
      'Conversational Q&A with session chat history',
      'Streamlit interface',
    ],

    challenges: [
      'Turning unstructured PDFs into searchable chunks.',
      'Retrieving the most relevant context for each question.',
      'Running the full pipeline locally without depending on hosted LLM APIs.',
      'TODO: Add RAG evaluation results (accuracy, retrieval hit rate, response time).',
    ],

    results:
      'Built a local conversational document-retrieval assistant. Retrieval accuracy and response times have not yet been formally measured.',

    stack: ['Python', 'LangChain', 'LangGraph', 'Ollama', 'Vector Database', 'Streamlit', 'RAG'],

    status: 'GitHub repository, screenshots and demo will be added later.',

    architecture: {
      nodes: [
        { id: 'documents', label: 'PDF Documents', kind: 'client' },
        { id: 'ingestion', label: 'Document Ingestion', kind: 'service' },
        { id: 'vector', label: 'Vector Database', kind: 'database' },
        { id: 'interface', label: 'Streamlit Interface', kind: 'client' },
        { id: 'retrieval', label: 'LangGraph RAG Pipeline', kind: 'service' },
        { id: 'llm', label: 'Ollama Local LLM', kind: 'ai' },
      ],

      edges: [
        { from: 'documents', to: 'ingestion', label: 'Chunking' },
        { from: 'ingestion', to: 'vector', label: 'Embeddings' },
        { from: 'interface', to: 'retrieval', label: 'User Query' },
        { from: 'retrieval', to: 'vector', label: 'Similarity Search' },
        { from: 'retrieval', to: 'llm', label: 'Retrieved Context' },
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
    featured: false,

    tagline: 'A multi-page informational website for the CSI CBIT Chapter.',

    problem: 'Present chapter information, members and activities through an accessible website.',

    approach: 'Developed a multi-page informational website using frontend web technologies.',

    features: ['Home page', 'Member information', 'Service details', 'Multi-page navigation'],

    challenges: ['TODO: Add specific implementation challenges.'],

    results: 'Developed an informational website for the CSI CBIT Chapter.',

    stack: ['HTML'],

    repo: 'https://github.com/dikshant-s/CSI',

    architecture: {
      nodes: [],
      edges: [],
    },
  },
];

// =====================================================
// PROJECT LOOKUP
// =====================================================

export const projectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);