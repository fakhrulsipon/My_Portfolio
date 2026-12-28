// Content for the redesigned home page (src/v2). Text is carried over from the original sections.
// Projects still come from src/data/projects.js.

export const PROFILE = {
  fullName: "Fakhrul Islam Sipon",
  firstLine: "Fakhrul",
  secondLine: "Sipon",
  role: "Senior Full Stack Developer",
  roleAccent: "& AI Automation Expert",
  intro:
    "6 years of experience and 100+ production web apps delivered. I build scalable SaaS products, AI-powered automations and reliable cloud infrastructure.",
  available: "Available for new projects",
  photo: "/Sipon.png",
  resume: "/Resume.pdf",
  resumeName: "Fakhrul_Islam_Sipon_Resume.pdf",
  stats: [
    { value: "6+", label: "Years of experience" },
    { value: "100+", label: "Production apps shipped" },
  ],
  chips: [
    { icon: "</>", label: "Senior Full Stack Developer" },
    { icon: "AI", label: "AI Automation Expert" },
  ],
};

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/fakhrulsipon" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/fakhrul-islam-sipon55/" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=100064008810904" },
];

export const CONTACT = {
  email: "fakhrulislamsipon@gmail.com",
  phoneDisplay: "+8801823461697",
  phoneHref: "tel:+8801823461697",
  whatsapp: "https://wa.me/8801823461697",
  location: "Dhaka, Bangladesh",
  locationHref: "https://www.google.com/maps/search/?api=1&query=Dhaka%2C+Bangladesh",
};

export const EMAILJS = {
  serviceId: "service_g8d4cfd",
  templateId: "template_4szcvmj",
  publicKey: "dWdSuk3nDC-gqpGJR",
};

// Endless sideways strip
export const STRIP = ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "AI Automation", "Docker", "AWS", "Redis"];

export const PILLARS = [
  {
    number: "01",
    title: "Full Stack Development",
    description:
      "Scalable SaaS products and web apps, built end to end — from database design and APIs to pixel-perfect UI.",
    points: [
      "SaaS platforms from idea to launch",
      "Next.js, React, NestJS & Node.js",
      "PostgreSQL, Prisma, Redis & REST APIs",
      "Docker, AWS & CI/CD deployments",
    ],
  },
  {
    number: "02",
    title: "AI Automation",
    description:
      "AI systems that answer, follow up and report for you, so your team can focus on the work that actually pays.",
    points: [
      "AI chatbots & voice agents that work 24/7",
      "Workflow automation across CRM, email & SMS",
      "LLM & RAG integrations for your product",
      "Automated lead follow-up & reporting",
    ],
    featured: true,
  },
  {
    number: "03",
    title: "DevOps & Cloud",
    description: "Reliable infrastructure that ships your product quickly and keeps it fast, secure and online.",
    points: [
      "Dockerized apps & CI/CD pipelines",
      "AWS, VPS & Nginx deployments",
      "Redis caching & performance tuning",
      "Monitoring, security & uptime",
    ],
  },
];

