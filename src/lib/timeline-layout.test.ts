import { describe, expect, it } from 'vitest';
import { layoutTimeline } from './timeline-layout';
import { getProject } from '@/content/projects';
import { timeline } from '@/content/timeline';

describe('layoutTimeline', () => {
  const rows = layoutTimeline([
    { lane: 'apps' },
    { lane: 'jobs' },
    { lane: 'apps' },
    { lane: 'games', merged: true },
    { lane: 'games' },
    { lane: 'jobs' }
  ]);
  const lanesIn = (index: number) => rows[index].spans.map(span => span.lane).sort();

  it('draws a lane only between its newest and oldest entries', () => {
    expect(lanesIn(0)).toEqual(['apps', 'jobs']);
    expect(lanesIn(1)).toEqual(['apps', 'jobs']);
    expect(lanesIn(3)).toEqual(['games', 'jobs']);
    expect(lanesIn(5)).toEqual(['jobs']);
  });

  it('branches each lane off the main line at its oldest entry', () => {
    expect(rows.map(row => row.forks)).toEqual([false, false, true, false, true, false]);
  });

  it('runs the main line from the hero down to the oldest entry', () => {
    const main = rows.map(row => row.spans.find(span => span.lane === 'jobs'));
    expect(main.map(span => span?.starts)).toEqual(Array(6).fill(false));
    expect(main.map(span => span?.ends)).toEqual([false, false, false, false, false, true]);
  });

  it('merges only finished lanes', () => {
    expect(rows.map(row => row.merges)).toEqual([false, false, false, true, false, false]);
  });
});

describe('timeline', () => {
  it('names a real project in every project entry', () => {
    for (const entry of timeline) {
      if (entry.lane !== 'jobs') expect(getProject(entry.project).title).toBeTruthy();
    }
  });
});
