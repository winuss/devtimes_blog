import LinkOrAnchor from '@/components/common/LinkOrAnchor';

import { CONTENT_WIDTH_CLASS } from '@/config/const';

const links = [
  { name: 'About', href: '/about' },
  // RSS는 페이지가 아니라 파일이라 <Link>로 걸면 정적 사이트에서 /rss.xml.txt를 미리 받으려다 404가 난다
  { name: 'RSS', href: '/rss.xml', file: true },
  { name: 'GitHub', href: 'https://github.com/winuss', external: true, file: true },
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
              <LinkOrAnchor
                href={l.href}
                plain={l.file}
                {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className='rounded-sm transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
              >
                {l.name}
              </LinkOrAnchor>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};
