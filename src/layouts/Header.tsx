'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import Logo from '@/components/common/Logo';
import ScrollProgressBar from '@/components/common/ScrollProgressBar';
import { mainSite, mainSiteNav } from '@/config/const';
import { useSpyElem } from '@/hook/useSpy';
import { HeaderSearch } from '@/layouts/HeaderSearch';
import { cn } from '@/lib/utils';
import { User } from 'lucide-react';

const focusRing = 'outline-none focus-visible:ring-2 focus-visible:ring-ring';

/** devtimes.com 헤더와 같은 모양. 가운데 메뉴로 본 사이트와 블로그를 오간다. */
export const Header = () => {
  const pathname = usePathname();
  const isMainList = pathname === '/';
  const isAbout = pathname.startsWith('/about');
  const { ref, marginTop } = useSpyElem(65);

  const item = 'inline-flex h-8 items-center rounded-full px-4 text-[14px] font-semibold';

  return (
    <header
      style={{ marginTop: isMainList ? marginTop : 0 }}
      ref={ref}
      className='fixed z-40 w-full bg-background/85 backdrop-blur-md print:hidden'
    >
      <div className='mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-5 md:grid md:grid-cols-[1fr_auto_1fr] lg:px-8'>
        <div className='flex items-center gap-2.5'>
          <a
            href={mainSite}
            className={cn('group inline-flex items-center gap-2.5 rounded-md', focusRing)}
          >
            <Logo className='size-6 transition-opacity duration-200 group-hover:opacity-75' />
            <span className='text-[17px] font-bold tracking-[-0.03em]'>DevTimes</span>
          </a>
          {/* 가운데 메뉴가 없는 좁은 화면에서 블로그 첫 화면으로 가는 링크 */}
          <span aria-hidden className='h-4 w-px rotate-12 bg-foreground/25 md:hidden' />
          <Link
            href='/'
            className={cn(
              'rounded-md text-[17px] font-medium tracking-[-0.03em] text-muted-foreground transition-colors hover:text-foreground md:hidden',
              focusRing
            )}
          >
            Blog
          </Link>
        </div>

        <nav aria-label='주 메뉴' className='hidden items-center rounded-full bg-tile p-1 md:flex'>
          {mainSiteNav.map(({ name, href }) => (
            <a
              key={href}
              href={href}
              className={cn(
                item,
                focusRing,
                'text-muted-foreground transition-colors duration-200 hover:text-foreground'
              )}
            >
              {name}
            </a>
          ))}
          <Link
            href='/'
            aria-current={isMainList ? 'page' : undefined}
            className={cn(item, focusRing, 'bg-piece text-foreground shadow-piece')}
          >
            Blog
          </Link>
        </nav>

        <div className='flex items-center gap-2 md:justify-self-end'>
          <Link
            href='/about'
            aria-label='About'
            aria-current={isAbout ? 'page' : undefined}
            className={cn(
              'flex size-10 items-center justify-center rounded-full bg-tile text-[14px] font-semibold transition-colors duration-200 md:w-auto md:bg-transparent md:px-3',
              isAbout ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
              focusRing
            )}
          >
            <User className='size-4 md:hidden' aria-hidden />
            <span className='hidden md:inline'>About</span>
          </Link>
          <HeaderSearch />
        </div>
      </div>
      <ScrollProgressBar />
    </header>
  );
};
