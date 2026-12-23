import Link from 'next/link';
import { site } from '@/content/site';

type Page = 'home' | 'portfolio' | 'resume' | 'work-with-me';

const links: { page: Page; label: string }[] = [
  { page: 'portfolio', label: 'Portfolio' },
  { page: 'resume', label: 'Resume' },
  { page: 'work-with-me', label: 'Work with me' }
];

/** The menu leaves out the page you are on. Home shows the name in its hero instead. */
export const SiteHeader = ({ current }: { current?: Page }) => (
  <header className="wrap">
    <div className="flex flex-wrap items-center justify-between gap-x-6 py-[18px]">
      {current === 'home' ? null : (
        <Link className="brand pixel pixel-edge" href="/">
          {site.name}
        </Link>
      )}
      <nav className="nav pixel ml-auto" aria-label="Main">
        {links
          .filter(link => link.page !== current)
          .map(link => (
            <Link
              key={link.page}
              href={`/${link.page}`}
              className={link.page === 'work-with-me' ? 'nav-button' : undefined}
            >
              {link.label}
            </Link>
          ))}
      </nav>
    </div>
  </header>
);
