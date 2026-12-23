'use client';

import Image from 'next/image';
import { useEffect, useId, useState } from 'react';
import styles from './portfolio.module.css';
import { SmartLink } from '@/components/smart-link';
import type { Project } from '@/content/projects';

interface ProjectCardProps {
  project: Project;
  /** The only card in its section, so an app can use the full width. */
  alone: boolean;
}

export const ProjectCard = ({ project, alone }: ProjectCardProps) => {
  const [open, setOpen] = useState(false);
  const caseStudyId = useId();
  const isApp = project.kind === 'app';
  const wide = project.wide || (isApp && alone);

  // A link straight to a project, such as an old case study address, opens its case study.
  useEffect(() => {
    const openIfLinked = () => {
      if (window.location.hash === `#${project.slug}`) setOpen(true);
    };
    openIfLinked();
    window.addEventListener('hashchange', openIfLinked);
    return () => window.removeEventListener('hashchange', openIfLinked);
  }, [project.slug]);

  const variant = isApp ? styles.app : project.kind === 'game' ? styles.game : styles.web;

  return (
    <article
      id={project.slug}
      className={`rise ${styles.card} ${variant} ${wide ? styles.wide : ''}`}
      style={{ backgroundColor: project.color }}
    >
      <div className={styles.picture}>
        <Image
          src={project.image}
          alt={project.imageAlt}
          sizes={wide ? '(max-width: 900px) 95vw, 720px' : '(max-width: 900px) 95vw, 600px'}
          style={{ objectPosition: project.imagePosition ?? '0 0' }}
        />
      </div>
      <div className={styles.text}>
        {project.icon ? (
          <div className="flex items-center gap-3.5">
            <Image className={styles.icon} src={project.icon} alt="" sizes="62px" />
            <h3 className={`display ${styles.appTitle}`}>{project.title}</h3>
          </div>
        ) : (
          <>
            <span className="mono">{project.when}</span>
            <h3 className={`display ${styles.title}`}>{project.title}</h3>
          </>
        )}
        <p className={isApp ? styles.appSummary : 'text-pretty'}>{project.summary}</p>
        {isApp ? (
          <p className="mono">{project.when}</p>
        ) : (
          <p className={styles.details}>
            {project.role}. {project.tools.join(', ')}.
          </p>
        )}
        <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-2">
          {project.link ? (
            <SmartLink className={styles.link} href={project.link.href}>
              {project.link.label}
            </SmartLink>
          ) : null}
          {project.note ? <span className="font-bold">{project.note}</span> : null}
          <button
            type="button"
            className="text-button py-2"
            aria-expanded={open}
            aria-controls={caseStudyId}
            onClick={() => setOpen(value => !value)}
          >
            {open ? 'Hide case study' : 'Case study'}
          </button>
        </div>
        <dl id={caseStudyId} className={styles.caseStudy} hidden={!open}>
          {project.caseStudy.map(({ heading, body }) => (
            <div key={heading}>
              <dt className="font-bold">{heading}</dt>
              <dd className="mt-0.5 text-pretty">{body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
};
