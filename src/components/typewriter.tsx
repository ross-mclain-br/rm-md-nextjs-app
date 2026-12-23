'use client';

import { useEffect, useRef } from 'react';
import styles from './typewriter.module.css';

const TYPE_MS = 170;
const ERASE_MS = 75;
const HOLD_MS = 3500;
const EMPTY_MS = 900;

/** Types the text one letter at a time, holds it, erases it and starts again. */
export const Typewriter = ({ text }: { text: string }) => {
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = textRef.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let timer = 0;
    let letters = 0;
    let step = 1;

    // The full text stays in the page for screen readers. Only its visible width changes.
    const show = () => {
      element.style.width = `${letters}ch`;
    };
    const tick = () => {
      letters += step;
      show();
      if (letters > 0 && letters < text.length) {
        timer = window.setTimeout(tick, step > 0 ? TYPE_MS : ERASE_MS);
        return;
      }
      const isFull = letters > 0;
      step = isFull ? -1 : 1;
      timer = window.setTimeout(tick, isFull ? HOLD_MS : EMPTY_MS);
    };

    show();
    timer = window.setTimeout(tick, EMPTY_MS);
    return () => window.clearTimeout(timer);
  }, [text]);

  return (
    <p className={styles.line}>
      <span ref={textRef} className={styles.text} style={{ width: `${text.length}ch` }}>
        {text}
      </span>
      <span className={styles.cursor} aria-hidden="true">
        _
      </span>
    </p>
  );
};
