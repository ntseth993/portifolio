export const personalInfo = {
  name: "NTAWUYIRUSHINTEGE Seth",
  title: "Full Stack Developer",
  subtitle: "I build exceptional digital experiences",
  description:
    "Passionate about crafting beautiful, high-performance web applications with modern technologies. Turning complex problems into elegant solutions.",
  email: "seth@example.com",
  phone: "+250 788 123 456",
  location: "Kigali, Rwanda",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
  resume: "#",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Seth&backgroundColor=1e40af",
};

export const skills = [
  {
    category: "Frontend",
    icon: "🎨",
    color: "#3b82f6",
    items: [
      { name: "React", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Next.js", level: 88 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Framer Motion", level: 82 },
    ],
  },
  {
    category: "Backend",
    icon: "⚙️",
    color: "#60a5fa",
    items: [
      { name: "Node.js", level: 90 },
      { name: "Python", level: 85 },
      { name: "PostgreSQL", level: 87 },
      { name: "Redis", level: 78 },
      { name: "GraphQL", level: 80 },
    ],
  },
  {
    category: "DevOps & Tools",
    icon: "🚀",
    color: "#93c5fd",
    items: [
      { name: "Docker", level: 82 },
      { name: "AWS", level: 75 },
      { name: "Git", level: 95 },
      { name: "CI/CD", level: 78 },
      { name: "Linux", level: 85 },
    ],
  },
];

export const techStack = [
  "React", "TypeScript", "Node.js", "Python", "Next.js",
  "PostgreSQL", "MongoDB", "Redis", "Docker", "AWS",
  "GraphQL", "REST API", "Tailwind CSS", "Git", "Linux",
  "Webpack", "Vite", "Jest", "Cypress", "Figma",
];

export const projects = [
  {
    id: 1,
    title: "CloudSync Dashboard",
    description:
      "A real-time cloud infrastructure monitoring dashboard with WebSocket updates, interactive charts, and automated alerting for 50+ cloud services.",
    longDescription:
      "Built with React, TypeScript, and D3.js for visualizations. Features real-time WebSocket connections, role-based access control, and integrates with AWS, GCP, and Azure APIs.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    tags: ["React", "TypeScript", "Node.js", "WebSocket", "D3.js", "AWS"],
    category: "Full Stack",
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
    color: "#3b82f6",
  },
  {
    id: 2,
    title: "AI Content Studio",
    description:
      "An AI-powered content creation platform leveraging GPT-4 for writing assistance, image generation, and SEO optimization with a collaborative workspace.",
    longDescription:
      "Full-stack application with Next.js, Python FastAPI backend, OpenAI integration, and real-time collaboration via operational transforms.",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    tags: ["Next.js", "Python", "OpenAI", "FastAPI", "PostgreSQL"],
    category: "AI/ML",
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
    color: "#1d4ed8",
  },
  {
    id: 3,
    title: "E-Commerce Platform",
    description:
      "A scalable multi-vendor marketplace with real-time inventory, payment processing, analytics dashboard, and mobile-first design supporting 10k+ products.",
    longDescription:
      "Microservices architecture with Node.js, Stripe payments, Redis caching, and Elasticsearch for product search. Handles 1M+ monthly transactions.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    tags: ["React", "Node.js", "Stripe", "Redis", "MongoDB", "Docker"],
    category: "Full Stack",
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
    color: "#60a5fa",
  },
  {
    id: 4,
    title: "DevOps Automation Suite",
    description:
      "Infrastructure-as-code toolkit automating deployment pipelines, environment provisioning, and monitoring setup across multiple cloud providers.",
    longDescription:
      "Python CLI with Terraform integration, GitHub Actions workflows, and a React dashboard for pipeline visualization and log streaming.",
    image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80",
    tags: ["Python", "Terraform", "Docker", "GitHub Actions", "AWS"],
    category: "DevOps",
    github: "https://github.com",
    live: "https://example.com",
    featured: false,
    color: "#2563eb",
  },
  {
    id: 5,
    title: "Real-Time Chat App",
    description:
      "Encrypted messaging platform with end-to-end encryption, video calls, file sharing, and support for 100k+ concurrent users.",
    longDescription:
      "Built with Socket.io, WebRTC for video, Signal protocol for encryption. Redis pub/sub for scalable message routing.",
    image: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800&q=80",
    tags: ["React", "Socket.io", "WebRTC", "Node.js", "Redis"],
    category: "Full Stack",
    github: "https://github.com",
    live: "https://example.com",
    featured: false,
    color: "#93c5fd",
  },
  {
    id: 6,
    title: "Blockchain Analytics",
    description:
      "DeFi analytics platform tracking 200+ protocols across multiple chains with real-time price feeds, portfolio tracking, and yield optimization insights.",
    longDescription:
      "Web3 integration with ethers.js, The Graph protocol for indexed data, Python data pipelines, and interactive charts with Recharts.",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80",
    tags: ["React", "Web3.js", "Python", "The Graph", "PostgreSQL"],
    category: "Web3",
    github: "https://github.com",
    live: "https://example.com",
    featured: false,
    color: "#1e40af",
  },
];

