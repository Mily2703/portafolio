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
  Twitter,
} from 'lucide-react';

export const projects = [
  {
    name: 'E-commerce Platform',
    description:
      'A full-featured e-commerce platform with a custom CMS, payment gateway integration, and a responsive user interface.',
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
    name: 'Real-time Chat Application',
    description:
      'A real-time chat application using WebSockets, allowing users to join rooms and communicate instantly.',
    techStack: ['React', 'Node.js', 'Express', 'Socket.IO', 'MongoDB'],
    liveDemoUrl: '#',
    repositoryUrl: '#',
    image: 'project-2',
  },
  {
    name: 'Project Management Tool',
    description:
      'A Kanban-style project management tool with drag-and-drop functionality, user authentication, and team collaboration features.',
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
  { href: '#', icon: Github, label: 'GitHub' },
  { href: '#', icon: Linkedin, label: 'LinkedIn' },
  { href: '#', icon: Twitter, label: 'Twitter' },
];

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#about', label: 'About Me' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];
