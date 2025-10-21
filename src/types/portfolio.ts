export interface PersonalInfo {
  name: string;
  title: string;
  about: string;
  email: string;
  phone?: string;
  location: string;
  linkedin?: string;
  github?: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Experience {
  company: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  highlights: string[];
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  location: string;
  gpa?: string;
}

export interface Project {
  name: string;
  description: string;
  technologies: string[];
  github?: string;
  liveUrl?: string;
  highlights: string[];
}

export interface ContactInfo {
  email: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  location: string;
}