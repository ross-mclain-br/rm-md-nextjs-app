'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import styles from './work-with-me.module.css';
import { ContactLinks } from '@/components/contact-links';
import { LaneCurve, LaneDot, LaneLine, Rail } from '@/components/lane';
import { SiteFooter } from '@/components/site-footer';
import { defaultNeed, needs, stages, writeInquiry, type Need } from '@/content/inquiry';
import { getProject } from '@/content/projects';
import { lanes } from '@/content/timeline';
import { site } from '@/content/site';

const MAIN_COLOR = lanes.jobs.color;
const COPIED_MS = 2000;

const CopyButton = ({ text }: { text: string }) => {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // The browser said no. The message is on the page to select by hand.
      return;
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), COPIED_MS);
  };

  return (
    <button type="button" className="text-button py-2.5" onClick={copy}>
      {copied ? 'Copied' : 'Copy the message'}
    </button>
  );
};

/** Past work that fits what the visitor picked. */
const Proof = ({ need }: { need: Need }) => (
  <aside className={styles.side}>
    <Rail className={styles.sideRail}>
      <LaneLine color={MAIN_COLOR} bottom="-64px" />
    </Rail>
    <div className={styles.proof} style={{ backgroundColor: need.panelColor }} aria-live="polite">
      <p className={styles.proofLine}>{need.line}</p>
      {need.examples.map(example => {
        const project = getProject(example.project);
        return (
          <figure key={project.slug}>
            <Image
              src={project.image}
              alt={project.imageAlt}
              sizes="(max-width: 900px) 90vw, 480px"
              style={{ objectPosition: project.imagePosition ?? '0 0' }}
            />
            <figcaption>
              <Link className="text-button" href={`/portfolio#${project.slug}`}>
                {example.label ?? project.title}
              </Link>
            </figcaption>
          </figure>
        );
      })}
    </div>
  </aside>
);

export const Inquiry = () => {
  const [need, setNeed] = useState(defaultNeed);
  const [stage, setStage] = useState(stages[0]);
  const [note, setNote] = useState('');
  const email = writeInquiry(need, stage, note);

  return (
    <>
      <main className={`wrap ${styles.main}`} style={{ '--need-color': need.color } as CSSProperties}>
        <section className="flex flex-col gap-3 pt-2.5 pb-[34px]">
          <h1 className="page-title pixel pixel-edge">Work with me</h1>
          <p className="max-w-[48em] text-pretty text-muted">
            Let me handle the technical solutions while you focus on what matters most. Any project, big or small.
          </p>
          <ContactLinks />
        </section>
        <div className={styles.flow}>
          <section className={styles.step}>
            <Rail>
              <LaneLine color={MAIN_COLOR} top="14px" />
              <LaneDot color={MAIN_COLOR} />
            </Rail>
            <div className={styles.stepBody}>
              <h2 id="need" className={styles.question}>
                What do you need?
              </h2>
              <div className={styles.needs} role="group" aria-labelledby="need">
                {needs.map(item => (
                  <button key={item.id} type="button" aria-pressed={item === need} onClick={() => setNeed(item)}>
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <Proof need={need} />

          <section className={styles.step}>
            <Rail>
              <LaneLine color={MAIN_COLOR} />
              <LaneCurve color={need.color} column={1} direction="out" style={{ top: -54, height: 62 }} />
              <LaneLine color={need.color} column={1} top="14px" />
              <LaneDot color={need.color} column={1} />
            </Rail>
            <div className={styles.stepBody}>
              <h2 id="stage" className={styles.question}>
                Where is it today?
              </h2>
              <div className="flex flex-wrap gap-2" role="group" aria-labelledby="stage">
                {stages.map(item => (
                  <button
                    key={item.name}
                    type="button"
                    className="choice px-[17px] py-2.5"
                    aria-pressed={item === stage}
                    onClick={() => setStage(item)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
              <label className="flex flex-col gap-2">
                <span className="font-medium">Tell me about it</span>
                <textarea
                  className={styles.note}
                  value={note}
                  onChange={event => setNote(event.target.value)}
                  placeholder="Who it’s for, and what it should do"
                />
              </label>
            </div>
          </section>

          <section className={styles.step}>
            <Rail>
              <LaneLine color={MAIN_COLOR} />
              <LaneLine color={need.color} column={1} bottom="60px" />
              <LaneCurve color={need.color} column={1} direction="in" style={{ bottom: 0, height: 60 }} />
              <LaneDot color={need.color} column={1} />
            </Rail>
            <div className={styles.stepBody}>
              <h2 className={styles.question}>Send it, and we’ll talk options and a quote</h2>
              <div className={styles.email}>
                <dl>
                  <dt>To</dt>
                  <dd>{site.email}</dd>
                  <dt>Subject</dt>
                  <dd>{email.subject}</dd>
                </dl>
                <p>{email.body}</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-[22px] gap-y-2.5">
                <a className={styles.send} href={email.href}>
                  Open in your email
                </a>
                <CopyButton text={email.body} />
              </div>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter label="Email me" href={email.href} />
    </>
  );
};
