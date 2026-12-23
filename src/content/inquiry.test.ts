import { describe, expect, it } from 'vitest';
import { needs, stages, writeInquiry } from './inquiry';
import { getProject } from './projects';

const website = needs[0];
const idea = stages[0];

describe('writeInquiry', () => {
  it('writes the subject and message from the choices', () => {
    const { subject, body } = writeInquiry(website, idea, '');
    expect(subject).toBe('Website: just an idea');
    expect(body).toBe('Hi Ross,\n\nI’m looking for a website. Right now it’s just an idea.');
  });

  it('adds the note as its own paragraph', () => {
    expect(writeInquiry(website, idea, '  A bakery & café  ').body).toMatch(/idea\.\n\nA bakery & café$/);
  });

  it('puts the whole message in the mailto link', () => {
    const { href, subject, body } = writeInquiry(website, idea, 'Bread & butter? 100%');
    const url = new URL(href);
    expect(url.protocol).toBe('mailto:');
    expect(url.searchParams.get('subject')).toBe(subject);
    expect(url.searchParams.get('body')).toBe(body);
  });
});

it('shows a real project for every need', () => {
  for (const need of needs) {
    expect(need.examples.length).toBeGreaterThan(0);
    for (const example of need.examples) expect(getProject(example.project)).toBeDefined();
  }
});
