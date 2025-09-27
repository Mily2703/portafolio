import {
  GitMerge,
  Smartphone,
  Leaf,
  Database,
  DatabaseZap,
  Server,
  CodeXml,
  Github,
  Linkedin,
  Instagram,
} from 'lucide-react';
import {
  IconAngular,
  IconDotNet,
  IconFlutter,
  IconGit,
  IconJava,
  IconJavascript,
  IconMongoDB,
  IconMySQL,
  IconPython,
  IconReact,
  IconSpring,
  IconVue,
} from '@/components/skill-icons';

export const projects = [
  {
    name: 'projects.gwm.name',
    description: 'projects.gwm.description',
    techStack: ['Angular', 'Spring', 'PostgreSQL', 'Tailwind CSS'],
    liveDemoUrl:
      'https://upc-2402-1asi0572-2939-growwithme.github.io/Landing-Page-Grow-With-Me/',
    repositoryUrl: '#',
    image: 'project-1',
  },
  {
    name: 'projects.peaceapp.name',
    description: 'projects.peaceapp.description',
    techStack: ['Vue.js', 'JavaScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    liveDemoUrl: 'https://peaceapp-landing-page.netlify.app/',
    repositoryUrl: '#',
    image: 'project-2',
  },
  {
    name: 'projects.recipremia.name',
    description: 'projects.recipremia.description',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    liveDemoUrl: 'https://milagrostongo.github.io/Recipremia-LandingPage/',
    repositoryUrl: '#',
    image: 'project-3',
  },
  {
    name: 'projects.finbalance.name',
    description: 'projects.finbalance.description',
    techStack: ['HTML', 'CSS', 'Tailwind CSS', 'Python', 'Django'],
    liveDemoUrl: 'https://github.com/tf-finanzas-grupo4/finbalance',
    repositoryUrl: '#',
    image: 'project-4',
  },
];

export const skills = [
  { name: 'JavaScript', icon: IconJavascript },
  { name: 'React', icon: IconReact },
  { name: 'Angular', icon: IconAngular },
  { name: 'Vue.js', icon: IconVue },
  { name: 'Python', icon: IconPython },
  { name: 'Java', icon: IconJava },
  { name: '.NET', icon: IconDotNet },
  { name: 'Spring', icon: IconSpring },
  { name: 'Flutter', icon: IconFlutter },
  { name: 'SQL', icon: IconMySQL },
  { name: 'NoSQL', icon: IconMongoDB },
  { name: 'Git', icon: IconGit },
];

export const socialLinks = [
  { href: 'https://github.com/MilagrosTongo', icon: Github, label: 'GitHub' },
  {
    href: 'https://www.linkedin.com/in/milagros-tongo-6693b933b/',
    icon: Linkedin,
    label: 'LinkedIn',
  },
  {
    href: 'https://www.instagram.com/mily.u_u/',
    icon: Instagram,
    label: 'Instagram',
  },
];

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#about', label: 'About Me' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];
