import { site } from './site';

export interface Need {
  id: string;
  name: string;
  /** Finishes the sentence "I’m looking for". */
  phrase: string;
  color: string;
  panelColor: string;
  line: string;
  /** Slugs from projects.ts, shown as proof. */
  examples: { project: string; label?: string }[];
}

export const needs: Need[] = [
  {
    id: 'site',
    name: 'Website',
    phrase: 'a website',
    color: '#ff9a5c',
    panelColor: '#7a3418',
    line: 'Small business sites the owners can update themselves.',
    examples: [{ project: 'wedding-in-the-woods' }, { project: 'precision-equipment-coatings' }]
  },
  {
    id: 'web',
    name: 'Web app',
    phrase: 'a web app',
    color: '#c08cff',
    panelColor: '#4a14a8',
    line: 'Full products, from the first idea to production.',
    examples: [{ project: 'freetyme' }]
  },
  {
    id: 'mac',
    name: 'Mac app',
    phrase: 'a Mac app',
    color: '#6ba5ff',
    panelColor: '#1a62d6',
    line: 'Fast desktop apps built with Tauri, Rust and React.',
    examples: [{ project: 'mull' }, { project: 'hail' }]
  },
  {
    id: 'ios',
    name: 'iOS app',
    phrase: 'an iOS app',
    color: '#25d695',
    panelColor: '#0c7a55',
    line: 'Apps for iPhone and iPad, designed for a small screen from the start.',
    examples: [{ project: 'ninja-runner', label: 'Ninja Runner, made for phones' }]
  },
  {
    id: 'other',
    name: 'Something else',
    phrase: 'help with something else',
    color: '#ffdc5e',
    panelColor: '#6b4a2f',
    line: 'Games, prototypes and odd ideas are welcome too.',
    examples: [{ project: 'theos-celebration' }, { project: 'king-and-country' }]
  }
];

export const defaultNeed = needs[2];

export interface Stage {
  name: string;
  sentence: string;
}

export const stages: Stage[] = [
  { name: 'Just an idea', sentence: 'Right now it’s just an idea.' },
  { name: 'Designed, not built', sentence: 'It’s designed but not built yet.' },
  { name: 'Live, needs work', sentence: 'It’s already live and needs work.' }
];

/** Writes the email that the visitor sends from their own mail app. */
export const writeInquiry = (need: Need, stage: Stage, note: string) => {
  const subject = `${need.name}: ${stage.name.toLowerCase()}`;
  const details = note.trim();
  const body = `Hi ${site.name.split(' ')[0]},\n\nI’m looking for ${need.phrase}. ${stage.sentence}${details ? `\n\n${details}` : ''}`;
  const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return { subject, body, href };
};