export const EXPERIENCE = [
  {
    role: "Senior Full-Stack Developer",
    company: "NextGen Tech",
    duration: "May 2026 - Present",
    periodBadge: "Current Role",
    isCurrent: true,
    summary:
      "Developed and maintained production-ready web applications with a focus on scalability, performance, security, and clean architecture.",
    bullets: [
      "Built responsive applications using React, Next.js, TypeScript, JavaScript, and Tailwind CSS",
      "Developed REST APIs and backend services with Node.js, Express.js, and Nest.js",
      "Designed databases using MongoDB, PostgreSQL, SQL, and Prisma",
      "Implemented authentication, authorization, and role-based access control",
      "Developed SaaS platforms, CRM/ERP systems, dashboards, e-commerce, booking, and business management solutions",
      "Built real-time features, API integrations, and dynamic workflows",
      "Debugged applications, optimized performance, and refactored code for maintainability",
      "Collaborated with clients and teams to turn business requirements into practical technical solutions",
    ],
    skills: ["React", "Next.js", "TypeScript", "Node.js", "Nest.js", "PostgreSQL", "MongoDB", "Prisma", "Tailwind CSS", "SaaS Architecture", "RBAC"],
  },
  {
    role: "Full-Stack Developer",
    company: "Ilmify Tech Agency",
    duration: "December 2025 - April 2026",
    periodBadge: "Agency",
    isCurrent: false,
    summary:
      "Developed reliable and maintainable web applications across frontend, backend, APIs, and databases, focusing on performance, security, and user experience.",
    bullets: [
      "Built responsive interfaces with React, Next.js, TypeScript, JavaScript, and Tailwind CSS",
      "Developed backend services and REST APIs using Node.js, Express.js, and Nest.js",
      "Designed database schemas and data operations with MongoDB, PostgreSQL, SQL, and Prisma",
      "Implemented authentication, authorization, and role-based access control",
      "Developed SaaS features, business systems, dashboards, CRM/ERP, booking, and e-commerce solutions",
      "Worked on real-time features, API integrations, notifications, and business workflows",
      "Fixed bugs, optimized performance, and improved existing applications through refactoring",
      "Translated business requirements into clean, scalable, and production-ready solutions",
    ],
    skills: ["React", "Next.js", "TypeScript", "Express.js", "Nest.js", "MongoDB", "PostgreSQL", "Prisma", "REST APIs", "Tailwind CSS"],
  },
  {
    role: "Senior Full-Stack Developer",
    company: "NextGen Tech",
    duration: "April 2020 - October 2025",
    periodBadge: "5.5 Years",
    isCurrent: false,
    summary:
      "Working as a Senior Full-Stack Developer focused on scalable architecture, complex business systems, backend development, performance optimization, and end-to-end web application development.",
    bullets: [
      "Develop applications using React, Next.js, TypeScript, Node.js, Express.js, and Nest.js",
      "Design scalable backend architecture, REST APIs, authentication, and business logic",
      "Design and optimize databases using PostgreSQL, MongoDB, SQL, and Prisma",
      "Develop SaaS, multi-tenant systems, CRM/ERP, dashboards, booking, and e-commerce applications",
      "Implement secure authentication, authorization, and role-based access control",
      "Build real-time features, notifications, and collaborative workflows",
      "Improve API efficiency, database performance, application speed, and system reliability",
      "Debug complex issues and refactor code for scalability and maintainability",
      "Focus on security, clean architecture, performance, and production-ready development",
    ],
    skills: ["React", "Next.js", "TypeScript", "Node.js", "Nest.js", "PostgreSQL", "MongoDB", "SQL", "Prisma", "Multi-tenant SaaS", "System Architecture"],
  },
];

export const EXPERIENCE_STATS = [
  { value: "6+", label: "Years of experience" },
  { value: "100+", label: "Production apps shipped" },
  { value: "SaaS", label: "CRM, ERP & e-commerce" },
];

export const SKILL_GROUPS = [
  {
    title: "AI & Automation",
    featured: true,
    description: "AI systems that answer, follow up and automate repetitive work, so teams can focus on what matters.",
    items: ["LLM integrations", "RAG", "AI chatbots", "AI voice agents", "Workflow automation", "CRM & lead automation"],
  },
  { title: "Front-End", items: ["TypeScript", "Next.js", "JavaScript", "React.js", "HTML", "CSS", "Tailwind CSS", "shadcn/ui"] },
  { title: "Back-End", items: ["NestJS", "Node.js", "Express.js", "Prisma", "PostgreSQL", "MongoDB", "Redis"] },
  { title: "DevOps & Cloud", items: ["Docker", "CI/CD", "AWS", "VPS", "Nginx"] },
  { title: "Tools", items: ["Git", "GitHub", "VS Code", "Postman", "Netlify", "Vercel", "Figma"] },
];
