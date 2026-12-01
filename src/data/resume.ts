export interface SkillItem {
  name: string;
  usedIn: string[];
  note: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  index: string;
  description: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  index: string;
  company: string;
  role: string;
  location: string;
  duration: string;
  status: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  shortDescription: string;
  highlights: string[];
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  previewType: "cosmetics-ecommerce" | "video-dubbing";
  metrics: { label: string; value: string }[];
}

export interface EducationItem {
  id: string;
  index: string;
  institution: string;
  degree: string;
  duration: string;
  score?: string;
  location: string;
}

export interface ResumeData {
  personal: {
    name: string;
    firstName: string;
    lastName: string;
    initials: string;
    role: string;
    availability: string;
    tagline: string;
    summary: string;
    philosophy: string;
    location: string;
    shortLocation: string;
    timezone: string;
    phone: string;
    email: string;
    avatarImage: string;
    resumePdfPath: string;
    links: {
      linkedin: string;
      github: string;
    };
  };
  stats: {
    value: string;
    label: string;
    detail: string;
  }[];
  skillCategories: SkillCategory[];
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
}

/**
 * Centralized Resume Data
 * Update personal details, links, experience, projects, skills, and education here.
 */
export const resumeData: ResumeData = {
  personal: {
    name: "Ayush Maali",
    firstName: "Ayush",
    lastName: "Maali",
    initials: "AM",
    role: "Full Stack Developer",
    availability: "Seeking Software / Full Stack Developer Roles",
    tagline:
      "MERN Stack Developer engineering responsive React.js & Next.js interfaces, secure RESTful APIs, real-time Socket.IO workflows, and AI-powered web platforms.",
    summary:
      "MERN Stack Developer with hands-on experience building full-stack web applications using React.js, Node.js, Express.js, MongoDB, and MySQL. Skilled in JavaScript, RESTful APIs, JWT authentication, and real-time features using Socket.IO, with a focus on clean, maintainable code and Git-based workflows. Seeking a Software Developer / Full Stack Developer role.",
    philosophy:
      "I focus on writing clean, maintainable code across the full stack—turning Figma designs into responsive React.js and Tailwind CSS interfaces while architecting secure Express.js APIs, role-based access control, and asynchronous Redis/BullMQ processing pipelines.",
    location: "Nemawar Road, Palda, Indore",
    shortLocation: "Indore, India",
    timezone: "Asia/Kolkata",
    phone: "+91 6267483174",
    email: "ayushoon431@gmail.com",
    avatarImage: "/ayushimg.jpeg",
    resumePdfPath: "/Ayush-Maali-Resume.pdf",
    links: {
      // Replace with your exact profile handles if needed
      linkedin: "https://www.linkedin.com/in/ayush-maali",
      github: "https://github.com/ayush-maali",
    },
  },
  stats: [
    {
      value: "2025",
      label: "MERN Practice Since",
      detail: "Continuous full-stack training, capstone builds, and industry internship",
    },
    {
      value: "3+",
      label: "Production-Scale Builds",
      detail: "E-commerce storefront & admin, AI video dubbing, and MERN web apps",
    },
    {
      value: "18+",
      label: "Core Technologies",
      detail: "React, Next.js, Node, Express, MongoDB, MySQL, Redis, BullMQ & Socket.IO",
    },
  ],
  skillCategories: [
    {
      id: "frontend",
      label: "Frontend Development",
      index: "01",
      description: "Responsive UI engineering from Figma specs to production components.",
      items: [
        {
          name: "React.js",
          usedIn: ["Dolop Info Tech", "Cosmetics E-Commerce", "Video Dubbing Website"],
          note: "Scalable SPAs, product filtering, cart/checkout flows, and video review UI",
        },
        {
          name: "Next.js",
          usedIn: ["Placements Adda Capstone"],
          note: "Delivered full-stack capstone workflows using React.js, Next.js, and Express.js",
        },
        {
          name: "Tailwind CSS",
          usedIn: ["Dolop Info Tech", "Cosmetics E-Commerce"],
          note: "Converting Figma UI designs into clean, responsive interfaces",
        },
        {
          name: "Bootstrap",
          usedIn: ["Responsive Web Applications"],
          note: "Rapid grid layouts and responsive UI utility styling",
        },
        {
          name: "HTML",
          usedIn: ["All Web Projects"],
          note: "Semantic document structure and accessible form controls",
        },
        {
          name: "CSS",
          usedIn: ["All Web Projects"],
          note: "Responsive layout architecture, Flexbox, Grid, and styling polish",
        },
      ],
    },
    {
      id: "backend",
      label: "Backend Development",
      index: "02",
      description: "REST APIs, JWT security, RBAC, async job queues, and real-time sockets.",
      items: [
        {
          name: "Node.js",
          usedIn: ["Dolop Info Tech", "Cosmetics E-Commerce", "Video Dubbing Website"],
          note: "Backend runtime powering APIs and asynchronous media workers",
        },
        {
          name: "Express.js",
          usedIn: ["Dolop Info Tech", "Placements Adda", "Cosmetics E-Commerce", "Video Dubbing Website"],
          note: "Modular routes, input validation, rate limiting, and protected endpoints",
        },
        {
          name: "RESTful APIs",
          usedIn: ["Placements Adda", "Cosmetics E-Commerce", "Video Dubbing Website"],
          note: "Structured client-server contracts for storefront, admin, and job workflows",
        },
        {
          name: "JWT Authentication",
          usedIn: ["Cosmetics E-Commerce", "Video Dubbing Website"],
          note: "Protected routes, RBAC, password recovery, and session management",
        },
        {
          name: "Socket.IO",
          usedIn: ["Video Dubbing Website"],
          note: "Real-time job progress updates and live status events",
        },
        {
          name: "BullMQ",
          usedIn: ["Video Dubbing Website"],
          note: "Asynchronous background queues for long-running video processing outside the API",
        },
      ],
    },
    {
      id: "languages",
      label: "Programming Languages",
      index: "03",
      description: "Core language foundation across frontend, APIs, and worker queues.",
      items: [
        {
          name: "JavaScript",
          usedIn: ["All Full-Stack Applications"],
          note: "End-to-end ES6+ development across React, Node.js, Express, and workers",
        },
      ],
    },
    {
      id: "databases",
      label: "Databases & Cache",
      index: "04",
      description: "Document databases, relational schemas, and Redis queue state.",
      items: [
        {
          name: "MongoDB",
          usedIn: ["Dolop Info Tech", "Placements Adda", "Cosmetics E-Commerce", "Video Dubbing Website"],
          note: "Schema modeling for products, orders, audit logs, users, and dubbing jobs",
        },
        {
          name: "MySQL",
          usedIn: ["Placements Adda"],
          note: "Relational database design and structured SQL querying",
        },
        {
          name: "Redis",
          usedIn: ["Video Dubbing Website"],
          note: "Backing store for asynchronous BullMQ video-processing queues",
        },
      ],
    },
    {
      id: "tools",
      label: "Development Tools",
      index: "05",
      description: "Design handoff, version control, API testing, and media processing.",
      items: [
        {
          name: "Git",
          usedIn: ["Placements Adda", "Dolop Info Tech"],
          note: "Git-based workflows, branching, and clean commit history",
        },
        {
          name: "GitHub",
          usedIn: ["Placements Adda", "All Projects"],
          note: "Source hosting and collaborative code management",
        },
        {
          name: "Postman",
          usedIn: ["RESTful API Workflows"],
          note: "Testing REST endpoints, JWT tokens, and rate-limited routes",
        },
        {
          name: "Figma",
          usedIn: ["Dolop Info Tech"],
          note: "Translating UI designs faithfully into responsive React & Tailwind pages",
        },
        {
          name: "FFmpeg",
          usedIn: ["Video Dubbing Website"],
          note: "Audio/video muxing and processing to generate dubbed videos",
        },
      ],
    },
    {
      id: "ai-practices",
      label: "AI Pipelines & Soft Skills",
      index: "06",
      description: "AI media processing integrations paired with disciplined team execution.",
      items: [
        {
          name: "Whisper Transcription",
          usedIn: ["Video Dubbing Website"],
          note: "Automated speech-to-text transcription for Hindi-to-English dubbing",
        },
        {
          name: "Translation & TTS",
          usedIn: ["Video Dubbing Website"],
          note: "Contextual translation, text-to-speech synthesis, and pluggable AI providers",
        },
        {
          name: "Problem-solving",
          usedIn: ["Dolop Info Tech", "Placements Adda"],
          note: "Debugging async pipelines, auth edge cases, and complex UI states",
        },
        {
          name: "Team Collaboration",
          usedIn: ["Dolop Info Tech", "Placements Adda"],
          note: "Working in Agile workflows and collaborating across design and code",
        },
        {
          name: "Discipline",
          usedIn: ["Daily Engineering"],
          note: "Consistent adherence to clean, maintainable coding standards",
        },
      ],
    },
  ],
  experiences: [
    {
      id: "dolop-info-tech",
      index: "01",
      company: "Dolop Info Tech",
      role: "Frontend Developer Intern",
      location: "Indore",
      duration: "November 2026 – Present",
      status: "Current",
      summary:
        "Translating Figma designs into responsive React.js & Tailwind CSS interfaces while developing and maintaining scalable MERN stack applications.",
      responsibilities: [
        "Converted Figma UI designs into responsive web pages using React.js and Tailwind CSS.",
        "Developed and maintained scalable web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js).",
        "Followed clean coding practices to improve application functionality and maintainability.",
      ],
      technologies: [
        "React.js",
        "Tailwind CSS",
        "Figma",
        "Node.js",
        "Express.js",
        "MongoDB",
      ],
    },
    {
      id: "placements-adda",
      index: "02",
      company: "Placements Adda — MERN Stack Training",
      role: "MERN Stack Trainee & Capstone Developer",
      location: "Indore",
      duration: "June 2025 – September 2026",
      status: "Completed",
      summary:
        "Comprehensive MERN stack training focused on responsive full-stack apps, RESTful APIs, relational & NoSQL databases, and Agile Git workflows.",
      responsibilities: [
        "Completed a MERN stack training program with hands-on experience building responsive web applications, designing RESTful APIs, and managing databases (MongoDB, MySQL).",
        "Developed real-world projects to strengthen problem-solving and coding skills.",
        "Delivered a capstone project using React.js, Next.js, and Express.js.",
        "Used Git, GitHub, and Agile methodologies throughout the program.",
      ],
      technologies: [
        "React.js",
        "Next.js",
        "Express.js",
        "MongoDB",
        "MySQL",
        "RESTful APIs",
        "Git",
        "GitHub",
        "Agile",
      ],
    },
  ],
  projects: [
    {
      id: "cosmetics-ecommerce",
      index: "01",
      title: "Cosmetics E-Commerce Web Application",
      category: "Full-Stack E-Commerce Storefront & Admin Suite",
      shortDescription:
        "Full-stack cosmetics e-commerce platform featuring responsive product discovery, filtering, wishlist, cart, checkout, order tracking, JWT RBAC security, and a complete admin dashboard.",
      highlights: [
        "Developed a full-stack cosmetics e-commerce platform using React.js, Tailwind CSS, Node.js, Express.js, and MongoDB.",
        "Built responsive product listings, advanced filtering, wishlist, cart, checkout, order tracking, and profile management features.",
        "Designed a dedicated admin dashboard for product, inventory, coupon, banner, order, user, report, and audit-log management.",
        "Implemented secure authentication with JWT, role-based access control, protected routes, password recovery, and session management.",
      ],
      technologies: [
        "React.js",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT Auth",
        "RBAC",
      ],
      githubUrl: "https://github.com/ayush-maali",
      liveUrl: "#projects",
      previewType: "cosmetics-ecommerce",
      metrics: [
        { label: "Storefront", value: "Filter, Cart & Track" },
        { label: "Admin", value: "Inventory & Audit Logs" },
        { label: "Security", value: "JWT + RBAC" },
      ],
    },
    {
      id: "video-dubbing-website",
      index: "02",
      title: "Video Dubbing Website",
      category: "Full-Stack AI Video Dubbing & Async Queue Platform",
      shortDescription:
        "AI video-dubbing platform for Hindi-to-English learning powered by Redis & BullMQ worker queues, Whisper transcription, contextual translation, TTS, FFmpeg, and Socket.IO progress tracking.",
      highlights: [
        "Built a full-stack AI video-dubbing platform using React, Node.js, Express, and MongoDB for Hindi-to-English learning.",
        "Designed asynchronous video-processing jobs with Redis and BullMQ to handle long-running tasks outside the API.",
        "Integrated Whisper transcription, contextual translation, text-to-speech, and FFmpeg to generate dubbed videos.",
        "Added Socket.io progress updates and subtitle-synchronized playback to track and review dubbing jobs.",
        "Implemented JWT authentication, input validation, rate limiting, and pluggable AI and storage providers.",
      ],
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Redis",
        "BullMQ",
        "Socket.IO",
        "Whisper",
        "FFmpeg",
        "JWT Auth",
      ],
      githubUrl: "https://github.com/ayush-maali",
      liveUrl: "#projects",
      previewType: "video-dubbing",
      metrics: [
        { label: "Async Queue", value: "Redis + BullMQ" },
        { label: "AI Pipeline", value: "Whisper + TTS + FFmpeg" },
        { label: "Playback", value: "Socket.IO + Subtitles" },
      ],
    },
  ],
  education: [
    {
      id: "bca",
      index: "01",
      institution: "Harda Adarsh College, Barkatullah University, Bhopal",
      degree: "Bachelor of Computer Applications",
      duration: "2025 – 2027",
      location: "Bhopal, MP",
    },
    {
      id: "hsc",
      index: "02",
      institution: "Government Higher Secondary School, Khategaon",
      degree: "Higher Secondary Certificate Examination (Science Stream)",
      duration: "2025",
      score: "62%",
      location: "Khategaon, MP",
    },
    {
      id: "hs",
      index: "03",
      institution: "Fifth Mountain High School, Khategaon",
      degree: "High School Education",
      duration: "2023",
      score: "60%",
      location: "Khategaon, MP",
    },
  ],
};
