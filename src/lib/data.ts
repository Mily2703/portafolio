import {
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

export type Project = {
  key: string;
  techStack: string[];
  demoUrl?: string;
  repositoryUrl?: string;
  image: string;
};

export const projects: Project[] = [
  {
    key: 'gwm',
    techStack: ['Angular', 'Spring', 'PostgreSQL', 'Tailwind CSS'],
    demoUrl:
      'https://upc-2402-1asi0572-2939-growwithme.github.io/Landing-Page-Grow-With-Me/',
    image: 'project-1',
  },
  {
    key: 'peaceapp',
    techStack: ['Vue.js', 'JavaScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    demoUrl: 'https://peaceapp-landing-page.netlify.app/',
    image: 'project-2',
  },
  {
    key: 'recipremia',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'https://milagrostongo.github.io/Recipremia-LandingPage/',
    image: 'project-3',
  },
  {
    key: 'finbalance',
    techStack: ['HTML', 'CSS', 'Tailwind CSS', 'Python', 'Django'],
    repositoryUrl: 'https://github.com/tf-finanzas-grupo4/finbalance',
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
  { href: '#home', key: 'home' },
  { href: '#portfolio', key: 'portfolio' },
  { href: '#about', key: 'aboutme' },
  { href: '#journey', key: 'journey' },
  { href: '#skills', key: 'skills' },
  { href: '#contact', key: 'contact' },
];

export type TimelineItem = {
  key: string;
  type: 'education' | 'work';
  highlights: number;
};

// Text for each item lives in locales/*/translation.json under journey.items.<key>
export const timeline: TimelineItem[] = [
  { key: 'upc', type: 'education', highlights: 2 },
  { key: 'tailoy', type: 'work', highlights: 3 },
];

export const softSkills = ['communication', 'teamwork', 'adaptability', 'proactivity', 'empathy'];
