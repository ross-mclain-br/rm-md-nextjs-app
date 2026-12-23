import type { Metadata } from 'next';
import { PortfolioGrid } from './portfolio-grid';
import styles from './portfolio.module.css';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { Sky } from '@/components/sky';
import { projects } from '@/content/projects';
import { portfolioTools } from '@/content/tools';

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Mac apps, web apps, client sites and games built by Ross McLain.',
  alternates: { canonical: '/portfolio' }
};

const PortfolioPage = () => (
  <div className={`page page-inner ${styles.page}`}>
    <Sky />
    <SiteHeader current="portfolio" />
    <main className="wrap">
      <PortfolioGrid projects={projects} tools={portfolioTools} />
    </main>
    <SiteFooter />
  </div>
);

export default PortfolioPage;
