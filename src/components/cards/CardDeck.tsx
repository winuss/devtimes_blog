'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { PostCardSlide } from '@/config/types';
import { cn } from '@/lib/utils';
import CardSlide from './CardSlide';

interface Props {
  cards: PostCardSlide[];
  source?: string;
  /** feed: 다음 카드가 살짝 보이는 피드용, full: 한 장씩 꽉 차게 보이는 상세 페이지용 */
  variant?: 'feed' | 'full';
  /** feed에서 카드를 누르면 이동할 글 주소 */
  href?: string;
  className?: string;
}

const CardDeck = ({ cards, source, variant = 'full', href, className }: Props) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const total = cards.length;
  const isFeed = variant === 'feed';

  // 스크롤 위치에서 가장 가까운 카드를 현재 카드로 본다
  const syncCurrent = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const slides = Array.from(track.children) as HTMLElement[];
    const left = track.scrollLeft;
    let nearest = 0;
    let best = Infinity;
    slides.forEach((el, i) => {
      const d = Math.abs(el.offsetLeft - track.offsetLeft - left);
      if (d < best) {
        best = d;
        nearest = i;
      }
    });
    setCurrent(nearest);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(syncCurrent);
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener('scroll', onScroll);
    };
  }, [syncCurrent]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const target = track.children[Math.max(0, Math.min(total - 1, index))] as HTMLElement | undefined;
    if (!target) return;
    track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior: 'smooth' });
  };

  if (!total) return null;

  return (
    <div className={cn('not-prose group/deck relative', className)} aria-roledescription='carousel'>
      <div
        ref={trackRef}
        tabIndex={0}
        aria-label={`카드뉴스 ${total}장`}
        className={cn(
          'flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-scrollbar]:hidden',
          isFeed ? 'gap-2 rounded-xl' : 'gap-3 rounded-2xl',
        )}
      >
        {cards.map((card, i) => {
          const slide = <CardSlide card={card} index={i} total={total} source={source} />;
          return (
            <div
              key={i}
              aria-roledescription='slide'
              aria-label={`${i + 1} / ${total}`}
              className={cn(
                'shrink-0 snap-start overflow-hidden',
                isFeed ? 'w-[86%] rounded-xl sm:w-[62%] lg:w-[46%]' : 'w-full rounded-2xl',
              )}
            >
              {href ? (
                <Link href={href} className='block rounded-[inherit]' tabIndex={-1}>
                  {slide}
                </Link>
              ) : (
                slide
              )}
            </div>
          );
        })}
      </div>

      {total > 1 ? (
        <>
          <button
            type='button'
            onClick={() => goTo(current - 1)}
            disabled={current === 0}
            aria-label='이전 카드'
            className='absolute left-2 top-1/2 hidden size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-md transition hover:bg-white disabled:pointer-events-none disabled:opacity-0 sm:flex sm:opacity-0 sm:group-hover/deck:opacity-100'
          >
            <ChevronLeft className='size-5' aria-hidden />
          </button>
          <button
            type='button'
            onClick={() => goTo(current + 1)}
            disabled={current === total - 1}
            aria-label='다음 카드'
            className='absolute right-2 top-1/2 hidden size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-md transition hover:bg-white disabled:pointer-events-none disabled:opacity-0 sm:flex sm:opacity-0 sm:group-hover/deck:opacity-100'
          >
            <ChevronRight className='size-5' aria-hidden />
          </button>
          {!isFeed ? (
            <div className='mt-3 flex items-center justify-center gap-1.5' aria-hidden>
              {cards.map((_, i) => (
                <button
                  key={i}
                  type='button'
                  tabIndex={-1}
                  onClick={() => goTo(i)}
                  className={cn(
                    'h-1.5 rounded-full transition-all',
                    i === current ? 'w-5 bg-foreground' : 'w-1.5 bg-foreground/25 hover:bg-foreground/40',
                  )}
                />
              ))}
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  );
};

export default CardDeck;
