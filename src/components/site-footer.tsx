'use client';

import { useState } from 'react';
import { SmartLink } from './smart-link';
import { StarField } from './star-field';

interface SiteFooterProps {
  label?: string;
  href?: string;
}

export const SiteFooter = ({ label = 'Work with me', href = '/work-with-me' }: SiteFooterProps) => {
  const [warp, setWarp] = useState(false);
  const start = () => setWarp(true);
  const stop = () => setWarp(false);

  return (
    <footer className="site-footer">
      <StarField warp={warp} />
      <div className="wrap">
        <h2 className="pixel pixel-edge">The next project could be yours.</h2>
        <SmartLink
          className="pixel"
          href={href}
          onPointerEnter={start}
          onPointerLeave={stop}
          onFocus={start}
          onBlur={stop}
        >
          {label}
        </SmartLink>
      </div>
    </footer>
  );
};
