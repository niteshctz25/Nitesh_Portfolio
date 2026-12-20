// Mock data for Nitesh Singh's Portfolio

export const mockProjects = [
  {
    id: 5,
    name: "cdata-qa-mcp",
    description: "Unified QA automation hub for CData drivers combining Claude Code skills, a Java query-generation and static-testing web UI, Maven test-failure automation, and an MCP server backed by Neon PostgreSQL.",
    techStack: ["Java", "Python", "MCP", "PostgreSQL", "PowerShell"],
    github: "https://github.com/niteshctz25/cdata-qa-mcp",
    stars: 0,
    language: "Java"
  },
  {
    id: 6,
    name: "StockAgent",
    description: "AI-powered Indian stock market dashboard built with Streamlit and PostgreSQL featuring live NSE/BSE quotes, Groww portfolio P&L tracking, virtual paper trading, technical scanning, and scheduled Gemini AI research reports.",
    techStack: ["Python", "Streamlit", "PostgreSQL", "Gemini AI", "GitHub Actions"],
    github: "https://github.com/niteshctz25/StockAgent",
    stars: 1,
    language: "Python"
  },
  {
    id: 1,
    name: "Driver_Feature",
    description: "Check for null values, duplicate records, status of objects with row counts, and duplicate columns checker for data validation.",
    techStack: ["Python", "Data Analysis"],
    github: "https://github.com/niteshctz25/Driver_Feature/tree/master",
    stars: 0,
    language: "Python"
  },
  {
    id: 2,
    name: "Edura_Hub",
    description: "E-learning website built as a 4th semester project with course management and learning features.",
    techStack: ["HTML", "CSS", "JavaScript", "PHP"],
    github: "https://github.com/niteshctz25/Edura_Hub_4th-Sem-Project",
    stars: 1,
    language: "HTML"
  },
  {
    id: 3,
    name: "Highway-Traffic-Game",
    description: "Interactive highway traffic game with engaging gameplay and smooth controls.",
    techStack: ["Python", "Pygame"],
    github: "https://github.com/niteshctz25/Highway-Traffic-Game",
    stars: 0,
    language: "Python"
  },
  {
    id: 4,
    name: "Unit-Conversion",
    description: "Simple and efficient unit conversion tool for various measurement units.",
    techStack: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/niteshctz25/Unit-Conversion",
    stars: 2,
    language: "JavaScript"
  }
];

export const technologies = [
  { name: "Python", category: "Languages" },
  { name: "Java", category: "Languages" },
  { name: "C++", category: "Languages" },
  { name: "C", category: "Languages" },
  { name: "JavaScript", category: "Web" },
  { name: "HTML/CSS", category: "Web" },
  { name: "REST API", category: "Backend/APIs" },
  { name: "SOAP", category: "Backend/APIs" },
  { name: "OAuth", category: "Auth" },
  { name: "JWT", category: "Auth" },
  { name: "OKTA SSO", category: "Auth" },
  { name: "Manual Testing", category: "Testing" },
  { name: "Driver & Connector Testing", category: "Testing" },
  { name: "AI Agents", category: "AI/LLM" },
  { name: "Test Automation", category: "AI/LLM" },
  { name: "Vercel", category: "Cloud & DB" },
  { name: "Neon PostgreSQL", category: "Cloud & DB" }
];

export const roadmapEvents = [
  {
    year: "2019",
    title: "Started IT Journey",
    description: "Began programming with C, C++, Python, and Java. Built foundation in computer science fundamentals.",
    icon: "rocket"
  },
  {
    year: "2021",
    title: "Frontend Development",
    description: "Mastered HTML, CSS, JavaScript. Developed multiple college projects and web applications.",
    icon: "code"
  },
  {
    year: "2022",
    title: "DSA Mastery",
    description: "Deep-dived into Data Structures and Algorithms. Solved 500+ problems across various platforms.",
    icon: "brain"
  },
  {
    year: "2023",
    title: "Entered IT Industry",
    description: "Joined as QA Engineer. Learned APIs, OAuth, JWT, OKTA, REST, SOAP, and Manual Testing at scale.",
    icon: "briefcase"
  },
  {
    year: "Mid 2025-Present",
    title: "AI-Driven Testing",
    description: "Working on AI-driven test automation for drivers and connectors, using LLMs and AI agents to increase QA productivity and coverage.",
    icon: "sparkles"
  }
];

export const certificates = [
  {
    id: 1,
    name: "Seminar Certificates",
    issuer: "Various Technical Events",
    date: "2019-2025",
    link: "https://drive.google.com/drive/u/0/folders/10dYrbLYNC1rEgKjqarOy8LIK_j_1jQcW"
  },
  {
    id: 2,
    name: "Internship Certificates",
    issuer: "Professional Experience",
    date: "2022-2023",
    link: "https://drive.google.com/drive/u/0/folders/1Pvjs0o6fNOg8q-JRrgQTwklzvFLFqSWK"
  },
  {
    id: 3,
    name: "Courses & Training Certificates",
    issuer: "Online Learning Platforms",
    date: "2020-2025",
    link: "https://drive.google.com/drive/u/0/folders/1TNeVm1aQZYyo4BBBGK66KIAN7u8MgdFJ"
  }
];

export const personalInfo = {
  name: "Nitesh Singh",
  role: "QA-1 Engineer at CData",
  experience: "3+ years",
  bio: "QA Engineer focused on driver and connector testing, automation, and AI-driven QA solutions. Experienced in OAuth, JWT, OKTA SSO, REST/SOAP, and building AI-powered test workflows. Currently working on automating QA test cases using LLMs and AI agents to achieve faster productivity and smarter regression coverage.",
  email: "niteshsingh15151@gmail.com",
  phone: "1224354",
  linkedin: "https://www.linkedin.com/in/nitesh-singh-3505861a2/",
  github: "https://github.com/niteshctz25",
  instagram: "https://www.instagram.com/ne_tej_/",
  resumeLink: "https://drive.google.com/file/d/1a3jObke2_j2m5mrm_J4NkSWUsGQ1yXEc/view?usp=drive_link",
  profileImage: `${process.env.PUBLIC_URL}/profile.jpeg`
};
