import { GitHubIcon, LinkedInIcon, MailIcon } from './icons';
import { site } from '@/content/site';

export const ContactLinks = () => (
  <div className="flex flex-wrap gap-[7px] md:gap-2">
    <a className="pill-link" href={`mailto:${site.email}`}>
      <MailIcon />
      {site.email}
    </a>
    <a className="pill-link" href={site.github.href}>
      <GitHubIcon />
      {site.github.label}
    </a>
    <a className="pill-link" href={site.linkedin.href}>
      <LinkedInIcon />
      {site.linkedin.label}
    </a>
  </div>
);
