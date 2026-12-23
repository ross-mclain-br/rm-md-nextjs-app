import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ContactLinks } from '@/components/contact-links';
import { EmployerLogo } from '@/components/employer-logo';
import { LaneCurve, LaneDot, LaneLine, Rail } from '@/components/lane';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { Sky } from '@/components/sky';
import { SmartLink } from '@/components/smart-link';
import { TechStack } from '@/components/tech-stack';
import { ToolLabel } from '@/components/tool-label';
import { Typewriter } from '@/components/typewriter';
import { getProject } from '@/content/projects';
import { site } from '@/content/site';
import { lanes, timeline, type ProjectEntry, type TimelineEntry } from '@/content/timeline';
import { techStackRows } from '@/content/tools';
import { layoutTimeline, type TimelineRow } from '@/lib/timeline-layout';
import styles from './home.module.css';

const STACK_COLOR = '#d59bff';

const Hero = () => (
  <section className={`wrap ${styles.hero}`}>
    <Rail>
      <LaneLine color={lanes.jobs.color} top="var(--name-middle)" />
      <span className={styles.heroDot} />
    </Rail>
    <div className={styles.heroBody}>
      <h1 className={`pixel ${styles.name}`}>{site.name}</h1>
      <Typewriter text={site.jobTitle} />
      <p className={styles.headline}>{site.headline}</p>
      <div className={styles.links}>
        <ContactLinks />
      </div>
      <TechStack
        lines={
          <>
            <LaneLine color={STACK_COLOR} column={1} top="30px" />
            <LaneCurve color={STACK_COLOR} column={1} direction="in" style={{ top: 'calc(100% - 1px)', height: 52 }} />
          </>
        }
        rows={techStackRows.map((row, index) => (
          <ul key={index}>
            {row.map(tool => (
              <li key={tool.name}>
                <ToolLabel tool={tool} />
              </li>
            ))}
          </ul>
        ))}
      />
    </div>
  </section>
);

const ProjectBody = ({ entry }: { entry: ProjectEntry }) => {
  const project = getProject(entry.project);
  // Until a project has somewhere to go, send people to its write-up.
  const link = project.link ?? {
    label: `See how ${project.title} works`,
    href: `/portfolio#${project.slug}`
  };

  return (
    <>
      <div className="flex flex-col gap-1.5">
        <span className={`mono ${styles.when}`}>{entry.when}</span>
        <h2 className={`display ${styles.projectTitle}`}>{project.title}</h2>
      </div>
      <div className={`${styles.project} ${entry.large ? styles.projectLarge : ''}`}>
        <Image
          className={styles.picture}
          src={project.image}
          alt={project.imageAlt}
          sizes="(max-width: 760px) 90vw, (max-width: 1320px) 60vw, 700px"
        />
        <div className="flex min-w-0 flex-col gap-[18px]">
          <p className={styles.about}>{entry.about}</p>
          <SmartLink className={styles.projectLink} href={link.href}>
            {link.label}
          </SmartLink>
        </div>
      </div>
    </>
  );
};

const EntryBody = ({ entry }: { entry: TimelineEntry }) =>
  entry.lane === 'jobs' ? (
    <div className={styles.job}>
      <EmployerLogo employer={entry.employer} />
      <div className="flex min-w-0 flex-col gap-1.5">
        <span className={`mono ${styles.when}`}>{entry.when}</span>
        <h2 className={`display ${styles.jobTitle}`}>{entry.title}</h2>
        <p className={styles.jobAbout}>{entry.about}</p>
      </div>
    </div>
  ) : (
    <ProjectBody entry={entry} />
  );

const TimelineItem = ({ entry, row }: { entry: TimelineEntry; row: TimelineRow }) => {
  const { column, color } = lanes[entry.lane];
  const large = entry.lane !== 'jobs' && entry.large;
  const entryColor = (entry.lane !== 'jobs' && entry.color) || color;

  return (
    <article className={styles.entry} style={{ '--entry-color': entryColor } as CSSProperties}>
      <Rail>
        {row.spans.map(span => (
          <LaneLine
            key={span.lane}
            color={lanes[span.lane].color}
            column={lanes[span.lane].column}
            top={span.starts ? 'calc(var(--row-top) + 10px)' : '0px'}
            bottom={!span.ends ? '0px' : span.lane === 'jobs' ? 'calc(100% - var(--row-top) - 11px)' : '59px'}
          />
        ))}
        {row.forks ? (
          <LaneCurve color={color} column={column} direction="in" style={{ bottom: 0, height: 60 }} />
        ) : null}
        {row.merges ? (
          <LaneCurve
            color={color}
            column={column}
            direction="out"
            style={{ top: 0, height: 'calc(var(--row-top) + 11px)' }}
          />
        ) : null}
        <LaneDot color={entryColor} column={column} className="land" style={{ top: 'calc(var(--row-top) + 1px)' }} />
      </Rail>
      <div className={`rise ${styles.entryBody} ${row.forks ? styles.entryForks : large ? styles.entryLarge : ''}`}>
        <EntryBody entry={entry} />
      </div>
    </article>
  );
};

const HomePage = () => {
  const rows = layoutTimeline(timeline);

  return (
    <div className={`page ${styles.page}`}>
      <Sky />
      <SiteHeader current="home" />
      <main>
        <Hero />
        <div className="wrap">
          {timeline.map((entry, index) => (
            <TimelineItem key={entry.id} entry={entry} row={rows[index]} />
          ))}
          <div className={styles.more}>
            <Link href="/portfolio">See the full portfolio</Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default HomePage;
