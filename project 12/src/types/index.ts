export interface NavItem {
  label: string;
  href: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  technologies: string[];
  link?: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: number;
  name: string;
  company: string;
  testimonial: string;
  imageUrl: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}