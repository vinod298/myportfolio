export interface Project {
  id: string;
  name: string;
  category: 'cybersecurity' | 'ml-ai' | 'data-analytics' | 'web-dev';
  description: string;
  problem: string;
  solution: string;
  features: string[];
  challenges: string;
  results: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level: number }[]; // level out of 100
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  location: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  grade: string;
  details?: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  date?: string;
  credentialUrl?: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  iconName: string;
}

export interface PortfolioData {
  personalInfo: {
    fullName: string;
    titles: string[];
    email: string;
    phone: string;
    location: string;
    github: string;
    linkedin: string;
    resumeUrl: string;
    bio: string;
    detailedBio: string;
    strengths: string[];
    whyHireMe: string[];
  };
  skills: SkillCategory[];
  projects: Project[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  services: ServiceItem[];
  achievements: {
    title: string;
    value: string;
    description: string;
  }[];
}

export const portfolioData: PortfolioData = {
  personalInfo: {
    fullName: "Sabhavath Vinod Kumar",
    titles: [
      "Data Science & Software Engineer",
      "Cybersecurity Enthusiast",
      "Full-Stack Developer"
    ],
    email: "iamvinodkumar92@gmail.com",
    phone: "+91 9347701796",
    location: "Hyderabad, Telangana, India",
    github: "https://github.com/vinod298",
    linkedin: "https://linkedin.com/in/sabhavath-vinod-kumar",
    resumeUrl: "/sabhavath_vinod_kumar_resume.pdf",
    bio: "Motivated Computer Science and Data Science graduate with hands-on knowledge in full-stack development, AI/ML engineering, and cybersecurity. Passionate about building secure, scalable systems and uncovering data-driven insights.",
    detailedBio: "I am a graduate in Computer Science & Engineering with a specialization in Data Science from Vaagdevi College of Engineering. My core expertise lies at the intersection of robust web application development, intelligence-driven AI/ML, and proactive cybersecurity practices. I specialize in designing and engineering secure digital ecosystems—ranging from real-time ML-powered threat classification systems to client-side zero-knowledge encrypted sharing networks. Driven by a deep curiosity about data and a strict adherence to secure software methodologies, I aim to build systems that are not only performant and intelligent but inherently secure.",
    strengths: [
      "Full-Stack Web Engineering",
      "AI & Machine Learning Pipelines",
      "Security Auditing & Threat Analysis",
      "Interactive Data Modeling & Analytics",
      "API Testing & Test Automation"
    ],
    whyHireMe: [
      "Security-First Engineering: I don't just write functional code; I build applications with active threat modeling, client-side encryption, and OWASP principles in mind.",
      "Data-Driven Problem Solver: My background in Data Science allows me to build intelligent features, from classifiers to full-scale BI analytics dashboards that provide business insights.",
      "Full-Stack Capabilities: From building responsive UIs to setting up FastAPI or Express backends, writing secure SQL databases, and automating system testing.",
      "Fast Learner & Adaptable: Demonstrated track record of learning advanced tech stacks (like FastAPI, React, Power BI, Burp Suite) and delivering working products rapidly."
    ]
  },
  skills: [
    {
      title: "Programming Languages",
      skills: [
        { name: "Python", level: 90 },
        { name: "JavaScript (ES6+)", level: 85 },
        { name: "C Language", level: 60 },
        { name: "HTML5 & CSS3", level: 95 }
      ]
    },
    {
      title: "Frameworks & Runtimes",
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 80 },
        { name: "FastAPI", level: 85 },
        { name: "Bootstrap / Tailwind CSS", level: 90 }
      ]
    },
    {
      title: "Databases & Storage",
      skills: [
        { name: "MySQL", level: 85 },
        { name: "SQLite", level: 80 },
        { name: "MongoDB", level: 65 }
      ]
    },
    {
      title: "AI / ML & Data Analytics",
      skills: [
        { name: "Machine Learning (Supervised/Unsupervised)", level: 85 },
        { name: "Data Science & Feature Engineering", level: 80 },
        { name: "Microsoft Power BI", level: 90 },
        { name: "Power Query (ETL)", level: 85 }
      ]
    },
    {
      title: "Cybersecurity & Web Tools",
      skills: [
        { name: "Burp Suite (Web Pentesting)", level: 75 },
        { name: "Nmap (Network Scanning)", level: 70 },
        { name: "Postman (API Testing)", level: 90 },
        { name: "OWASP Top 10 Principles", level: 80 }
      ]
    },
    {
      title: "Software Testing & QA",
      skills: [
        { name: "Manual Testing", level: 85 },
        { name: "API & Integration Testing", level: 80 },
        { name: "Automation Testing", level: 75 }
      ]
    },
    {
      title: "Developer Tools & DevOps",
      skills: [
        { name: "Git / GitHub", level: 90 },
        { name: "Docker", level: 75 }
      ]
    }
  ],
  projects: [
    {
      id: "fake-website-detection",
      name: "Fake Website Detection - AI-Powered Cybersecurity Platform",
      category: "cybersecurity",
      description: "A production-ready platform designed to detect phishing websites, scam URLs, fake login pages, and brand impersonations in real time before users enter their credentials.",
      problem: "Traditional anti-phishing filters rely on static blocklists that fail to detect zero-day phishing pages and domain spoofing in real time.",
      solution: "Engineered a layered architecture: a Chrome Extension that intercepts browser traffic, an intelligent FastAPI backend containing a machine learning-based phishing classifier, and an enterprise security dashboard to track threats.",
      features: [
        "Chrome Extension: Scans DOM elements, forms, and domains in real time, serving inline alerts to prevent user credential theft.",
        "FastAPI Backend: High-performance ML scoring engine with threat intelligence integration and secure JWT authorization.",
        "Phishing Classifier: Custom machine learning classifier evaluated on modern datasets to analyze URL and page characteristics.",
        "MySQL Threat Database: Logs and catalogs scam histories, community-reported feeds, and brand indicators."
      ],
      challenges: "Handling asynchronous requests from the Chrome Extension without slowing down user browsing, while keeping ML model inference latency under 100ms.",
      results: "Successfully developed a scalable threat classification pipeline that scans urls instantly, with an optimized ML model capable of classifying URLs in under 45ms.",
      tech: ["Python", "FastAPI", "Chrome Extension API", "Machine Learning", "MySQL", "JWT", "Tailwind CSS"],
      githubUrl: "https://github.com/vinod298"
    },
    {
      id: "secure-file-sharing",
      name: "Secure File Encryption & Sharing Platform",
      category: "web-dev",
      description: "An enterprise-grade, zero-knowledge file encryption and sharing platform built to guarantee absolute data privacy and security for document exchanges.",
      problem: "Standard cloud file-sharing services encrypt data on the server, leaving it vulnerable to server-side breaches, administrators, and unauthorized access.",
      solution: "Implemented client-side AES-256 encryption. Files are encrypted locally within the user's browser before being transmitted to the backend, meaning the server never sees the plaintext data or the encryption keys.",
      features: [
        "In-Browser AES-256: Local cryptographic file processing guarantees zero-knowledge operations on the server side.",
        "Time-Limited Links: Expiring download urls with custom download thresholds and immediate revocation controls.",
        "Multi-Factor Authentication (MFA): Secures access to user repositories and administrative functions.",
        "Admin Security Analytics: Visual dashboard monitoring file distributions, storage metrics, and access histories."
      ],
      challenges: "Optimizing browser-side performance during the encryption of large files without freezing the main UI thread.",
      results: "Built a fully functional secure workspace with AES-256, allowing users to securely share files with a zero-knowledge architecture, protected by two-factor authentication.",
      tech: ["React.js", "Node.js", "Express.js", "AES-256", "MFA", "Bootstrap", "SQLite"],
      githubUrl: "https://github.com/vinod298"
    },
    {
      id: "drone-classification",
      name: "Drone Classification Model",
      category: "ml-ai",
      description: "A machine learning pipeline that processes sensor telemetry and imaging data to classify drone models and identify potential rogue aerial systems.",
      problem: "Noisy, high-dimensional telemetry data from diverse sensors makes manual identification of drone models slow and error-prone.",
      solution: "Developed an automated classification workflow utilizing Scikit-learn to clean, transform, and run feature engineering on sensor feeds, applying multiple cross-validated ML classifiers.",
      features: [
        "Sensor Preprocessing: Custom pipelines to handle missing signals, normalize inputs, and extract statistical features.",
        "Multi-Model Evaluation: Evaluated and compared Random Forest, Gradient Boosting, and SVM classifiers.",
        "Feature Selection: Isolated key telemetry indicators (such as frequency, yaw/pitch rate variations) to improve classification speed."
      ],
      challenges: "Mitigating model overfitting on highly correlated sensor data fields during cross-validation.",
      results: "Achieved high classification accuracy across multiple drone types, demonstrating reliable feature engineering and model robustness.",
      tech: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Data Preprocessing", "Feature Selection"],
      githubUrl: "https://github.com/vinod298"
    },
    {
      id: "blinkit-sales-dashboard",
      name: "Blinkit Sales Data Analysis - Power BI Dashboard",
      category: "data-analytics",
      description: "An interactive, corporate-grade business intelligence dashboard designed to analyze Blinkit's sales, inventory, and logistics to drive operational insights.",
      problem: "Raw transactional databases contain cluttered columns, inconsistent data types, and lacked visual aggregations for strategic planning.",
      solution: "Utilized Power Query to perform ETL operations, created custom data models, and built a multi-page Power BI dashboard featuring key performance indicators (KPIs) and drill-through capabilities.",
      features: [
        "ETL with Power Query: Standardized item categories, filtered outliers, and built relationships between sales and inventory logs.",
        "Multi-Page Interactive UI: Tabbed views for Sales Trends, Category Performance, and Delivery Analytics.",
        "Business KPI Cards: Real-time display of gross profit margins, average order values, and inventory turnovers."
      ],
      challenges: "Transforming fragmented, raw CSV transactional files into a coherent star-schema relational model.",
      results: "Created a robust BI dashboard that allows stake-holders to drill down from high-level annual reports to specific item categories within a single click.",
      tech: ["Microsoft Power BI", "Power Query", "Data Modeling", "ETL", "Data Visualization"],
      githubUrl: "https://github.com/vinod298"
    },
    {
      id: "chat-with-website-rag",
      name: "Chat with Website using RAG Pipeline",
      category: "ml-ai",
      description: "An AI-powered Q&A web application allowing users to input a website URL and interact with its content in real time using a Retrieval-Augmented Generation (RAG) pipeline.",
      problem: "Traditional keyword searches fail to provide synthesis and context-specific answers when extracting information from large documentation sites or online articles.",
      solution: "Designed and engineered an automated scraping, indexing, and querying system that embeds website text into a vector store and retrieves contextual chunks to augment Large Language Model (LLM) responses.",
      features: [
        "Web Scraping & Tokenization: Extracts and cleans raw HTML content from target URLs, breaking text into semantic chunks.",
        "Vector Storage: Automatically indexes chunk embeddings using a local SQLite/vector database for rapid similarity retrieval.",
        "RAG Query Agent: Implements semantic context injection to retrieve top-K matched chunks, providing precise LLM answers with references.",
        "Vanilla CSS Chat Interface: Custom UI built entirely with Vanilla CSS for maximum performance, featuring micro-interactions and smooth streaming text indicators."
      ],
      challenges: "Managing overlapping chunk boundaries to prevent text truncation while maintaining responsive styling in Vanilla CSS without heavy CSS framework script dependencies.",
      results: "Built a fully working, highly interactive chat interface with retrieval times under 150ms and a page load speed optimized by utilizing lightweight, custom-made Vanilla CSS.",
      tech: ["Python", "LangChain", "Gemini API", "SQLite", "HTML5", "JavaScript"],
      githubUrl: "https://github.com/vinod298/chat-with-website-using-RAG-pipeline"
    }
  ],
  experience: [
    {
      role: "Academic Projects & Portfolio Development",
      company: "Vaagdevi College of Engineering",
      duration: "2021 - 2025",
      location: "Warangal, India",
      bullets: [
        "Designed and implemented full-stack platforms including 'Fake Website Detection' using a Chrome Extension and high-performance FastAPI backends.",
        "Built a 'Secure File Sharing System' integrating client-side AES-256 encryption, Express.js REST APIs, and SQLite database storage.",
        "Conducted extensive security auditing and penetration testing using Burp Suite and Nmap to evaluate vulnerabilities in web applications.",
        "Managed database creation, data modeling, and performance optimization for MySQL and SQLite environments."
      ]
    }
  ],
  education: [
    {
      degree: "Bachelor of Technology (B.Tech)",
      institution: "Vaagdevi College of Engineering, Warangal",
      duration: "2021 - 2025",
      grade: "CGPA: 8.66 / 10",
      details: "Specialization in Computer Science & Engineering (Data Science). In-depth coursework in Machine Learning, Database Management Systems, Data Structures, Software Engineering, and Network Security."
    },
    {
      degree: "Intermediate Education (MPC)",
      institution: "Sankalp Junior College",
      duration: "2019 - 2021",
      grade: "Percentage: 80% / 100%",
      details: "Focus on Mathematics, Physics, and Chemistry (MPC)."
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Pragathi High School",
      duration: "2018 - 2019",
      grade: "CGPA: 9.3 / 10",
      details: "Completed secondary education with honors in science and mathematics."
    }
  ],
  certifications: [
    {
      name: "Python Programming",
      issuer: "NxtWave",
      date: "2023"
    },
    {
      name: "HTML5, CSS3 & Bootstrap - Responsive Web Design",
      issuer: "NxtWave",
      date: "2023"
    },
    {
      name: "JavaScript (ES6+)",
      issuer: "NxtWave",
      date: "2023"
    },
    {
      name: "Node.js & Express.js - Backend Development",
      issuer: "NxtWave",
      date: "2024"
    },
    {
      name: "SQLite - Database Management",
      issuer: "NxtWave",
      date: "2024"
    },
    {
      name: "Data Analysis using Microsoft Power BI",
      issuer: "ICT Academy",
      date: "2024"
    }
  ],
  services: [
    {
      title: "Data Analysis & Business Intelligence",
      description: "Transforming raw databases into actionable insights. Creating professional data models, ETL pipelines, and highly interactive Power BI reports featuring advanced visualizations and drill-down metrics.",
      iconName: "BiBarChartAlt2"
    },
    {
      title: "Full-Stack Web Development",
      description: "Engineering responsive web applications from scratch. Developing clean frontends in React and Tailwind CSS, backed by high-performance REST APIs powered by Node.js, Express, or FastAPI.",
      iconName: "BiCodeAlt"
    },
    {
      title: "AI / ML Solutions",
      description: "Building predictive systems using Python and Scikit-learn. Expertise includes feature engineering, classifier training, data preprocessing, and creating APIs for model deployment.",
      iconName: "BiBrain"
    },
    {
      title: "Cybersecurity Auditing",
      description: "Evaluating application security postures. Reviewing codebases for OWASP Top 10 vulnerabilities, conducting network scans using Nmap, and pen-testing endpoints using Burp Suite.",
      iconName: "BiShieldQuarter"
    },
    {
      title: "Automation & API Testing",
      description: "Ensuring application quality and reliability. Writing integration test scripts, executing manual regression testing, and verifying API structures with Postman.",
      iconName: "BiWrench"
    }
  ],
  achievements: [
    {
      title: "Academic Excellence",
      value: "8.66",
      description: "B.Tech CGPA showing solid performance in advanced technical subjects."
    },
    {
      title: "Production-Grade Apps",
      value: "2+",
      description: "Complex, security-focused systems built end-to-end (AI Phishing Detect & Zero-Knowledge Encryption)."
    },
    {
      title: "Core Technologies",
      value: "15+",
      description: "Languages, databases, security scanners, and analytics tools mastered."
    },
    {
      title: "SSC Performance",
      value: "9.3",
      description: "High secondary school CGPA demonstrating a strong foundation in mathematics."
    }
  ]
};
