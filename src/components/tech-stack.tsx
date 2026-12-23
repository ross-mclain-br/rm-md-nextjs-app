'use client';

import { useState, type ReactNode } from 'react';
import { PauseIcon, PlayIcon } from './icons';
import styles from './tech-stack.module.css';

interface TechStackProps {
  /** One list per row. Each is shown twice, so the row can loop without a gap. */
  rows: ReactNode[];
  /** The branch line that the play button starts. */
  lines: ReactNode;
}

export const TechStack = ({ rows, lines }: TechStackProps) => {
  const [playing, setPlaying] = useState(true);
  const label = playing ? 'Pause tech stack' : 'Play tech stack';

  return (
    <div className={`${styles.stack} ${playing ? '' : styles.paused}`}>
      <div className={styles.lines} aria-hidden="true">
        {lines}
      </div>
      <button
        type="button"
        className={styles.toggle}
        onClick={() => setPlaying(value => !value)}
        aria-label={label}
        title={label}
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>
      <div className={styles.rows} role="group" aria-label="Tech stack">
        {rows.map((row, index) => (
          <div key={index} className={styles.window}>
            <div className={styles.track}>
              {row}
              <div aria-hidden="true">{row}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
