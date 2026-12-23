'use client';

import { useState } from 'react';
import styles from './portfolio.module.css';
import { ProjectCard } from './project-card';
import { LaneDot, LaneLine, Rail } from '@/components/lane';
import { ToolLabel } from '@/components/tool-label';
import type { Project, ProjectKind } from '@/content/projects';
import type { Tool } from '@/content/tools';

const sections: { id: string; kind: ProjectKind; title: string; color: string }[] = [
  { id: 'apps', kind: 'app', title: 'Mac apps', color: '#5b9bff' },
  { id: 'web', kind: 'web', title: 'Web apps and client sites', color: '#ff9a5c' },
  { id: 'games', kind: 'game', title: 'Games from the lab', color: '#ffdc5e' }
];

const describeCount = (shown: number, total: number, tool: string | null) =>
  tool ? `${shown} of ${total} projects use ${tool}` : `${total} projects`;

interface PortfolioGridProps {
  projects: Project[];
  tools: Tool[];
}

export const PortfolioGrid = ({ projects, tools }: PortfolioGridProps) => {
  const [tool, setTool] = useState<string | null>(null);
  const shown = projects.filter(project => !tool || project.tools.includes(tool));

  return (
    <>
      <section className="flex flex-col gap-3 pt-2.5 pb-[26px]">
        <h1 className="page-title pixel pixel-edge">Portfolio</h1>
        <p className="max-w-[44em] text-pretty text-muted">
          Mac apps, web apps, client sites and games. Pick a tool to see what I’ve built with it.
        </p>
        <div className={styles.filters} role="group" aria-label="Filter by tool">
          {tools.map(item => (
            <button
              key={item.name}
              type="button"
              className="choice"
              aria-pressed={item.name === tool}
              onClick={() => setTool(item.name === tool ? null : item.name)}
            >
              <ToolLabel tool={item} />
            </button>
          ))}
        </div>
        <p className={styles.count} aria-live="polite">
          <span>{describeCount(shown.length, projects.length, tool)}</span>
          {tool ? (
            <button type="button" className="text-button" onClick={() => setTool(null)}>
              Show everything
            </button>
          ) : null}
        </p>
      </section>

      {sections.map(section => {
        const items = shown.filter(project => project.kind === section.kind);
        if (items.length === 0) return null;

        return (
          <section key={section.kind} id={section.id} className={styles.section}>
            <Rail>
              <LaneLine color={section.color} top="14px" />
              <LaneDot color={section.color} />
            </Rail>
            <div className={styles.sectionBody}>
              <h2 className="display section-title mb-4">{section.title}</h2>
              <div className={styles.grid}>
                {items.map(project => (
                  <ProjectCard key={project.slug} project={project} alone={items.length === 1} />
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
};
