import type { Metadata } from 'next';
import { ResumeHistory } from './resume-history';
import styles from './resume.module.css';
import { ContactLinks } from '@/components/contact-links';
import { DownloadIcon } from '@/components/icons';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { Sky } from '@/components/sky';
import { resumeSummary } from '@/content/resume';
import { site } from '@/content/site';

export const metadata: Metadata = {
  title: 'Resume',
  description: resumeSummary,
  alternates: { canonical: '/resume' }
};

const ResumePage = () => (
  <div className={`page page-inner ${styles.page}`}>
    <Sky />
    <SiteHeader current="resume" />
    <main className="wrap">
      <section className="flex flex-col gap-3 pt-2.5 pb-[38px]">
        <h1 className="page-title pixel pixel-edge">Resume</h1>
        <p className="max-w-[44em] text-pretty text-muted">{resumeSummary}</p>
        <div className="mt-1 flex">
          <a className="pill-link pill-link-solid" href={site.resumePdf} target="_blank" rel="noopener">
            <DownloadIcon />
            Download PDF
          </a>
        </div>
        <ContactLinks />
      </section>
      <ResumeHistory />
    </main>
    <SiteFooter />
  </div>
);

export default ResumePage;
