export const SITE_CONFIG = {
  name: "Yash Jagani",
  shortName: "YJ.",
  title: "Yash Jagani | Personal Portfolio",
  headline: "Computer Science Student & Web Developer",
  professionalTitle:
    "Computer Science Student | Web Developer | AI & ML Enthusiast",
  intro:
    "I'm Yash Jagani, a Computer Science student passionate about building modern digital experiences and exploring emerging technologies. I enjoy developing websites, solving programming problems and learning about Artificial Intelligence and Machine Learning. I believe in learning by building practical projects and continuously improving my technical skills.",
  heroGreeting: "HELLO, I'M",
  heroSupporting:
    "Passionate about building meaningful digital experiences, exploring AI and creating solutions through technology.",
  heroBadge: "B.Tech CSE · IIIT Vadodara",
  email: "jaganiyash64@gmail.com",
  phone: "+91 8780024512",
  phoneHref: "tel:+918780024512",
  linkedin: "https://www.linkedin.com/in/yashjagani2906",
  github: "https://github.com/jaganiyash",
  location: "IIIT Vadodara, India",
} as const;

export const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "education", label: "Education", href: "#education" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export const ABOUT_PARAGRAPHS = [
  "I'm currently pursuing my third year of B.Tech in Computer Science and Engineering at IIIT Vadodara.",
  "I enjoy transforming ideas into functional websites and exploring technologies that can solve real-world problems.",
  "My primary interests include Web Development, Artificial Intelligence, Machine Learning and Software Development.",
  "I'm continuously learning, experimenting with new technologies and improving my problem-solving abilities through practical projects.",
] as const;

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconName: "code" | "globe" | "wrench" | "sparkles";
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    description: "Core languages used for coursework, algorithms, and software projects.",
    iconName: "code",
    skills: ["Python", "C++", "JavaScript"],
  },
  {
    id: "web-development",
    title: "Web Development",
    description: "Building responsive interfaces and modern web applications.",
    iconName: "globe",
    skills: ["HTML", "CSS", "React", "Next.js"],
  },
  {
    id: "tools",
    title: "Tools",
    description: "Everyday workflow utilities for version control and development.",
    iconName: "wrench",
    skills: ["Git", "GitHub", "VS Code"],
  },
  {
    id: "areas-of-interest",
    title: "Areas of Interest",
    description: "Domains I actively study and explore through hands-on learning.",
    iconName: "sparkles",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Data Science",
      "Problem Solving",
    ],
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "campusiq",
    title: "CampusIQ",
    category: "Web Platform",
    description:
      "A web-based project focused on creating a useful digital platform for campus-related information and experiences.",
    image: "/images/project-campusiq.jpg",
    imageAlt:
      "Abstract dark glass architectural illustration representing the CampusIQ web platform",
    tags: ["Web-Based Project", "Campus Platform"],
    githubUrl: "https://github.com/jaganiyash/campusiq",
  },
  {
    id: "ikhodal-fashion",
    title: "Ikhodal Fashion",
    category: "E-Commerce",
    description:
      "An e-commerce website developed for a fashion business, designed to provide customers with a smooth browsing and shopping experience.",
    image: "/images/project-ikhodal.png",
    imageAlt:
      "Minimalist dark studio product visual representing the Ikhodal Fashion e-commerce website",
    tags: ["E-Commerce", "Live Website"],
    liveUrl: "https://ikhodalfashion.in",
  },
  {
    id: "aarti-imitation",
    title: "Aarti Imitation",
    category: "Business Website",
    description:
      "A business website developed to establish an online presence and showcase imitation jewellery products through an attractive and user-friendly interface.",
    image: "/images/project-aarti.png",
    imageAlt:
      "Refined dark editorial jewellery showcase visual representing the Aarti Imitation website",
    tags: ["Business Website", "Live Website"],
    liveUrl: "https://aartiimitation.in",
  },
];

export const EDUCATION = [
  {
    id: "iiit-vadodara",
    degree: "Bachelor of Technology (B.Tech)",
    branch: "Computer Science and Engineering",
    institution: "Indian Institute of Information Technology Vadodara",
    location: "Gandhinagar, Gujarat, India",
    status: "Third-Year Undergraduate Student",
  },
] as const;

export interface InterestItem {
  id: string;
  title: string;
  description: string;
  iconName: "layers" | "brain" | "cpu" | "terminal" | "compass";
}

export const INTERESTS: InterestItem[] = [
  {
    id: "fullstack",
    title: "Full Stack Web Development",
    description:
      "Crafting clean, responsive user interfaces and dependable web experiences end to end.",
    iconName: "layers",
  },
  {
    id: "ai",
    title: "Artificial Intelligence",
    description:
      "Exploring intelligent systems and how AI-powered tools enhance modern software workflows.",
    iconName: "brain",
  },
  {
    id: "ml",
    title: "Machine Learning",
    description:
      "Learning foundational models, data workflows, and practical applications of ML.",
    iconName: "cpu",
  },
  {
    id: "swe",
    title: "Software Engineering",
    description:
      "Writing structured, maintainable code and strengthening core problem-solving fundamentals.",
    iconName: "terminal",
  },
  {
    id: "exploring",
    title: "Exploring New Technologies",
    description:
      "Staying curious about emerging frameworks, developer tools, and practical engineering patterns.",
    iconName: "compass",
  },
];
