import type { Metadata } from 'next';
import { Inquiry } from './inquiry';
import styles from './work-with-me.module.css';
import { SiteHeader } from '@/components/site-header';
import { Sky } from '@/components/sky';

export const metadata: Metadata = {
  title: 'Work with me',
  description: 'Tell Ross McLain what you need: a website, a web app, a Mac app, an iOS app or something else.',
  alternates: { canonical: '/work-with-me' }
};

const WorkWithMePage = () => (
  <div className={`page page-inner ${styles.page}`}>
    <Sky />
    <SiteHeader current="work-with-me" />
    <Inquiry />
  </div>
);

export default WorkWithMePage;
