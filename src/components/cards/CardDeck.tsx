'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

import { PostCardSlide } from '@/config/types';
import { cn } from '@/lib/utils';
import CardSlide from './CardSlide';
import CardViewer from './CardViewer';

interface Props {
  cards: PostCardSlide[];
  source?: string;
  /** feed: 다음 카드가 살짝 보이는 피드용, full: 한 화면에 들어오는 크기로 크게 보이는 상세 페이지용 */
  variant?: 'feed' | 'full';
  /** feed에서 카드를 누르면 이동할 글 주소 */
  href?: string;
  className?: string;
}

const CardDeck = ({ cards, source, variant = 'full', href, className }: Props) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  // 크게 보기로 연 카드 번호 (상세 페이지만)
  const [viewing, setViewing] = useState<number | null>(null);
  const lastViewed = useRef(0);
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
    // 여러 장이 함께 보이면 마지막 카드는 맨 앞까지 오지 못하므로, 끝까지 넘겼으면 마지막으로 본다
    const atEnd = left > 0 && left + track.clientWidth >= track.scrollWidth - 2;
    setCurrent(atEnd ? slides.length - 1 : nearest);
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

  const goTo = (index: number, behavior: ScrollBehavior = 'smooth') => {
    const track = trackRef.current;
    if (!track) return;
    const target = track.children[Math.max(0, Math.min(total - 1, index))] as HTMLElement | undefined;
    if (!target) return;
    track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior });
  };

  // 지금 스크롤 위치를 기준으로 한 장씩 넘긴다
  const step = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const offsets = (Array.from(track.children) as HTMLElement[]).map((el) => el.offsetLeft - track.offsetLeft);
    const left = track.scrollLeft;
    const index =
      dir === 1 ? offsets.findIndex((o) => o > left + 4) : offsets.filter((o) => o < left - 4).length - 1;
    if (index >= 0) goTo(index);
  };

  // 크게 보기를 닫으면 마지막으로 보던 카드로 맞춘다
  const closeViewer = (index: number) => {
    lastViewed.current = index;
    setViewing(null);
    goTo(index, 'instant');
  };

  const focusViewedCard = () =>
    trackRef.current?.children[lastViewed.current]
      ?.querySelector('button')
      ?.focus({ preventScroll: true });

  if (!total) return null;

  return (
    <div className={cn('not-prose group/deck relative', className)} aria-roledescription='carousel'>
      <div
        ref={trackRef}
        tabIndex={0}
        aria-label={`카드뉴스 ${total}장`}
        className={cn(
          'flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-scrollbar]:hidden',
          isFeed ? 'gap-2 rounded-l-[12px]' : 'gap-3 rounded-[20px]',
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
                isFeed ? 'w-[52%] rounded-[12px] sm:w-[27%]' : 'w-[88%] rounded-[20px] sm:w-[56%]',
              )}
            >
              {href ? (
                <Link href={href} className='block rounded-[inherit]' tabIndex={-1}>
                  {slide}
                </Link>
              ) : (
                <div className='relative rounded-[inherit]'>
                  {slide}
                  <button
                    type='button'
                    onClick={() => setViewing(i)}
                    aria-label={`${i + 1}번째 카드 크게 보기`}
                    className='absolute inset-0 cursor-zoom-in rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-signal'
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {total > 1 ? (
        <>
          <button
            type='button'
            onClick={() => step(-1)}
            disabled={current === 0}
            aria-label='이전 카드'
            className='absolute left-2 top-1/2 hidden size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-md transition hover:bg-white disabled:pointer-events-none disabled:!opacity-0 sm:flex sm:opacity-0 sm:group-hover/deck:opacity-100'
          >
            <ChevronLeft className='size-5' aria-hidden />
          </button>
          <button
            type='button'
            onClick={() => step(1)}
            disabled={current === total - 1}
            aria-label='다음 카드'
            className='absolute right-2 top-1/2 hidden size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-md transition hover:bg-white disabled:pointer-events-none disabled:!opacity-0 sm:flex sm:opacity-0 sm:group-hover/deck:opacity-100'
          >
            <ChevronRight className='size-5' aria-hidden />
          </button>
          {!isFeed ? (
            <div className='mt-3 flex items-center justify-between gap-3'>
              <div className='flex items-center gap-1.5' aria-hidden>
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
              <button
                type='button'
                onClick={() => setViewing(current)}
                className='inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-tile px-3.5 text-[13px] font-semibold text-foreground outline-none transition-colors hover:bg-foreground hover:text-background focus-visible:ring-2 focus-visible:ring-ring'
              >
                <Maximize2 className='size-3.5' aria-hidden />
                크게 보기
              </button>
            </div>
          ) : null}
        </>
      ) : null}
      {!isFeed ? (
        <CardViewer
          cards={cards}
          source={source}
          openIndex={viewing}
          onClose={closeViewer}
          onCloseFocus={focusViewedCard}
        />
      ) : null}
    </div>
  );
};

export default CardDeck;
