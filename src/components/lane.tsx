import type { CSSProperties, ReactNode } from 'react';

/** Center of a lane, measured from the left edge of the rail. */
const laneX = (column: number, offset: number) => `calc(${16 + offset}px + var(--lane-gap) * ${column})`;

const laneColor = (color: string) => ({ '--lane-color': color }) as CSSProperties;

/** The column that holds the branch lines. */
export const Rail = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div aria-hidden="true" className={`relative ${className ?? ''}`}>
    {children}
  </div>
);

interface LaneLineProps {
  color: string;
  column?: number;
  top?: string;
  bottom?: string;
}

export const LaneLine = ({ color, column = 0, top = '0px', bottom = '0px' }: LaneLineProps) => (
  <span className="lane" style={{ ...laneColor(color), left: laneX(column, -2), top, bottom }}>
    <span className="lane-run">
      <span className="lane-line" />
      <svg className="lane-tip" viewBox="0 0 22 20">
        <path d="M1 1L11 6L21 1L11 20Z" />
      </svg>
    </span>
  </span>
);

interface LaneCurveProps {
  color: string;
  column: number;
  /** "out" leaves the main line for the lane, "in" brings the lane back to it, reading down the page. */
  direction: 'out' | 'in';
  style: CSSProperties;
}

export const LaneCurve = ({ color, column, direction, style }: LaneCurveProps) => (
  <svg
    className="lane-curve"
    viewBox="0 0 100 60"
    preserveAspectRatio="none"
    style={{ ...laneColor(color), left: 16, width: `calc(var(--lane-gap) * ${column})`, ...style }}
  >
    <path
      d={direction === 'out' ? 'M0 0C0 42 100 18 100 60' : 'M100 0C100 42 0 18 0 60'}
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);

interface LaneDotProps {
  color: string;
  column?: number;
  className?: string;
  style?: CSSProperties;
}

export const LaneDot = ({ color, column = 0, className, style }: LaneDotProps) => (
  <span
    className={`lane-dot ${className ?? ''}`}
    style={{ ...laneColor(color), left: laneX(column, -10), top: 6, ...style }}
  />
);
