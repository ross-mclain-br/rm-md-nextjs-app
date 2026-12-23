import { employers, type Employer } from './employers';

export type Lane = 'jobs' | 'apps' | 'web' | 'games';

/** Column (0 is the main line) and color of each line in the timeline. */
export const lanes: Record<Lane, { column: number; color: string }> = {
  jobs: { column: 0, color: '#8fe6ff' },
  apps: { column: 1, color: '#5b9bff' },
  web: { column: 2, color: '#ff9a5c' },
  games: { column: 3, color: '#ffdc5e' }
};

interface BaseEntry {
  id: string;
  lane: Lane;
  when: string;
  about: string;
}

export interface JobEntry extends BaseEntry {
  lane: 'jobs';
  title: string;
  employer: Employer;
}

export interface ProjectEntry extends BaseEntry {
  lane: Exclude<Lane, 'jobs'>;
  /** A slug from projects.ts, which holds the title, picture and link. */
  project: string;
  /** Used for the dot, date and button instead of the lane's color. */
  color?: string;
  /** Gives the picture more room than the text. */
  large?: boolean;
  /** This line of work has ended, so it joins the main line here. */
  merged?: boolean;
}

export type TimelineEntry = JobEntry | ProjectEntry;

/** Newest first. */
export const timeline: TimelineEntry[] = [
  {
    id: 'mull',
    lane: 'apps',
    project: 'mull',
    large: true,
    when: 'December 2026, v0.4.0',
    about:
      'Mull is a fast Mac app for reviewing local git branches the way GitHub’s Files changed tab works. Mark a file viewed and it only comes back when it changes. Keep or discard an agent’s edits one at a time, then comment, approve and merge without leaving the app.'
  },
  {
    id: 'hail',
    lane: 'apps',
    project: 'hail',
    color: '#25d695',
    large: true,
    when: 'December 2026, v0.1.0',
    about:
      'Hail calls your phone menu, listens to what it says and presses the keys, then tells you exactly which step broke. It maps every prompt it hears and shows which options you haven’t tested yet. Speech to text runs on your Mac.'
  },
  {
    id: 'freetyme',
    lane: 'web',
    project: 'freetyme',
    when: '2026, in alpha',
    about:
      'Freetyme helps a group find time to get together. Everyone imports a calendar, and it finds the free time they share. Plans are proposed and voted on right in the chat, with a movie night picker for the same group.'
  },
  {
    id: 'wedgewood',
    lane: 'jobs',
    employer: employers.wedgewood,
    when: 'June 2026 to now',
    title: 'AWS Connect Engineer @ Wedgewood',
    about:
      'Improving AWS Connect for the team first, then branching out to more projects in React, TypeScript, Kafka and MongoDB.'
  },
  {
    id: 'tyler-senior-full-stack',
    lane: 'jobs',
    employer: employers.tyler,
    when: '2024 to 2026',
    title: 'Senior Full Stack Engineer @ Tyler Technologies',
    about: 'Returned to modernize existing products and launch new initiatives with React, TypeScript, Express and AWS.'
  },
  {
    id: 'precision',
    lane: 'web',
    project: 'precision-equipment-coatings',
    when: '2023',
    about:
      'A full modernization of a local business website that keeps the look its customers already trust. The shop edits its own content, so changes go live faster.'
  },
  {
    id: 'wedding',
    lane: 'web',
    project: 'wedding-in-the-woods',
    when: '2023',
    about:
      'A visual refresh for a wedding venue that keeps its rustic character. Key details and booking are easier to find, especially on a phone, and the owners update the content themselves.'
  },
  {
    id: 'blue-rabbit',
    lane: 'jobs',
    employer: employers.blueRabbit,
    when: '2022 to 2024',
    title: 'Senior Engineer, then Tech Lead @ Blue Rabbit Veterinary',
    about:
      'Led delivery of the Practice Portal, with order approvals tied into Salesforce and event workflows on Kafka, while scaling architecture and team standards.'
  },
  {
    id: 'tyler-senior-devops',
    lane: 'jobs',
    employer: employers.tyler,
    when: '2021 to 2022',
    title: 'Senior DevOps Engineer @ Tyler Technologies',
    about:
      'Led development and planning on several major applications, presented progress to stakeholders and guided newer teammates.'
  },
  {
    id: 'theos',
    lane: 'games',
    project: 'theos-celebration',
    merged: true,
    when: '2020, 48-hour game jam',
    about:
      'Gather party supplies without getting caught. I made it with artists and musicians in a 48-hour game jam, and it was later ported to the web.'
  },
  {
    id: 'tyler-devops',
    lane: 'jobs',
    employer: employers.tyler,
    when: '2018 to 2021',
    title: 'DevOps Engineer @ Tyler Technologies',
    about:
      'Built full-stack features with C#, GraphQL, Kubernetes and SQL, supported production and became the primary developer for user-facing work.'
  },
  {
    id: 'tyler-intern',
    lane: 'jobs',
    employer: employers.tyler,
    when: '2017',
    title: 'Software Development Intern @ Tyler Technologies',
    about: 'Shipped internal web tools in C# and ASP.NET that made daily work easier for the hosting teams.'
  },
  {
    id: 'king',
    lane: 'games',
    project: 'king-and-country',
    when: '2016',
    about:
      'A medieval village sim where villagers eat, sleep and haul lumber while you manage the resources they gather. I built it in C# and Unity at the CI2 lab in college.'
  },
  {
    id: 'usm',
    lane: 'jobs',
    employer: employers.usm,
    when: '2013, initial commit',
    title: 'Computer Science @ University of Southern Maine',
    about: 'Learned the fundamentals, built games in Unity and deployed my first production website.'
  }
];
