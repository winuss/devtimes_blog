import LinkOrAnchor from '@/components/common/LinkOrAnchor';
import Logo from '@/components/common/Logo';

import { blogDesc, mainSite, mainSiteNav } from '@/config/const';

// plain: 블로그 페이지가 아닌 주소. RSS는 파일이라 <Link>로 걸면 정적 사이트에서 /rss.xml.txt를 미리 받으려다 404가 난다
const groups = [
  mainSiteNav.map((l) => ({ ...l, plain: true, external: false })),
  [
    { name: 'Blog', href: '/', plain: false, external: false },
    { name: 'About', href: '/about', plain: false, external: false },
    { name: 'RSS', href: '/rss.xml', plain: true, external: false },
    { name: 'GitHub', href: 'https://github.com/winuss', plain: true, external: true },
  ],
];

export const Footer = () => {
  return (
    <footer className='mt-auto border-t border-border print:hidden'>
      <div className='mx-auto max-w-[1200px] px-5 py-12 lg:px-8'>
        <div className='flex flex-col gap-10 md:flex-row md:items-start md:justify-between'>
          <div>
            <a href={mainSite} className='inline-flex items-center gap-2.5'>
              <Logo className='size-5' />
              <span className='text-[16px] font-bold tracking-[-0.03em]'>DevTimes</span>
            </a>
            <p className='mt-3 max-w-[22rem] text-pretty break-keep text-[14px] leading-[1.6] text-muted-foreground'>{blogDesc}</p>
          </div>
          <nav aria-label='하단 메뉴' className='flex gap-16'>
            {groups.map((links, i) => (
              <ul key={i} className='flex flex-col gap-2.5'>
                {links.map((l) => (
                  <li key={l.name}>
                    <LinkOrAnchor
                      href={l.href}
                      plain={l.plain}
                      {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className='rounded-sm text-[14px] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
                    >
                      {l.name}
                    </LinkOrAnchor>
                  </li>
                ))}
              </ul>
            ))}
          </nav>
        </div>
        <p className='mt-12 border-t border-border pt-6 text-[13px] text-muted-foreground'>
          © {new Date().getFullYear()} DevTimes | 데브타임즈
        </p>
      </div>
    </footer>
  );
};
