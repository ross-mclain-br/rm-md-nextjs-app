import Link from 'next/link';
import type { ComponentProps } from 'react';

/** Uses client-side navigation inside the site, and a plain link for everything else. */
export const SmartLink = ({ href, ...props }: ComponentProps<'a'> & { href: string }) =>
  href.startsWith('/') ? <Link href={href} {...props} /> : <a href={href} {...props} />;
