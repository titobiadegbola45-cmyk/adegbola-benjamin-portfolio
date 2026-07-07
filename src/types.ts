export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  url: string;
  githubUrl?: string;
  image: string;
  featured: boolean;
  category: 'frontend' | 'fullstack' | 'mobile';
}

export interface Skill {
  name: string;
  category: 'languages' | 'frontend' | 'backend' | 'tools' | 'soft-skills';
  level: number; // 0-100 percentage
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company?: string;
  avatar: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
