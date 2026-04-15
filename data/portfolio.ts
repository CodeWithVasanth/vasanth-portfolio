export const portfolioData = {
  personal: {
    name: "Vasanth G",
    title: "Full Stack AI Developer",
    tagline: "Building Intelligent, Scalable Products",
    headline: "Full Stack AI Developer",
    subheadline:
      "I build end-to-end AI-powered products from intelligent chatbots to scalable APIs and cross-platform apps that automate workflows and deliver real business value.",
    bio: "I'm a Full Stack AI Developer with 4+ years of experience building scalable web, mobile, and backend applications with a strong focus on AI-powered solutions and business automation. I specialize in developing end-to-end products from modern frontends (Angular, React, Flutter) to robust backends (FastAPI, Flask) and cloud deployments (AWS, Firebase). I help businesses transform their ideas into intelligent, scalable products that automate workflows, improve efficiency, and deliver real impact.",
    email: "vasanthganesan23@gmail.com",
    location: "Chennai",
    availability: "Open to opportunities",
    profileImage: "/profile.png",
    resumeUrl: "/vasanth-resume.pdf",
    stats: [
      { label: "Years Experience", value: 4 },
      { label: "Projects Delivered", value: 30 },
      { label: "AI Solutions Built", value: 15 },
      { label: "Happy Clients", value: 20 },
    ],
    social: {
      github: "https://github.com/vasanthg",
      linkedin: "https://linkedin.com/in/vasanthg",
      twitter: "https://twitter.com/vasanthg",
      email: "mailto:vasanthganesan23@gmail.com",
    },
  },

  skills: {
    frontend: [
      { name: "Angular", icon: "SiAngular", color: "#DD0031" },
      { name: "React", icon: "SiReact", color: "#61DAFB" },
      { name: "Flutter", icon: "SiFlutter", color: "#02569B" },
      { name: "TypeScript", icon: "SiTypescript", color: "#3178C6" },
      { name: "Next.js", icon: "SiNextdotjs", color: "#ffffff" },
      { name: "Tailwind CSS", icon: "SiTailwindcss", color: "#06B6D4" },
    ],
    backend: [
      { name: "FastAPI", icon: "SiFastapi", color: "#009688" },
      { name: "Flask", icon: "SiFlask", color: "#ffffff" },
      { name: "Python", icon: "SiPython", color: "#3776AB" },
      { name: "Node.js", icon: "SiNodedotjs", color: "#339933" },
      { name: "PostgreSQL", icon: "SiPostgresql", color: "#4169E1" },
      { name: "MongoDB", icon: "SiMongodb", color: "#47A248" },
    ],
    tools: [
      { name: "AWS S3", icon: "SiAmazonwebservices", color: "#FF9900" },
      { name: "Firebase", icon: "SiFirebase", color: "#FFCA28" },
      { name: "Docker", icon: "SiDocker", color: "#2496ED" },
      { name: "Git", icon: "SiGit", color: "#F05032" },
      { name: "Watsonx AI", icon: "SiIbm", color: "#1F70C1" },
      { name: "Figma", icon: "SiFigma", color: "#F24E1E" },
    ],
  },

  projects: [
    {
      id: 1,
      title: "AI Chatbot Platform — Watsonx AI",
      description:
        "Enterprise-grade AI chatbot built with IBM Watsonx AI and LLM integrations. Handles multi-turn conversations, intent recognition, and workflow automation for business clients.",
      image: "/project-chatbot.png",
      tags: ["Python", "Watsonx AI", "FastAPI", "React", "LLM"],
      liveUrl: "https://github.com/vasanthg",
      githubUrl: "https://github.com/vasanthg",
      featured: true,
    },
    {
      id: 2,
      title: "Business Automation REST API",
      description:
        "High-performance REST API backend built with FastAPI, integrating POS, ERP, and payment systems. Handles thousands of transactions daily with JWT auth and role-based access.",
      image: "/project-api.png",
      tags: ["FastAPI", "Python", "PostgreSQL", "AWS", "Docker"],
      liveUrl: "https://github.com/vasanthg",
      githubUrl: "https://github.com/vasanthg",
      featured: true,
    },
    {
      id: 3,
      title: "Cross-Platform Mobile App — Flutter",
      description:
        "Feature-rich Flutter mobile app deployed on both iOS and Android. Includes real-time data sync via Firebase, push notifications, and offline-first architecture.",
      image: "/project-mobile.png",
      tags: ["Flutter", "Dart", "Firebase", "REST API"],
      liveUrl: "https://github.com/vasanthg",
      githubUrl: "https://github.com/vasanthg",
      featured: true,
    },
    {
      id: 4,
      title: "Enterprise Angular Dashboard",
      description:
        "Complex Angular web application for enterprise clients with real-time analytics, dynamic charts, multi-role permission systems, and full ERP integration.",
      image: "/project-angular.png",
      tags: ["Angular", "TypeScript", "Flask", "PostgreSQL"],
      liveUrl: "https://github.com/vasanthg",
      githubUrl: "https://github.com/vasanthg",
      featured: false,
    },
    {
      id: 5,
      title: "AI-Powered Workflow Automation",
      description:
        "Intelligent automation platform that uses LLM integrations to process documents, extract data, and trigger business workflows — reducing manual effort by 70%.",
      image: "/project-automation.png",
      tags: ["Python", "LLM", "FastAPI", "React", "AWS"],
      liveUrl: "https://github.com/vasanthg",
      githubUrl: "https://github.com/vasanthg",
      featured: false,
    },
  ],

  experience: [
    {
      id: 1,
      role: "Full Stack AI Developer",
      company: "Tech Solutions Inc.",
      type: "Full-time",
      period: "2023 – Present",
      description:
        "Building AI-powered chatbots using IBM Watsonx AI and LLM integrations for enterprise clients. Developing scalable REST APIs with FastAPI and deploying on AWS. Leading full-stack development across Angular, React, and Flutter platforms.",
      technologies: ["FastAPI", "Watsonx AI", "Angular", "React", "Flutter", "AWS"],
    },
    {
      id: 2,
      role: "Full Stack Developer",
      company: "Innovate Digital",
      type: "Full-time",
      period: "2021 – 2023",
      description:
        "Developed end-to-end web and mobile applications for multiple clients. Integrated third-party APIs including POS, ERP, and payment gateways. Built cross-platform Flutter apps and React web interfaces backed by Flask APIs.",
      technologies: ["React", "Flutter", "Flask", "Firebase", "PostgreSQL"],
    },
    {
      id: 3,
      role: "Backend Developer",
      company: "CloudScale Systems",
      type: "Full-time",
      period: "2020 – 2021",
      description:
        "Designed and implemented REST APIs using Python and Flask. Managed cloud infrastructure on AWS S3 and Firebase. Collaborated with frontend teams to deliver scalable, well-documented APIs.",
      technologies: ["Python", "Flask", "AWS S3", "Firebase", "MongoDB"],
    },
  ],

  testimonials: [
    {
      id: 1,
      name: "Sarah Jenkins",
      title: "CEO, TechFlow",
      avatar: "SJ",
      quote:
        "Vasanth delivered an exceptional AI chatbot solution that transformed how our team handles customer interactions. His expertise in Watsonx AI and ability to understand business requirements is outstanding.",
    },
    {
      id: 2,
      name: "Mark Thompson",
      title: "Product Manager, LogiCorp",
      avatar: "MT",
      quote:
        "Working with Vasanth on our mobile app was a fantastic experience. He built a feature-rich Flutter app on time and with great attention to detail. The Firebase integration worked flawlessly from day one.",
    },
    {
      id: 3,
      name: "Elena Rodriguez",
      title: "CTO, ShopEase",
      avatar: "ER",
      quote:
        "Vasanth's FastAPI backend is rock-solid. It handles our entire POS and ERP integration seamlessly. His code quality and documentation made handover a breeze.",
    },
    {
      id: 4,
      name: "David Chen",
      title: "Founder, AutoScale SaaS",
      avatar: "DC",
      quote:
        "The AI-powered workflow automation Vasanth built for us reduced our manual processing by over 70%. Incredible work that delivered real, measurable ROI.",
    },
  ],

  blog: [
    {
      id: 1,
      title: "Building Production-Ready AI Chatbots with IBM Watsonx",
      summary:
        "A practical guide to architecting enterprise chatbots — from intent design to LLM orchestration and deployment on AWS.",
      tags: ["AI", "Watsonx", "Python"],
      date: "March 2024",
      readTime: "6 min read",
      url: "https://medium.com/@vasanthg",
    },
    {
      id: 2,
      title: "FastAPI vs Flask: Which to Choose for AI Backends in 2024",
      summary:
        "A deep comparison of two popular Python frameworks for building high-performance AI APIs — covering async support, schema validation, and deployment.",
      tags: ["FastAPI", "Flask", "Backend"],
      date: "January 2024",
      readTime: "5 min read",
      url: "https://medium.com/@vasanthg",
    },
    {
      id: 3,
      title: "Offline-First Architecture in Flutter with Firebase Sync",
      summary:
        "How I built a Flutter app that works seamlessly offline and syncs intelligently when connectivity is restored — patterns and pitfalls.",
      tags: ["Flutter", "Firebase", "Mobile"],
      date: "November 2023",
      readTime: "4 min read",
      url: "https://medium.com/@vasanthg",
    },
  ],
};
