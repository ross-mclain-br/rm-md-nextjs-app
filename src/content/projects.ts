import type { StaticImageData } from 'next/image';
import freetyme from '@/images/freetyme.jpg';
import hailIcon from '@/images/hail-icon.png';
import hailMap from '@/images/hail-map.jpg';
import king from '@/images/king.jpg';
import mullIcon from '@/images/mull-icon.png';
import mullReview from '@/images/mull-review.jpg';
import ninja from '@/images/ninja.jpg';
import precision from '@/images/precision.jpg';
import theos from '@/images/theos.jpg';
import wedding from '@/images/wedding.jpg';

export type ProjectKind = 'app' | 'web' | 'game';

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  /** Also the anchor on the Portfolio page, and the slug in old /work links. */
  slug: string;
  kind: ProjectKind;
  title: string;
  color: string;
  image: StaticImageData;
  imageAlt: string;
  imagePosition?: string;
  /** Year, or the version and date for an app. */
  when: string;
  role?: string;
  summary: string;
  link?: ProjectLink;
  /** Shown in place of the link while there is nothing to open. */
  note?: string;
  icon?: StaticImageData;
  /** Takes the full width of the page, with the picture beside the text. */
  wide?: boolean;
  tools: string[];
  caseStudy: { heading: string; body: string }[];
}

