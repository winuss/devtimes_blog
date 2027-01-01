'use client';

import { useLayoutEffect, useRef } from 'react';

import Link from 'next/link';

import { cn } from '@/lib/utils';

interface Props {
  tabs: { dir: string; label: string }[];
  current: string;
}

/** devtimes.com/news와 같은 알약 탭. 선택 표시는 좌우로만 움직인다. */
const CategoryTabs = ({ tabs, current }: Props) => {
  const trackRef = useRef<HTMLElement>(null);
  const last = useRef<{ left: number; width: number } | null>(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const pill = track?.querySelector<HTMLElement>('[data-pill]');
    const tab = pill?.parentElement;
    if (!track || !pill || !tab) return;

    const from = last.current;
    const to = { left: tab.offsetLeft, width: tab.offsetWidth };
    last.current = to;
    const still = !from || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 좁은 화면에서 선택한 탭이 가려지지 않게 한다
    track.scrollTo({
      left: to.left - (track.clientWidth - to.width) / 2,
      behavior: still ? 'instant' : 'smooth',
    });
    if (still || from.left === to.left) return;
    pill.animate(
      [
        { transform: `translateX(${from.left - to.left}px)`, width: `${from.width}px` },
        { transform: 'none', width: `${to.width}px` },
      ],
      { duration: 380, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );
  }, [current]);

  return (
    <nav
      ref={trackRef}
      aria-label='카테고리'
      className='relative flex min-w-0 overflow-x-auto rounded-full bg-tile p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
    >
      {tabs.map(({ dir, label }) => {
        const active = current === dir;
        return (
          <Link
            key={dir || 'all'}
            href={dir ? `/?category=${encodeURIComponent(dir)}` : '/'}
            scroll={false}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'relative shrink-0 rounded-full px-3 py-1.5 text-[13.5px] font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
              active ? 'text-background' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {active ? (
              <span data-pill aria-hidden className='absolute inset-0 rounded-full bg-foreground' />
            ) : null}
            <span className='relative'>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
};

export default CategoryTabs;
