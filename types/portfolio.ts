export interface Stat {
  label: string;
  value: number;
  suffix?: string;
}

export interface Highlight {
  title: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Project {
  title: string;
  country: string;
  category: string;
  website: string;
  description: string;
  technologies: string[];
  image: string;
}

export interface Office {
  type: "Head Office" | "Branch Office" | "Campus Office";
  title: string;
  address: string[];
  phone: string;
  email?: string;
  illustration?: string;
}

export interface OfficialWebsite {
  title: string;
  url: string;
  description: string;
  backgroundImage?: string;
}

export interface InternalProduct {
  title: string;
  url: string;
  description: string;
  backgroundImage?: string;
}

export interface ProcessStage {
  step: number;
  title: string;
  description: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  country: string;
  content: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}
