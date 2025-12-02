// Portfolio Data Types
export interface PortfolioData {
  username: string;
  theme?: string;
  about?: string;
  skills?: string[];
  experience?: ExperienceItem[];
  projects?: ProjectItem[];
  blog?: BlogPost[];
  social?: SocialLinks;
  contact?: ContactInfo;
}

// Experience Types
export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  technologies?: string[];
}

// Project Types
export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  technologies?: string[];
  link?: string;
  github?: string;
  image?: string;
}

// Blog Types
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime?: string;
  link?: string;
  tags?: string[];
}

// Social Links Types
export interface SocialLinks {
  linkedin?: string;
  github?: string;
  twitter?: string;
  email?: string;
  website?: string;
}

// Contact Types
export interface ContactInfo {
  email: string;
  phone?: string;
  location?: string;
}

// Form Types
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
