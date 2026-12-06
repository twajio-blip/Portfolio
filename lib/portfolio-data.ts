export interface AboutHighlight {
  icon: string;
  title: string;
  description: string;
}

export interface SiteProfile {
  id: number;
  name: string;
  role: string;
  availability_text: string;
  availability_subtext: string;
  hero_eyebrow: string;
  hero_headline_prefix: string;
  hero_headline_highlight: string;
  hero_headline_suffix: string;
  hero_bio: string;
  location: string;
  portrait_url: string;
  about_paragraphs: string[];
  about_highlights: AboutHighlight[];
  contact_email: string;
  github_url: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  icon_name: string;
  items: string[];
  sort_order: number;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  is_current: boolean;
  sort_order: number;
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  link: string | null;
  image: string;
  sort_order: number;
}

export interface ServiceItem {
  id: string;
  number: string;
  tag: string;
  title: string;
  description: string;
  stack: string[];
  icon_name: string;
  visual_type: "fullstack" | "backend" | "database" | "business";
  sort_order: number;
}

export interface PortfolioData {
  profile: SiteProfile;
  skills: SkillGroup[];
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  services: ServiceItem[];
}

export const defaultPortfolioData: PortfolioData = {
  profile: {
    id: 1,
    name: "WAJIO TAUSIF",
    role: "Full-Stack Developer",
    availability_text: "Open to opportunities",
    availability_subtext: "Freelance / Full-time roles",
    hero_eyebrow: "Building for the web",
    hero_headline_prefix: "Turning ideas into",
    hero_headline_highlight: "powerful",
    hero_headline_suffix: "digital experiences.",
    hero_bio:
      "I'm a Full-Stack Web Developer focused on building modern, scalable applications. From intuitive React interfaces to robust Laravel backends, I bring ideas to life with clean code and thoughtful engineering.",
    location: "Dhaka, Bangladesh",
    portrait_url: "/pic.jpg",
    about_paragraphs: [
      "I'm Wajio Tausif—a Software Developer who enjoys working across the full stack and bringing ideas to life through thoughtful engineering.",
      "Currently, I'm part of the development team at DataDSS Ltd., where I work on real-world software projects and business applications. I've also developed independent client projects, gaining experience in building applications around practical requirements.",
      "My work spans the entire development process—from creating responsive interfaces with React and Next.js to developing backend functionality with Laravel, designing database-driven features, and integrating REST APIs. I focus on writing maintainable code and building applications that are reliable, useful, and easy to work with.",
      "I'm always looking to deepen my technical knowledge, improve the way I approach problems, and take on challenges that help me grow as an engineer.",
    ],
    about_highlights: [
      {
        icon: "Code2",
        title: "Full-Stack Engineering",
        description:
          "Building complete web applications, connecting polished interfaces with dependable backend systems.",
      },
      {
        icon: "BriefcaseBusiness",
        title: "Production Experience",
        description:
          "Contributing to real-world projects, business applications, and collaborative development workflows.",
      },
      {
        icon: "Database",
        title: "Practical Problem Solving",
        description:
          "Working with APIs, databases, and application logic to turn business requirements into working software.",
      },
    ],
    contact_email: "YOUR_EMAIL@example.com",
    github_url: "https://github.com/twajio-blip",
  },
  skills: [
    {
      id: "skill-1",
      title: "Frontend",
      icon_name: "Code2",
      items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
      sort_order: 1,
    },
    {
      id: "skill-2",
      title: "Backend",
      icon_name: "Terminal",
      items: ["PHP", "Laravel", "REST APIs", "Authentication", "RBAC"],
      sort_order: 2,
    },
    {
      id: "skill-3",
      title: "Database",
      icon_name: "Database",
      items: ["MySQL", "PostgreSQL", "SQL", "Database Design"],
      sort_order: 3,
    },
    {
      id: "skill-4",
      title: "Tools & Workflow",
      icon_name: "Layers",
      items: ["Git", "GitHub", "Postman", "cPanel", "Vercel"],
      sort_order: 4,
    },
  ],
  experiences: [
    {
      id: "exp-1",
      role: "Software Developer",
      company: "DataDSS Ltd",
      period: "July 2026 – Present",
      description:
        "Working on business applications, POS and ERP systems, application maintenance, feature development, API integration, debugging and database-related tasks.",
      is_current: true,
      sort_order: 1,
    },
    {
      id: "exp-2",
      role: "Web Development Intern",
      company: "DataDSS Ltd",
      period: "January 2026 – June 2026",
      description:
        "Gained practical experience in web development, working with application features, frontend and backend workflows, debugging and database-driven systems.",
      is_current: false,
      sort_order: 2,
    },
  ],
  projects: [
    {
      id: "proj-1",
      number: "01",
      name: "RarLift",
      category: "Full-Stack Development",
      description:
        "A complete business platform developed independently, covering frontend, backend, database architecture, APIs, authentication and administration.",
      stack: ["Laravel", "PHP", "MySQL", "JavaScript"],
      link: "https://rarlift.com.bd",
      image: "/project/rarlift.jpeg",
      sort_order: 1,
    },
    {
      id: "proj-2",
      number: "02",
      name: "LightPOS",
      category: "Business Management System",
      description:
        "A dealer management and POS system featuring streamlined sales workflows, automatic customer and product handling, reports and due management.",
      stack: ["Laravel", "PHP", "MySQL", "JavaScript"],
      link: "https://minipos-sigma.vercel.app/",
      image: "/project/mini-pos.jpeg",
      sort_order: 2,
    },
    {
      id: "proj-3",
      number: "03",
      name: "Janata Ship Builders",
      category: "Business Website",
      description:
        "A client project developed independently, including frontend, backend, database, administration panel and deployment.",
      stack: ["Laravel", "PHP", "MySQL", "JavaScript"],
      link: "https://janatashipbuilders.com",
      image: "/project/janata-ship-builder.jpeg",
      sort_order: 3,
    },
    {
      id: "proj-4",
      number: "04",
      name: "Mashiat International",
      category: "Business Website",
      description:
        "A full-stack business website built independently with backend functionality, database integration and an administration panel.",
      stack: ["Laravel", "PHP", "MySQL", "JavaScript"],
      link: "https://mashiatinternational.com",
      image: "/project/Mashihaat.jpeg",
      sort_order: 4,
    },
    {
      id: "proj-5",
      number: "05",
      name: "Matendes Marketplace",
      category: "Team Development",
      description:
        "Worked on transforming a Laravel Blade marketplace into a React-based application, integrating APIs and supporting multiple user modules.",
      stack: ["Laravel", "React", "REST API", "MySQL"],
      link: null,
      image: "/project/matendes.jpeg",
      sort_order: 5,
    },
    {
      id: "proj-6",
      number: "06",
      name: "AI Resume & Job Recruiter",
      category: "University Thesis Project",
      description:
        "A collaborative recruitment platform with resume building, job applications, employer hiring workflows, meetings and task management.",
      stack: ["Laravel", "React", "MySQL", "REST API"],
      link: "https://ai-resume-job-recruiter.vercel.app",
      image: "/project/Resume Builder.jpeg",
      sort_order: 6,
    },
  ],
  services: [
    {
      id: "srv-1",
      number: "01",
      tag: "FULL-STACK",
      title: "Full-Stack Web Development",
      description:
        "Building complete web applications, combining modern frontend interfaces with robust backend functionality.",
      stack: ["React", "Next.js", "Laravel", "PHP"],
      icon_name: "Code2",
      visual_type: "fullstack",
      sort_order: 1,
    },
    {
      id: "srv-2",
      number: "02",
      tag: "BACKEND",
      title: "Backend & API Development",
      description:
        "Developing server-side logic, REST APIs, authentication systems, authorization, and business workflows.",
      stack: ["Laravel", "PHP", "REST APIs", "RBAC"],
      icon_name: "Server",
      visual_type: "backend",
      sort_order: 2,
    },
    {
      id: "srv-3",
      number: "03",
      tag: "DATA",
      title: "Database Design & Integration",
      description:
        "Designing relational databases, managing application data, building relationships, and integrating databases with backend systems.",
      stack: ["MySQL", "PostgreSQL", "SQL"],
      icon_name: "Database",
      visual_type: "database",
      sort_order: 3,
    },
    {
      id: "srv-4",
      number: "04",
      tag: "BUSINESS",
      title: "Business Application Development",
      description:
        "Developing practical business solutions such as management systems, inventory applications, POS functionality, and database-driven platforms.",
      stack: ["Laravel", "PHP", "React", "MySQL"],
      icon_name: "Briefcase",
      visual_type: "business",
      sort_order: 4,
    },
  ],
};
