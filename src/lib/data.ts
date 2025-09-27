import {
  CodeXml,
  Database,
  Server,
  GitMerge,
  Combine,
  Wind,
  Type,
  Github,
  Linkedin,
  Instagram,
} from 'lucide-react';

export const projects = [
  {
    name: 'projects.ecommerce.name',
    description: 'projects.ecommerce.description',
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Tailwind CSS',
    ],
    liveDemoUrl: '#',
    repositoryUrl: '#',
    image: 'project-1',
  },
  {
    name: 'projects.chat.name',
    description: 'projects.chat.description',
    techStack: ['React', 'Node.js', 'Express', 'Socket.IO', 'MongoDB'],
    liveDemoUrl: '#',
    repositoryUrl: '#',
    image: 'project-2',
  },
  {
    name: 'projects.management.name',
    description: 'projects.management.description',
    techStack: ['Vue.js', 'Firebase', 'Vuetify'],
    liveDemoUrl: '#',
    repositoryUrl: '#',
    image: 'project-3',
  },
];

export const skills = [
  { name: 'JavaScript', icon: CodeXml },
  { name: 'TypeScript', icon: Type },
  { name: 'React / Next.js', icon: CodeXml },
  { name: 'Node.js / Express', icon: Server },
  { name: 'SQL / NoSQL', icon: Database },
  { name: 'GraphQL / REST', icon: Combine },
  { name: 'Tailwind CSS', icon: Wind },
  { name: 'Git & GitHub', icon: GitMerge },
];

export const socialLinks = [
  { href: 'https://github.com/MilagrosTongo', icon: Github, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/milagros-tongo-6693b933b/', icon: Linkedin, label: 'LinkedIn' },
  { href: 'https://www.instagram.com/mily.u_u/', icon: Instagram, label: 'Instagram' },
];

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#about', label: 'About Me' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];
