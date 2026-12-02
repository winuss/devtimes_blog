import Link from 'next/link';

import { CONTENT_WIDTH_CLASS } from '@/config/const';

const links = [
  { name: 'About', href: '/about' },
  { name: 'RSS', href: '/rss.xml' },
  { name: 'GitHub', href: 'https://github.com/winuss', external: true },
];

export const Footer = () => {
  return (
    <footer className='mt-auto border-t border-border/70 print:hidden'>
      <div
        className={`${CONTENT_WIDTH_CLASS} flex flex-col gap-3 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between`}
      >
        <p>
          <span className='font-semibold text-foreground'>devtimes</span> 개발 블로그 © {new Date().getFullYear()}
        </p>
        <ul className='flex gap-5'>
          {links.map((l) => (
            <li key={l.name}>
              <Link
                href={l.href}
                {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className='rounded-sm transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
              >
                {l.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};
