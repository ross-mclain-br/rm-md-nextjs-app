import icons from './tool-icons.json';

export interface ToolIcon {
  /** SVG path on a 24 by 24 grid. Tools without a public logo use a letter. */
  path?: string;
  letter?: string;
  color?: string;
}

export interface Tool extends ToolIcon {
  name: string;
}

const iconsByName: Record<string, ToolIcon> = icons;

const toTool = (name: string): Tool => ({ name, ...iconsByName[name] });

export const techStackRows: Tool[][] = [
  [
    'React',
    'TypeScript',
    'Next.js',
    'Vite',
    'Tailwind CSS',
    'shadcn/ui',
    'Radix UI',
    'Lucide',
    'Framer Motion',
    'Zustand'
  ],
  ['Node.js', 'Bun', 'PostgreSQL', 'MongoDB', 'Apache Kafka', 'Convex', 'Clerk', 'AWS', 'Vercel', 'Railway'],
  ['Tauri', 'Rust', 'Electron', 'Godot', 'Unity', 'Vitest', 'ESLint', 'Prettier', 'Codex', 'Cursor', 'Nvim', 'CMUX']
].map(row => row.map(toTool));

export const portfolioTools: Tool[] = [
  'React',
  'TypeScript',
  'Next.js',
  'Vite',
  'Tailwind CSS',
  'Convex',
  'Vercel',
  'Node.js',
  'Tauri',
  'Rust',
  'Unity',
  'Contentful',
  'C#'
].map(toTool);
