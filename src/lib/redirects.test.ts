import { describe, expect, it } from 'vitest';
import { redirects } from './redirects';
import { games } from '@/content/games';
import { projects } from '@/content/projects';

const pages = ['/', '/portfolio', '/resume', '/work-with-me', ...games.map(game => `/labs/${game.slug}`)];
const anchors = ['apps', 'web', 'games', ':slug', ...projects.map(project => project.slug)];

describe('redirects', () => {
  it.each(redirects)('$source goes to a page that exists', ({ destination }) => {
    const [path, anchor] = destination.split('#');
    expect(pages).toContain(path);
    if (anchor) expect(anchors).toContain(anchor);
  });

  it('covers every address the old site used', () => {
    const sources = redirects.map(redirect => redirect.source);
    expect(sources).toEqual(
      expect.arrayContaining([
        '/work',
        '/work/:slug',
        '/labs',
        '/services',
        '/theosCelebration',
        '/kingAndCountry',
        '/ninjaRunner-fe841c48-99a4-47d2-b9cc-fecb75e6c88f',
        '/profile',
        '/external'
      ])
    );
  });

  it('keeps the slugs that old case study links use', () => {
    const slugs = projects.map(project => project.slug);
    expect(slugs).toEqual(
      expect.arrayContaining([
        'freetyme',
        'precision-equipment-coatings',
        'wedding-in-the-woods',
        'theos-celebration',
        'king-and-country',
        'ninja-runner'
      ])
    );
  });

  it('sends the removed Cup o’ tal page to the portfolio before the general rule applies', () => {
    const sources = redirects.map(redirect => redirect.source);
    expect(sources.indexOf('/work/cup-o-tal')).toBeLessThan(sources.indexOf('/work/:slug'));
  });
});
