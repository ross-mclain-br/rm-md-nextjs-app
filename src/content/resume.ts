import { employers, type Employer } from './employers';

export interface ResumeRole {
  when: string;
  title: string;
  employer: Employer;
  education?: boolean;
  skills: string[];
  points: string[];
}

export const resumeSummary =
  'Full-stack engineer in Portland, Maine, with over 8 years of experience. I build interfaces in React and TypeScript, and the Node.js, PostgreSQL and AWS services behind them.';

/** Newest first. */
export const resumeRoles: ResumeRole[] = [
  {
    when: 'Jun 2026 to now',
    title: 'AWS Connect Engineer @ Wedgewood',
    employer: employers.wedgewood,
    skills: ['React', 'TypeScript', 'JavaScript', 'Express', 'Kafka', 'MongoDB', 'AWS'],
    points: [
      'Improving AWS Connect for the team first, then branching out to more projects.',
      'Working in React, TypeScript, Express, Kafka and MongoDB.'
    ]
  },
  {
    when: 'Sep 2024 to Jun 2026',
    title: 'Senior Full Stack Engineer @ Tyler Technologies',
    employer: employers.tyler,
    skills: ['React', 'TypeScript', 'JavaScript', 'Node.js', 'Express', 'PostgreSQL', 'SQL', 'AWS', 'Kubernetes'],
    points: [
      'Moved the team off deprecated frameworks and onto a modern component-based stack, with a working template and training.',
      'Replaced aging apps with faster full-stack versions in React, TypeScript, Express and PostgreSQL.',
      'Worked with teams across the company to bring automated workflows into the service catalog.',
      'Improved uptime, performance and security with CloudFront, RDS, EKS and API Gateway.'
    ]
  },
  {
    when: 'Oct 2022 to Sep 2024',
    title: 'Tech Lead @ Blue Rabbit Veterinary',
    employer: employers.blueRabbit,
    skills: [
      'React',
      'TypeScript',
      'JavaScript',
      'Node.js',
      'Express',
      'GraphQL',
      'PostgreSQL',
      'SQL',
      'MongoDB',
      'Kafka'
    ],
    points: [
      'Cut order to delivery time to minutes with an approval flow across Salesforce, Kafka, pharmacy software and our vet portal.',
      'Managed a team of 5 engineers: refined tickets, reviewed code and guided technical decisions.',
      'Made prescribing 80% faster with product search built on React and PostgreSQL.',
      'Added embedded financial reporting, and better performance monitoring and error tracking, to the portal.'
    ]
  },
  {
    when: 'Jun 2022 to Oct 2022',
    title: 'Senior Software Engineer @ Blue Rabbit Veterinary',
    employer: employers.blueRabbit,
    skills: [
      'React',
      'TypeScript',
      'JavaScript',
      'Node.js',
      'Express',
      'GraphQL',
      'PostgreSQL',
      'SQL',
      'MongoDB',
      'Kafka'
    ],
    points: [
      'Built features end to end with React, GraphQL, Express, PostgreSQL, MongoDB and Kafka.',
      'Reduced duplicate React code by up to 75% by refactoring to shared components.',
      'Added a client search that covers our own database and outside practice software, so vets can import patients easily.'
    ]
  },
  {
    when: 'Mar 2021 to Jun 2022',
    title: 'Senior DevOps Engineer @ Tyler Technologies',
    employer: employers.tyler,
    skills: ['C#', 'JavaScript', 'AWS', 'Terraform'],
    points: [
      'Connected Terraform, GitHub and AWS to the service catalog, so clients can request whole AWS environments from a simple interface.',
      'Built a UI generated from JSON, so Terraform developers could change what a form asks without waiting on a development cycle.',
      'Led several application projects and worked other teams’ feedback into them.'
    ]
  },
  {
    when: 'May 2018 to Mar 2021',
    title: 'DevOps Engineer @ Tyler Technologies',
    employer: employers.tyler,
    skills: ['C#', 'GraphQL', 'SQL', 'Kubernetes', 'Docker'],
    points: [
      'Cut the work of building a GraphQL API by 99% with a C# toolkit that generates the files from a database schema.',
      'Built an outage tracker with live chat, so support staff could solve critical problems faster and write postmortems.',
      'Built a configuration system that let people request virtual machines without deep technical knowledge.',
      'Deployed and monitored apps in Kubernetes and Docker.'
    ]
  },
  {
    when: 'May 2017 to May 2018',
    title: 'Software Development Intern @ Tyler Technologies',
    employer: employers.tyler,
    skills: ['C#', 'SQL'],
    points: [
      'Built an alerting app with user groups, tags and saved email templates.',
      'Built a maintenance window tool that notifies affected clients.',
      'Modernized the time tracking app used by internal teams.'
    ]
  },
  {
    when: '2013 to 2018',
    title: 'B.S. in Computer Science @ University of Southern Maine',
    employer: employers.usm,
    education: true,
    skills: ['C#'],
    points: []
  }
];

export const skillGroups = [
  { name: 'Front end', skills: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS'] },
  { name: 'Back end', skills: ['Node.js', 'Express', 'GraphQL', 'C#'] },
  { name: 'Data', skills: ['PostgreSQL', 'SQL', 'MongoDB', 'Kafka'] },
  { name: 'Cloud', skills: ['AWS', 'Kubernetes', 'Docker', 'Terraform'] }
];
