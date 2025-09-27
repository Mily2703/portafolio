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
  Smartphone,
  Layers,
  Leaf,
  DatabaseZap,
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
    { name: 'React', icon: CodeXml },
    { name: 'Angular', icon: CodeXml },
    { name: 'Vue.js', icon: CodeXml },
    { name: 'Python', icon: CodeXml },
    { name: 'Java', icon: CodeXml },
    { name: '.NET', icon: Server },
    { name: 'Spring', icon: Leaf },
    { name: 'Flutter', icon: Smartphone },
    { name: 'SQL', icon: Database },
    { name: 'NoSQL', icon: DatabaseZap },
    { name: 'Git', icon: GitMerge },
  ];

export const socialLinks = [
  { href: '#', icon: Github, label: 'GitHub' },
  { href: '#', icon: Linkedin, label: 'LinkedIn' },
  { href: '#', icon: Instagram, label: 'Instagram' },
];

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#about', label: 'About Me' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];
