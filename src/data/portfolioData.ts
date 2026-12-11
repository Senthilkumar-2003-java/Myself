export interface PersonalInfo {
  name: string;
  nameFirst: string;
  nameLast: string;
  location: string;
  email: string;
  phone: string;
  phoneDisplay: string;
  targetRole: string;
  heroDescription: string;
  summary: string;
  resumeUrl: string;
  githubUrl: string;
  linkedinUrl: string;
}

export interface StatItem {
  value: string;
  label: string;
  iconType: 'code' | 'users' | 'graduation' | 'heart';
  color: string;
}

export interface FloatingCard {
  id: string;
  title: string;
  subtitle: string;
  iconType: 'ai' | 'code' | 'mobile' | 'cloud';
  position: string;
  iconColor: string;
  iconBg: string;
}

export interface ExpertiseCard {
  id: string;
  title: string;
  description: string;
  icon: 'globe' | 'smartphone' | 'cpu' | 'server' | 'credit-card' | 'cloud';
  color: string;
  bg: string;
}

export interface SkillItem {
  name: string;
  category: string;
  color: string;
  iconName: string;
  image: string;
}

export interface ExperienceItem {
  step: string;
  company: string;
  logo: string;
  role: string;
  duration: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  tags: string[];
  image: string;
  description: string;
  techStack: string[];
  demoUrl: string | null;
  githubUrl: string | null;
}

export interface EducationItem {
  degree: string;
  title: string;
  status: string;
  period: string;
  description: string;
  highlights: string[];
}

export const personalInfo: PersonalInfo = {
  name: "SENTHILKUMAR",
  nameFirst: "SENTHIL",
  nameLast: "KUMAR",
  location: "Salem, Tamil Nadu",
  email: "senthilson2003@gmail.com",
  phone: "+916385257541",
  phoneDisplay: "+91 63852 57541",
  targetRole: "Full Stack Developer + AI Engineer + Cloud Engineer",
  heroDescription: "I build modern web and mobile applications with AI integration. Passionate about creating scalable, real-world solutions using modern technologies.",
  summary: "Full Stack Developer with experience in web application development, backend development, database management, mobile application development, and AI engineering. Skilled in building web applications using React.js, Node.js, Python, Java, Django, Spring Boot, and Laravel. Familiar with Flutter mobile application development, Large Language Model APIs, Retrieval-Augmented Generation, and local AI development using Ollama. Knowledge of payment gateway integration using Razorpay and Cashfree, along with version control, hosting, and application deployment. Interested in developing scalable software solutions and integrating AI capabilities into real-world applications.",
  resumeUrl: "/SENTHILKUMAR S - Full Stack AI Engineer.pdf",
  githubUrl: "https://github.com/Senthilkumar-2003-java",
  linkedinUrl: "https://www.linkedin.com/in/senthilkumar280503/",
};

export const stats: StatItem[] = [
  { value: "1+", label: "Years Experience", iconType: "code", color: "#6C4CCF" },
  { value: "12+", label: "Projects Completed", iconType: "users", color: "#6C4CCF" },
  { value: "2", label: "Degrees Completed", iconType: "graduation", color: "#6C4CCF" },
  { value: "100%", label: "Passion for Development", iconType: "heart", color: "#6C4CCF" }
];

export const heroFloatingCards: FloatingCard[] = [
  {
    id: "ai-eng",
    title: "AI Engineering",
    subtitle: "LLM, RAG, AI Tools",
    iconType: "ai",
    position: "top-left",
    iconColor: "#6C4CCF",
    iconBg: "#F4F0FB"
  },
  {
    id: "full-stack",
    title: "Full Stack Development",
    subtitle: "Full Stack Solutions",
    iconType: "code",
    position: "mid-left",
    iconColor: "#6C4CCF",
    iconBg: "#F4F0FB"
  },
  {
    id: "mobile-dev",
    title: "Mobile App Development",
    subtitle: "Flutter Applications",
    iconType: "mobile",
    position: "top-right",
    iconColor: "#6C4CCF",
    iconBg: "#F4F0FB"
  },
  {
    id: "cloud-dev",
    title: "Cloud & Deployment",
    subtitle: "AWS & DevOps",
    iconType: "cloud",
    position: "mid-right",
    iconColor: "#6C4CCF",
    iconBg: "#F4F0FB"
  }
];

