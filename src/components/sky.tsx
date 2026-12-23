'use client';

import { useSyncExternalStore } from 'react';
import Galaxy from './galaxy';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};

/** The galaxy behind the top of every page. It fades out as you scroll. */
export const Sky = () => {
  const reducedMotion = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false
  );

  return (
    <div className="sky" aria-hidden="true">
      <Galaxy
        mouseRepulsion={false}
        mouseInteraction={false}
        density={2.3}
        glowIntensity={0.12}
        saturation={0.15}
        hueShift={150}
        speed={2.5}
        twinkleIntensity={0.12}
        rotationSpeed={0.01}
        starSpeed={0.75}
        disableAnimation={reducedMotion}
        pauseAfterScroll={1200}
      />
    </div>
  );
};