export const projects: Project[] = [
  {
    slug: 'mull',
    kind: 'app',
    title: 'Mull',
    color: '#1a62d6',
    icon: mullIcon,
    image: mullReview,
    imageAlt: 'Mull’s Review tab with keep and discard buttons',
    when: 'v0.4.0, December 2026',
    summary: 'Review local git branches the way GitHub’s Files changed tab works.',
    // The release page rather than the .dmg, because it explains how to get past macOS's first-launch block.
    link: {
      label: 'Download for Apple Silicon',
      href: 'https://github.com/ross-mclain-br/rm-md-nextjs-app/releases/tag/mull-v0.4.0'
    },
    tools: ['Tauri', 'Rust', 'React', 'TypeScript', 'Vite'],
    caseStudy: [
      {
        heading: 'What it does',
        body: 'Mark files viewed, and only what changes comes back. Keep or discard an agent’s edits one change at a time.'
      },
      { heading: 'Pull requests', body: 'Comment, approve and merge without leaving the app.' },
      { heading: 'How it’s built', body: 'A Tauri app with a Rust core and a React interface.' }
    ]
  },
  {
    slug: 'hail',
    kind: 'app',
    title: 'Hail',
    color: '#0c7a55',
    icon: hailIcon,
    image: hailMap,
    imageAlt: 'Hail’s map of a phone menu',
    when: 'v0.1.0, December 2026',
    summary: 'Calls your phone menu, presses the keys and tells you exactly which step broke.',
    note: 'Download coming soon',
    tools: ['Tauri', 'Rust', 'React', 'TypeScript', 'Vite'],
    caseStudy: [
      {
        heading: 'What it does',
        body: 'Tests a phone menu with real calls, simulated calls or a recording, and maps every prompt it hears.'
      },
      { heading: 'Coverage', body: 'Shows which menu options you haven’t tested yet.' },
      {
        heading: 'How it’s built',
        body: 'A Tauri app in Rust and React. Speech to text runs on your Mac with whisper.cpp.'
      }
    ]
  },
  {
    slug: 'freetyme',
    kind: 'web',
    title: 'Freetyme',
    color: '#3d0c94',
    image: freetyme,
    imageAlt: 'Freetyme’s week calendar',
    when: '2026, in alpha',
    role: 'Product strategy and full-stack engineering',
    summary: 'Scheduling app where groups find overlapping free time, propose plans in chat and vote together.',
    link: { label: 'Open Freetyme', href: 'https://freetyme.app' },
    wide: true,
    tools: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Convex', 'Vercel'],
    caseStudy: [
      {
        heading: 'Context',
        body: 'Built for groups that want to get together without endless scheduling messages.'
      },
      {
        heading: 'Approach',
        body: 'Import calendars, choose how long you need, and share the best overlapping slot in chat so everyone can vote.'
      },
      {
        heading: 'Result',
        body: 'The winning time goes on everyone’s calendar. It also includes a movie night app, with more planned.'
      }
    ]
  },
  {
    slug: 'precision-equipment-coatings',
    kind: 'web',
    title: 'Precision Equipment Coatings',
    color: '#5a1f22',
    image: precision,
    imageAlt: 'Precision Equipment Coatings home page',
    when: '2023',
    role: 'Full-stack web delivery',
    summary: 'Full modernization of a local business website, with content the shop can edit itself.',
    link: { label: 'Visit the site', href: 'https://precisionequipmentcoatings.com/' },
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Contentful', 'Node.js', 'Vercel'],
    caseStudy: [
      {
        heading: 'Context',
        body: 'The business needed a major update that kept the trust of existing customers.'
      },
      {
        heading: 'Approach',
        body: 'I mapped the original visual language onto a cleaner, more maintainable stack, then added a content editor.'
      },
      {
        heading: 'Result',
        body: 'Content changes go out faster, and the site is more credible to the public.'
      }
    ]
  },
  {
    slug: 'wedding-in-the-woods',
    kind: 'web',
    title: 'Wedding in the Woods',
    color: '#2f4d3b',
    image: wedding,
    imageAlt: 'Wedding in the Woods home page',
    when: '2023',
    role: 'Design, front end and deployment',
    summary: 'Modern venue website that balances atmosphere, clarity and turning visitors into inquiries.',
    link: { label: 'Visit the site', href: 'https://www.weddinginthewoodsmaine.com' },
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Contentful', 'Vercel'],
    caseStudy: [
      {
        heading: 'Context',
        body: 'A full visual refresh that had to keep the venue’s rustic character.'
      },
      {
        heading: 'Approach',
        body: 'Images lead, the copy is concise, and moving around on a phone is easy.'
      },
      { heading: 'Result', body: 'A modern look, with content the owners update themselves.' }
    ]
  },
  {
    slug: 'theos-celebration',
    kind: 'game',
    title: 'Celebration at Theo’s',
    color: '#1d6270',
    image: theos,
    imageAlt: 'Cartoon cats at a party',
    imagePosition: '50% 0',
    when: '2020',
    role: 'Gameplay programming and integration',
    summary: 'Gather party supplies without getting caught. Made in a 48-hour game jam.',
    link: { label: 'Play in the browser', href: '/labs/theos-celebration' },
    tools: ['Unity', 'C#'],
    caseStudy: [
      { heading: 'Context', body: 'Built during a themed jam, under extreme time pressure.' },
      { heading: 'Approach', body: 'Fun moment to moment, with one clear objective.' },
      { heading: 'Result', body: 'Still one of my favorite quick team builds.' }
    ]
  },
  {
    slug: 'king-and-country',
    kind: 'game',
    title: 'King and Country',
    color: '#6b4a2f',
    image: king,
    imageAlt: 'Top-down medieval village',
    imagePosition: '50% 50%',
    when: '2016',
    role: 'Gameplay and systems',
    summary: 'Medieval village sim where you manage resources and the villagers who gather them.',
    link: { label: 'Play in the browser', href: '/labs/king-and-country' },
    tools: ['Unity', 'C#'],
    caseStudy: [
      { heading: 'Context', body: 'Built in the CI2 lab while I was in college.' },
      {
        heading: 'Approach',
        body: 'Simulation systems that interact, instead of scripted scenes.'
      },
      {
        heading: 'Result',
        body: 'It sharpened my software design before I moved into web work.'
      }
    ]
  },
  {
    slug: 'ninja-runner',
    kind: 'game',
    title: 'Ninja Runner',
    color: '#39415c',
    image: ninja,
    imageAlt: 'Ninja Runner gameplay',
    imagePosition: '50% 50%',
    when: '2016',
    role: 'Solo game development',
    summary: 'A quick reflex game about dodging hazards, made for phones.',
    note: 'Temporarily unavailable',
    tools: ['Unity', 'C#'],
    caseStudy: [
      { heading: 'Context', body: 'An early gameplay project from my internship.' },
      {
        heading: 'Approach',
        body: 'Light controls and fast feedback, readable on small screens.'
      },
      { heading: 'Result', body: 'A useful record of my early systems and interaction work.' }
    ]
  }
];

export const getProject = (slug: string): Project => {
  const project = projects.find(item => item.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
};