export const experience = [
  {
    id: 1,
    role: "Senior Full Stack Engineer",
    company: "TechCorp Inc.",
    location: "Kigali, Rwanda",
    period: "2022 – Present",
    description:
      "Leading frontend architecture for a SaaS platform serving 500k+ users. Drove a 40% performance improvement through code splitting, lazy loading, and CDN optimization. Mentoring a team of 5 junior developers.",
    tags: ["React", "TypeScript", "Node.js", "AWS", "PostgreSQL"],
    color: "#3b82f6",
  },
  {
    id: 2,
    role: "Full Stack Developer",
    company: "StartupXYZ",
    location: "Remote",
    period: "2020 – 2022",
    description:
      "Built the core product from scratch — from MVP to 50k users in 18 months. Implemented real-time features with WebSockets, designed the database schema, and set up CI/CD pipelines on AWS.",
    tags: ["React", "Python", "Django", "Docker", "Redis"],
    color: "#1d4ed8",
  },
  {
    id: 3,
    role: "Frontend Developer",
    company: "Digital Agency Co.",
    location: "Nairobi, Kenya",
    period: "2018 – 2020",
    description:
      "Developed 20+ client websites and web applications, focusing on performance, accessibility, and cross-browser compatibility. Specialized in React, Vue.js, and animation-heavy UIs.",
    tags: ["React", "Vue.js", "GSAP", "CSS", "Figma"],
    color: "#60a5fa",
  },
  {
    id: 4,
    role: "Junior Web Developer",
    company: "Web Solutions Ltd.",
    location: "Kampala, Uganda",
    period: "2016 – 2018",
    description:
      "Maintained and enhanced WordPress/Shopify sites for 30+ clients. Built custom plugins and themes, implemented SEO best practices, and introduced modern JavaScript tooling to the team.",
    tags: ["JavaScript", "PHP", "WordPress", "MySQL", "jQuery"],
    color: "#93c5fd",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "CTO at TechCorp Inc.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah&backgroundColor=1d4ed8",
    text: "Seth is one of the most talented engineers I've worked with. Their ability to translate complex business requirements into elegant technical solutions is remarkable. They consistently deliver high-quality work ahead of schedule.",
  },
  {
    id: 2,
    name: "Marcus Johnson",
    role: "Founder at StartupXYZ",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus&backgroundColor=3b82f6",
    text: "Hiring Seth was the best decision we made. They built our entire platform from scratch and it scaled beautifully. Their technical expertise combined with product intuition made them an invaluable part of our team.",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    role: "Product Lead at InnovateCo",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma&backgroundColor=1e40af",
    text: "Seth has an incredible eye for detail and a deep understanding of user experience. The dashboards they built for us are both beautiful and highly functional. Our customers constantly praise the UI.",
  },
];

export const stats = [
  { label: "Years Experience", value: "8+", icon: "📅" },
  { label: "Projects Shipped", value: "50+", icon: "🚀" },
  { label: "Happy Clients", value: "30+", icon: "🤝" },
  { label: "GitHub Stars", value: "2.4k", icon: "⭐" },
];
