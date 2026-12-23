import Link from 'next/link';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { Sky } from '@/components/sky';

export const metadata = { title: 'Page not found' };

const NotFoundPage = () => (
  <div className="page page-inner bg-linear-to-b from-ink to-[#0b1a3a]">
    <Sky />
    <SiteHeader />
    <main className="wrap flex flex-col items-start gap-3 pt-2.5 pb-11">
      <h1 className="page-title pixel pixel-edge">Page not found</h1>
      <p className="max-w-[44em] text-pretty text-muted">
        Nothing lives at this address. It may have moved when the site was rebuilt.
      </p>
      <Link className="pill-link pill-link-solid mt-1" href="/">
        Go to the home page
      </Link>
    </main>
    <SiteFooter />
  </div>
);

export default NotFoundPage;
