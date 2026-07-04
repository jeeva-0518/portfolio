export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  imageUrl: string;
}

export interface Service {
  title: string;
  description: string;
}

export interface Achievement {
  title: string;
  description: string;
}

export interface Experience {
  role: string;
  points: string[];
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export const EDUCATION_TIMELINE: TimelineEvent[] = [
  {
    year: "2024",
    title: "Started Bachelor of Technology",
    description: "Artificial Intelligence and Data Science"
  },
  {
    year: "2025",
    title: "Programming Fundamentals",
    description: "Data Structures & Database Management Systems (DBMS)"
  },
  {
    year: "2026",
    title: "Full Stack Development",
    description: "Data Analytics & Machine Learning integration"
  },
  {
    year: "2027",
    title: "Artificial Intelligence",
    description: "Deep Learning & Cloud Technologies setup"
  },
  {
    year: "2028",
    title: "Graduation",
    description: "Career Ready Portfolio & Engineering Excellence"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: ["Java", "Python", "JavaScript"]
  },
  {
    title: "Frontend",
    skills: ["HTML5", "CSS3", "React", "Bootstrap", "Tailwind CSS"]
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js"]
  },
  {
    title: "Mobile Development",
    skills: ["Flutter"]
  },
  {
    title: "Database",
    skills: ["MySQL", "MongoDB"]
  },
  {
    title: "Data Analytics",
    skills: ["SQL", "Power BI", "Tableau", "Excel"]
  },
  {
    title: "Artificial Intelligence",
    skills: ["Machine Learning", "Deep Learning", "Pandas", "NumPy", "Scikit-learn"]
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Postman"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Smart Resume Analyzer",
    description: "An AI-powered tool leveraging NLP and machine learning models to parse resumes, analyze key credentials, and provide intelligent fit-assessment reports.",
    technologies: ["Python", "NLP", "Machine Learning", "Flask"],
    githubUrl: "#",
    liveUrl: "#",
    imageUrl: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Student Performance Analyzer",
    description: "A comprehensive business intelligence and analytics system designed to track student progression, forecast outcomes, and visualize core metrics.",
    technologies: ["Python", "Data Analytics", "Power BI"],
    githubUrl: "#",
    liveUrl: "#",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Urban Heat Mitigation using AI & ML",
    description: "An environmental research model implementing GIS mapping and spatial machine learning estimators to optimize canopy layouts and mitigate urban heat indices.",
    technologies: ["Python", "GIS", "Machine Learning"],
    githubUrl: "#",
    liveUrl: "#",
    imageUrl: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "Portfolio Website",
    description: "A responsive, modern personal website with glassmorphism layouts, subtle neon ambient glows, and fluid interaction patterns.",
    technologies: ["React", "Tailwind CSS"],
    githubUrl: "#",
    liveUrl: "#",
    imageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    title: "Full Stack Web Application",
    description: "A scalable containerized workspace built with interactive REST endpoints, secure session states, and rich database modeling.",
    technologies: ["React", "Node.js", "MongoDB"],
    githubUrl: "#",
    liveUrl: "#",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"
  }
];

export const SERVICES: Service[] = [
  {
    title: "Data Analytics",
    description: "Extracting actionable insights from complex structured and unstructured datasets to guide strategic engineering."
  },
  {
    title: "Dashboard Development",
    description: "Creating highly interactive business intelligence consoles in Power BI and Tableau with modern visual flow."
  },
  {
    title: "Full Stack Development",
    description: "Designing end-to-end applications with secure backend routing and fluid, robust frontend architecture."
  },
  {
    title: "Frontend Development",
    description: "Translating sophisticated designer wireframes into elegant, responsive React implementations with smooth animations."
  },
  {
    title: "Backend Development",
    description: "Orchestrating microservice APIs using Node.js, Express, and structured database operations."
  },
  {
    title: "AI & Machine Learning Solutions",
    description: "Building, training, and deploying neural classifiers and regression models for automated predictive workflows."
  },
  {
    title: "Web Development",
    description: "Developing blazing-fast modern sites optimized for search indexers and beautiful responsiveness."
  },
  {
    title: "Mobile App Development",
    description: "Crafting expressive, high-performance cross-platform applications using Flutter with adaptive layouts."
  }
];

export const EXPERIENCES: Experience[] = [
  {
    role: "Data Analyst",
    points: [
      "Orchestrated extensive data cleaning pipelines to ensure high-fidelity raw databases.",
      "Engineered bespoke SQL scripts to filter, join, and optimize complex query executions.",
      "Designed dynamic, recruiter-friendly dashboards in Tableau & Power BI reflecting business progress.",
      "Synthesized business intelligence metrics to support automation decision making."
    ]
  },
  {
    role: "Full Stack Developer",
    points: [
      "Created highly responsive, accessible web layouts targeting perfect mobile and desktop breakpoints.",
      "Built structured RESTful APIs with Node.js & Express supporting robust JSON schemas.",
      "Implemented session control systems, standard secure CRUD endpoints, and route guards.",
      "Successfully modeled complex documents and relational tables within MySQL and MongoDB."
    ]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "AI & Data Science Student",
    description: "Actively researching neural models and spatial data science frameworks."
  },
  {
    title: "Full Stack Developer",
    description: "Proven track record of building responsive, clean web apps with modular components."
  },
  {
    title: "Data Analytics Enthusiast",
    description: "Skilled in extracting signals from noise and transforming raw sheets into rich stories."
  },
  {
    title: "Problem Solver",
    description: "Dedicated to elegant algorithms, responsive structures, and beautiful clean code."
  },
  {
    title: "Continuous Learner",
    description: "Constantly upgrading technical stacks to encompass cloud, serverless, and ML advances."
  }
];
