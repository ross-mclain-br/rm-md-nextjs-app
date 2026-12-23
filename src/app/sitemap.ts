import type { MetadataRoute } from 'next';
import { games } from '@/content/games';
import { site } from '@/content/site';

const sitemap = (): MetadataRoute.Sitemap =>
  ['', '/portfolio', '/resume', '/work-with-me', ...games.map(game => `/labs/${game.slug}`)].map(path => ({
    url: `${site.url}${path}`
  }));

export default sitemap;
