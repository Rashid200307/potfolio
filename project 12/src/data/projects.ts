export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string;
  url?: string;
  link?: string;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description: "A modern e-commerce solution with integrated payment processing and inventory management.",
    image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    category: "Web Development",
    url: "https://example.com/ecommerce",
    link: "https://example.com/ecommerce"
  },
  {
    id: "2",
    title: "Portfolio Website",
    description: "A responsive portfolio website to showcase creative work and professional experience.",
    image: "https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    technologies: ["React", "TailwindCSS", "Framer Motion"],
    category: "Web Development",
    url: "https://example.com/portfolio",
    link: "https://example.com/portfolio"
  },
  {
    id: "3",
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates and team features.",
    image: "https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    technologies: ["React", "Firebase", "Redux", "TailwindCSS"],
    category: "Web Application",
    url: "https://example.com/taskapp",
    link: "https://example.com/taskapp"
  },
  {
    id: "4",
    title: "Weather Dashboard",
    description: "A real-time weather dashboard with forecasting and historical data visualization.",
    image: "https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    technologies: ["React", "Chart.js", "OpenWeather API"],
    category: "Data Visualization",
    url: "https://example.com/weather",
    link: "https://example.com/weather"
  }
];