export const expertiseCards: ExpertiseCard[] = [
  {
    id: "web",
    title: "Web Development",
    description: "Modern, responsive and scalable web applications",
    icon: "globe",
    color: "#6C4CCF",
    bg: "#F4F0FB"
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    description: "Cross-platform mobile applications using Flutter",
    icon: "smartphone",
    color: "#6C4CCF",
    bg: "#F4F0FB"
  },
  {
    id: "ai",
    title: "AI Engineering",
    description: "LLM APIs, RAG, and local AI using Ollama",
    icon: "cpu",
    color: "#6C4CCF",
    bg: "#F4F0FB"
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "Robust and secure APIs with Node.js, Django, Spring Boot",
    icon: "server",
    color: "#6C4CCF",
    bg: "#F4F0FB"
  },
  {
    id: "payment",
    title: "Payment Integration",
    description: "Razorpay, Cashfree integration for secure transactions",
    icon: "credit-card",
    color: "#6C4CCF",
    bg: "#F4F0FB"
  },
  {
    id: "cloud",
    title: "Cloud & Deployment",
    description: "AWS, Hostinger, GoDaddy deployment and hosting",
    icon: "cloud",
    color: "#6C4CCF",
    bg: "#F4F0FB"
  }
];

export const skillCategories: string[] = [
  "All",
  "Frontend",
  "Backend",
  "Mobile",
  "Database",
  "AI & Tools"
];

// Precisely 2 lines: Row 1 (12 skills) and Row 2 (12 skills)
export const skillsData: SkillItem[] = [
  // Line 1 (12 skills)
  { name: "React.js", category: "Frontend", color: "#61DAFB", iconName: "react", image: "/assets/skills/l-React.webp" },
  { name: "Tailwind CSS", category: "Frontend", color: "#06B6D4", iconName: "tailwind", image: "/assets/skills/I-Tailwind Css.webp" },
  { name: "HTML5", category: "Frontend", color: "#E34F26", iconName: "html5", image: "/assets/skills/I-HTML5.webp" },
  { name: "CSS3", category: "Frontend", color: "#1572B6", iconName: "css3", image: "/assets/skills/I-CSS3.webp" },
  { name: "JavaScript", category: "Frontend", color: "#F7DF1E", iconName: "javascript", image: "/assets/skills/I-JavaScript.webp" },
  { name: "TypeScript", category: "Frontend", color: "#3178C6", iconName: "typescript", image: "/assets/skills/I-TypeScript.webp" },
  { name: "Python", category: "Backend", color: "#3776AB", iconName: "python", image: "/assets/skills/I-Python.webp" },
  { name: "Java", category: "Backend", color: "#007396", iconName: "java", image: "/assets/skills/I-Java.webp" },
  { name: "Node.js", category: "Backend", color: "#339933", iconName: "nodejs", image: "/assets/skills/I-Node.js.webp" },
  { name: "Django", category: "Backend", color: "#092E20", iconName: "django", image: "/assets/skills/I-Django (1).webp" },
  { name: "Spring Boot", category: "Backend", color: "#6DB33F", iconName: "springboot", image: "/assets/skills/I-Spring Boot.webp" },
  { name: "Laravel", category: "Backend", color: "#FF2D20", iconName: "laravel", image: "/assets/skills/I-Laravel.webp" },

  // Line 2 (12 skills)
  { name: "Flutter", category: "Mobile", color: "#02569B", iconName: "flutter", image: "/assets/skills/I-Flutter.webp" },
  { name: "Dart", category: "Mobile", color: "#0175C2", iconName: "dart", image: "/assets/skills/dart.svg" },
  { name: "Play Store Console", category: "Mobile", color: "#34A853", iconName: "playstore", image: "/assets/skills/play-console.svg" },
  { name: "MySQL", category: "Database", color: "#4479A1", iconName: "mysql", image: "/assets/skills/I-MySQL.webp" },
  { name: "PostgreSQL", category: "Database", color: "#4169E1", iconName: "postgresql", image: "/assets/skills/I-Postgrsq.webp" },
  { name: "MongoDB", category: "Database", color: "#47A248", iconName: "mongodb", image: "/assets/skills/I-mangodb.webp" },
  { name: "AWS RDS", category: "Database", color: "#2563EB", iconName: "rds", image: "/assets/skills/aws-rds.svg" },
  { name: "Neon DB", category: "Database", color: "#00E599", iconName: "neon", image: "/assets/skills/neon-db.svg" },
  { name: "Open APIs", category: "AI & Tools", color: "#10A37F", iconName: "openai", image: "/assets/skills/I-chatgpt.webp" },
  { name: "Claude", category: "AI & Tools", color: "#D97757", iconName: "claude", image: "/assets/skills/I-claud.webp" },
  { name: "RAG", category: "AI & Tools", color: "#4338CA", iconName: "rag", image: "/assets/skills/I-rag.webp" },
  { name: "Ollama", category: "AI & Tools", color: "#1F2937", iconName: "ollama", image: "/assets/skills/l-olama.webp" },
  { name: "Razorpay", category: "AI & Tools", color: "#02042B", iconName: "razorpay", image: "/assets/skills/l-razroay.webp" },
  { name: "Cashfree", category: "AI & Tools", color: "#FFB800", iconName: "cashfree", image: "/assets/skills/l-cashfree.webp" },
  { name: "AWS", category: "AI & Tools", color: "#FF9900", iconName: "aws", image: "/assets/skills/l-aws.webp" },
  { name: "GitHub", category: "AI & Tools", color: "#181717", iconName: "github", image: "/assets/skills/I-GitHub.webp" }
];

