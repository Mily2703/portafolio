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
    name: 'projects.peaceapp.name',
    description: 'projects.peaceapp.description',
    techStack: [
      'Vue.js',
      'JavaScript',
      'Node.js',
      'PostgreSQL',
      'Tailwind CSS',
    ],
    liveDemoUrl: 'https://peaceapp-landing-page.netlify.app/',
    repositoryUrl: '#',
    image: 'project-1',
  },
  {
    name: 'projects.recipremia.name',
    description: 'projects.recipremia.description',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    liveDemoUrl: 'https://milagrostongo.github.io/Recipremia-LandingPage/',
    repositoryUrl: '#',
    image: 'project-2',
  },
  {
    name: 'projects.finbalance.name',
    description: 'projects.finbalance.description',
    techStack: ['HTML', 'CSS', 'Tailwind CSS', 'Python', 'Django'],
    liveDemoUrl: 'https://github.com/tf-finanzas-grupo4/finbalance',
    repositoryUrl: '#',
    image: 'project-3',
  },
];

export const skills = [
  { name: 'JavaScript', icon: CodeXml },
  { name: 'TypeScript', icon: Type },
  { name: 'React / Next.js', icon: CodeXml },
  { name: 'Node.js', icon: Server },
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
