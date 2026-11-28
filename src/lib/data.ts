import type { ComponentType, SVGProps } from 'react';
import {
  CodeXml,
  LayoutTemplate,
  Server,
  Workflow,
  Wrench,
  Database,
  TestTube,
  Sprout,
  MapPinned,
  Github,
  Linkedin,
  Instagram,
} from 'lucide-react';
import {
  IconAngular,
  IconDotNet,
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
  /** id in placeholder-images.json; without it the card shows the generated cover below */
  image?: string;
  /** Generated cover for projects without a screenshot: an icon and a few code-like lines */
  cover?: {
    icon: ComponentType<SVGProps<SVGSVGElement>>;
    lines: string[];
  };
  /** Highlighted card with a badge (translation key projects.badges.<value>) */
  featured?: 'thesis';
};

export const projects: Project[] = [
  {
    key: 'yakuflow',
    featured: 'thesis',
    techStack: ['React', 'Vite', 'Three.js', 'Leaflet', 'ONNX Runtime', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Python', 'Random Forest', 'Docker'],
    repositoryUrl: 'https://github.com/Irrigation-Peru/yakuflow-app',
    cover: {
      icon: Sprout,
      lines: [
        'yakuflow ▸ campaña agrícola',
        '  1. estudios del sitio ✓',
        '  5. cultivo → Random Forest ✓',
        '  8. red de riego → modelo sustituto ✓',
        '  9. informe ✓',
      ],
    },
  },
  {
    key: 'peaceapp',
    techStack: ['Vue 3', 'Vite', 'Java 21', 'Spring Boot', 'PostgreSQL', 'Docker', 'Kubernetes (AKS)', 'Azure', 'Terraform', 'Helm', 'GitHub Actions', 'SonarCloud'],
    demoUrl: 'https://peaceapp.angelanampa.dev',
    repositoryUrl: 'https://github.com/PeaceApp-UPC-17433',
    cover: {
      icon: MapPinned,
      lines: [
        'peaceapp ▸ microservicios',
        '  identity · incident · trust ✓',
        '  mapa + mapa de calor ✓',
        '  Azure AKS · Terraform · Helm ✓',
      ],
    },
  },
  {
    key: 'serenity',
    techStack: ['Java', 'Serenity BDD', 'Cucumber', 'Selenium', 'REST Assured', 'GitHub Actions'],
    repositoryUrl: 'https://github.com/Mily2703/serenity-qa-banca',
    cover: {
      icon: TestTube,
      lines: [
        'Característica: Transferencias',
        '  Escenario: transferir entre cuentas',
        '    Cuando transfiere a otra cuenta',
        '    Entonces ve el saldo actualizado ✓',
      ],
    },
  },
  {
    key: 'gwm',
    techStack: ['Angular', 'Spring', 'PostgreSQL', 'Tailwind CSS'],
    demoUrl:
      'https://upc-2402-1asi0572-2939-growwithme.github.io/Landing-Page-Grow-With-Me/',
    image: 'project-1',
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
  /** number of bullets for a featured project inside this item (journey.items.<key>.featured) */
  featured?: number;
};

// Text for each item lives in locales/*/translation.json under journey.items.<key>
export const timeline: TimelineItem[] = [
  { key: 'mibanco', type: 'work', highlights: 4, featured: 2 },
  { key: 'upc', type: 'education', highlights: 3 },
];

export type SkillItem = {
  name: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  /** Used in production at Mibanco (per CV) */
  prod?: boolean;
};

export type SkillGroup = {
  key: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  wide?: boolean;
  items: SkillItem[];
};

// Titles and descriptions live in locales/*/translation.json under skills.groups.<key>
export const skillGroups: SkillGroup[] = [
  {
    key: 'languages',
    icon: CodeXml,
    items: [
      { name: 'Python', icon: IconPython, prod: true },
      { name: 'SQL', prod: true },
      { name: 'PL/SQL', prod: true },
      { name: 'Java', icon: IconJava },
      { name: 'C#', icon: IconDotNet },
      { name: 'JavaScript', icon: IconJavascript, prod: true },
      { name: 'HTML', prod: true },
      { name: 'CSS', prod: true },
    ],
  },
  {
    key: 'backend',
    icon: Server,
    items: [
      { name: 'Flask', prod: true },
      { name: 'Spring Boot', icon: IconSpring },
      { name: '.NET', icon: IconDotNet },
      { name: 'Node.js' },
      { name: 'Express' },
      { name: 'Prisma' },
      { name: 'APIs REST' },
      { name: 'JSON' },
    ],
  },
  {
    key: 'frontend',
    icon: LayoutTemplate,
    items: [
      { name: 'React', icon: IconReact },
      { name: 'Angular', icon: IconAngular },
      { name: 'Vue.js', icon: IconVue },
      { name: 'Vite' },
      { name: 'Three.js' },
      { name: 'Leaflet' },
      { name: 'Tailwind CSS' },
    ],
  },
  {
    key: 'databases',
    icon: Database,
    items: [
      { name: 'Oracle', prod: true },
      { name: 'PostgreSQL' },
      { name: 'MySQL', icon: IconMySQL },
      { name: 'MongoDB', icon: IconMongoDB },
    ],
  },
  {
    key: 'data',
    icon: Workflow,
    items: [
      { name: 'Databricks Jobs', prod: true },
      { name: 'Databricks Dashboards', prod: true },
      { name: 'Spark SQL', prod: true },
      { name: 'pandas', prod: true },
      { name: 'Random Forest' },
      { name: 'ONNX' },
    ],
  },
  {
    key: 'testing',
    icon: TestTube,
    items: [
      { name: 'Serenity BDD' },
      { name: 'Cucumber' },
      { name: 'Selenium' },
      { name: 'REST Assured' },
      { name: 'skills.items.simulation', prod: true },
      { name: 'skills.items.rootCause', prod: true },
    ],
  },
  {
    key: 'tools',
    icon: Wrench,
    wide: true,
    items: [
      { name: 'Git', icon: IconGit },
      { name: 'GitHub' },
      { name: 'GitHub Actions' },
      { name: 'Maven' },
      { name: 'Docker' },
      { name: 'Kubernetes' },
      { name: 'Terraform' },
      { name: 'Azure' },
      { name: 'Scrum' },
      { name: 'Claude' },
      { name: 'GitHub Copilot' },
    ],
  },
];