export const experienceData: ExperienceItem[] = [
  {
    step: "01",
    company: "Bitbyte Technologies",
    logo: "/assets/Bit Byte Logo.png",
    role: "Full Stack Developer",
    duration: "1 Year",
    description: "Built large-scale enterprise software, mobile applications, and AI-based solutions — working across end-to-end full-stack architectures, database systems, and corporate product delivery."
  },
  {
    step: "02",
    company: "Infisq Innovation",
    logo: "/assets/infisq.jpeg",
    role: "Full Stack Developer Intern",
    duration: "3 Months",
    description: "Levelled up to building larger full-stack applications and scalable software systems — contributing across frontend and backend modules while adapting to professional corporate engineering workflows."
  },
  {
    step: "03",
    company: "RectoQ Software Solutions",
    logo: "/assets/rectoq_logo.jpg",
    role: "Full Stack Developer Intern",
    duration: "3 Months",
    description: "Learned to build responsive websites and foundational web applications from scratch, gaining hands-on exposure to debugging, version control, and corporate team collaboration."
  }
];

export const projectCategories: string[] = [
  "All",
  "Web Applications",
  "Mobile Applications",
  "AI / Other"
];

export const projectsData: ProjectItem[] = [
  {
    id: "athirai-gold",
    title: "Athirai Gold",
    subtitle: "E-commerce Software",
    category: "Web Applications",
    tags: ["Web App"],
    image: "/assets/project_athirai_gold.webp",
    description: "A luxury gold jewellery e-commerce platform built with robust catalog management, live market pricing synchronisation, secure checkout, and Razorpay payment gateway integration.",
    techStack: ["React", "Python", "PostgreSQL", "AWS"],
    demoUrl: "https://athirai.org/",
    githubUrl: null
  },
  {
    id: "athirai-digital-gold",
    title: "Athirai Digital Gold",
    subtitle: "Digital Gold Services",
    category: "Web Applications",
    tags: ["Web App"],
    image: "/assets/project_digital_gold.webp",
    description: "A digital gold investment application enabling customers to buy, sell, and accumulate 24K 99.9% pure digital gold in real time with integrated wallet management and secure payout gateways.",
    techStack: ["React", "Python", "PostgreSQL", "AWS"],
    demoUrl: "https://athirai.org/digi-gold",
    githubUrl: null
  },
  {
    id: "athirai-hierarchy",
    title: "Athirai Hierarchy",
    subtitle: "Business Software",
    category: "Web Applications",
    tags: ["Web App"],
    image: "/assets/project_hierarchy.webp",
    description: "Enterprise hierarchical organizational management software facilitating multi-tier dealership structures, commission distribution tracking, and real-time administrative analytics.",
    techStack: ["React", "Python", "PostgreSQL", "AWS"],
    demoUrl: null,
    githubUrl: "https://github.com/Senthilkumar-2003-java/athirai.git"
  },
  {
    id: "task-management",
    title: "Task Management",
    subtitle: "Task Tracking Application",
    category: "Web Applications",
    tags: ["Web App"],
    image: "/assets/project_task.webp",
    description: "Agile task tracking and project workflow SaaS system featuring interactive Kanban boards, sprint velocity metrics, team collaboration comments, and role-based access control.",
    techStack: ["Tailwind CSS", "Laravel", "MySQL"],
    demoUrl: null,
    githubUrl: "https://github.com/RectoqOfficial/task_management_senthil.git"
  },
  {
    id: "dream-country-visas",
    title: "Dream Country Visas",
    subtitle: "Visa Consultancy Software",
    category: "Web Applications",
    tags: ["Web App"],
    image: "/assets/project_visas.webp",
    description: "Comprehensive visa and immigration consultancy management platform featuring client onboarding, document verification workflows, appointment scheduling, and case tracking.",
    techStack: ["React", "Node.js", "MySQL", "Hostinger"],
    demoUrl: "https://dreamcountryvisas.in/",
    githubUrl: null
  },
  {
    id: "hrms",
    title: "HRMS",
    subtitle: "Human Resource Management",
    category: "Web Applications",
    tags: ["Web App", "Mobile App"],
    image: "/assets/project_hrms.webp",
    description: "End-to-end Human Resource Management System handling biometric employee attendance, automated payroll calculations, leave management, and employee self-service mobile portal.",
    techStack: ["Java", "Spring Boot", "PostgreSQL"],
    demoUrl: null,
    githubUrl: null
  },
  {
    id: "sevagan-trust",
    title: "Sevagan Trust",
    subtitle: "Trust Management Software",
    category: "Web Applications",
    tags: ["Web App", "Mobile App"],
    image: "/assets/project_sevagan.webp",
    description: "Philanthropic trust and NGO management solution with donor contribution tracking, 80G tax receipt generation, welfare beneficiary records, and community outreach coordination.",
    techStack: ["React", "Python", "PostgreSQL"],
    demoUrl: null,
    githubUrl: "https://github.com/Senthilkumar-2003-java/sevagan.git"
  },
  {
    id: "whatsapp-automation",
    title: "WhatsApp Automation",
    subtitle: "WhatsApp Automation Application",
    category: "Web Applications",
    tags: ["Web App"],
    image: "/assets/project_whatsapp_automation.webp",
    description: "A full-stack WhatsApp Business automation web application featuring visual workflow builders, scheduled bulk broadcasts, webhook triggers, and AI-powered customer auto-replies with live delivery analytics.",
    techStack: ["TypeScript", "Python", "PostgreSQL"],
    demoUrl: "https://whatsappaiagent.in/",
    githubUrl: null
  },
  {
    id: "job-search-app",
    title: "Job Search App",
    subtitle: "Job Search Application",
    category: "Mobile Applications",
    tags: ["Mobile App"],
    image: "/assets/project_jobsearch.webp",
    description: "Cross-platform mobile application built with Flutter connecting job seekers with recruiters. Features intelligent candidate matching, resume parsing, and instant chat.",
    techStack: ["Flutter", "Django", "PostgreSQL"],
    demoUrl: null,
    githubUrl: null
  },
  {
    id: "agram",
    title: "Agram",
    subtitle: "Supermarket Mobile Application",
    category: "Mobile Applications",
    tags: ["Mobile App"],
    image: "/assets/project_super_market.webp",
    description: "Cross-platform supermarket shopping mobile application with product browsing, cart management, and seamless order tracking.",
    techStack: ["Flutter", "Django", "PostgreSQL"],
    demoUrl: null,
    githubUrl: "https://github.com/Senthilkumar-2003-java/agaram.git"
  },
  {
    id: "super-api",
    title: "Super API",
    subtitle: "AI Chatbot API",
    category: "AI / Other",
    tags: ["AI", "API"],
    image: "/assets/project_super_api.webp",
    description: "An AI chatbot API using LLM models, Retrieval-Augmented Generation (RAG), and RDS Database to answer questions using document context.",
    techStack: ["LLM Model", "RAG", "RDS Database", "Ollama"],
    demoUrl: null,
    githubUrl: null
  },
  {
    id: "dream-country-visas-chatbot",
    title: "Dream Country Visas Chatbot",
    subtitle: "AI Visa Assistant",
    category: "AI / Other",
    tags: ["AI", "Chatbot"],
    image: "/assets/project_visas_chatbot.webp",
    description: "A visa assistance chatbot powered by LLM models, Retrieval-Augmented Generation (RAG), and RDS Database to answer questions from visa documents.",
    techStack: ["LLM Model", "RAG", "RDS Database", "Ollama"],
    demoUrl: "https://dreamcountryvisas.com/",
    githubUrl: null
  },
  {
    id: "bitbyte-chatbot",
    title: "BitByte Chatbot",
    subtitle: "AI Company Assistant",
    category: "AI / Other",
    tags: ["AI", "Chatbot"],
    image: "/assets/BitByte-Chatbot.png",
    description: "An intelligent enterprise chatbot for BitByte Technologies powered by LLM models, Retrieval-Augmented Generation (RAG), and RDS Database for instant, context-aware answers.",
    techStack: ["LLM Model", "RAG", "RDS Database", "Ollama"],
    demoUrl: "http://bitbytetech.org/",
    githubUrl: null
  }
];

export const educationData: EducationItem[] = [
  {
    degree: "Master of Computer Applications",
    title: "Postgraduate Degree",
    status: "2024 – 2026",
    period: "2024 – 2026",
    description: "Specialized in Software Engineering, Advanced Cloud Architectures, Distributed Databases, and Artificial Intelligence Systems.",
    highlights: ["Advanced Data Structures & Algorithms", "Full Stack Enterprise Architecture", "AI & Machine Learning Paradigms"]
  },
  {
    degree: "B.Sc. Computer Science",
    title: "Undergraduate Degree",
    status: "2021 – 2024",
    period: "2021 – 2024",
    description: "Comprehensive foundation in computer science, computer networking, object-oriented software design, and database systems.",
    highlights: ["Object-Oriented Programming (Java/Python)", "Database Management Systems (RDBMS)", "Web Fundamentals & Operating Systems"]
  }
];
