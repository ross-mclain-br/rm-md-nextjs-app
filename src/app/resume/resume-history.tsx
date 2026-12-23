'use client';

import { useState } from 'react';
import styles from './resume.module.css';
import { EmployerLogo } from '@/components/employer-logo';
import { LaneDot, LaneLine, Rail } from '@/components/lane';
import { resumeRoles, skillGroups } from '@/content/resume';
import { describeSkill, jobsUsing } from '@/lib/resume-skills';

const LINE_COLOR = '#8fe6ff';

export const ResumeHistory = () => {
  const [skill, setSkill] = useState<string | null>(null);
  // A skill that no job used leaves every job lit.
  const highlighting = skill !== null && jobsUsing(skill) > 0;

  return (
    <div className={styles.flow}>
      <div>
        {resumeRoles.map((role, index) => {
          const opacity = !highlighting || role.skills.includes(skill) ? 1 : 0.28;
          const last = index === resumeRoles.length - 1;

          return (
            <article key={role.when} className={styles.role}>
              <Rail>
                <LaneLine
                  color={LINE_COLOR}
                  top={index === 0 ? '10px' : '0px'}
                  bottom={last ? 'calc(100% - 11px)' : '0px'}
                />
                <LaneDot color={LINE_COLOR} style={{ top: 1, opacity }} />
              </Rail>
              <div className={styles.roleBody} style={{ opacity }}>
                <EmployerLogo employer={role.employer} />
                <div className="flex min-w-0 flex-1 flex-col gap-[5px]">
                  <span className="mono font-medium text-line">{role.when}</span>
                  <h2 className={`display ${styles.title}`}>{role.title}</h2>
                  {role.points.length > 0 ? (
                    <ul className={styles.points}>
                      {role.points.map(point => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <aside className={styles.side}>
        <div className={styles.skills}>
          <div>
            <h2 className={`display mb-1.5 ${styles.title}`}>Skills</h2>
            <p className={styles.note} aria-live="polite">
              {describeSkill(skill)}{' '}
              {skill ? (
                <button type="button" className="text-button" onClick={() => setSkill(null)}>
                  Clear
                </button>
              ) : null}
            </p>
          </div>
          {skillGroups.map(group => (
            <div key={group.name} className="flex flex-col gap-2" role="group" aria-label={group.name}>
              <h3 className="font-bold">{group.name}</h3>
              <div className={styles.choices}>
                {group.skills.map(name => (
                  <button
                    key={name}
                    type="button"
                    className="choice"
                    aria-pressed={name === skill}
                    onClick={() => setSkill(name === skill ? null : name)}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
};
