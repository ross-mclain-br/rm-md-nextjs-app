import type { Lane } from '@/content/timeline';

interface Entry {
  lane: Lane;
  merged?: boolean;
}

export interface LaneSpan {
  lane: Lane;
  /** This row holds the newest entry in the lane, so the line starts at its dot. */
  starts: boolean;
  /** This row holds the oldest entry in the lane, so the line ends here. */
  ends: boolean;
}

export interface TimelineRow {
  spans: LaneSpan[];
  /** The lane branched off the main line below this row. */
  forks: boolean;
  /** The lane joins the main line above this row. */
  merges: boolean;
}

/** Works out which lines pass through each row, from the order of the entries alone. */
export const layoutTimeline = (entries: Entry[]): TimelineRow[] => {
  const extent = new Map<Lane, [first: number, last: number]>();
  entries.forEach(({ lane }, index) => {
    extent.set(lane, [extent.get(lane)?.[0] ?? index, index]);
  });
  // The main line runs from the top of the page down to the oldest entry.
  extent.set('jobs', [-1, entries.length - 1]);

  return entries.map((entry, index) => ({
    spans: [...extent]
      .filter(([, [first, last]]) => index >= first && index <= last)
      .map(([lane, [first, last]]) => ({ lane, starts: index === first, ends: index === last })),
    forks: entry.lane !== 'jobs' && index === extent.get(entry.lane)?.[1],
    merges: Boolean(entry.merged)
  }));
};
