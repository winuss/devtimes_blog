'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

import { PostCardSlide } from '@/config/types';
import { cn } from '@/lib/utils';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

import CardSlide from './CardSlide';

interface Props {
  cards: PostCardSlide[];
  source?: string;
  /** 처음 보여줄 카드. null이면 닫힌 상태 */
  openIndex: number | null;
  /** 닫을 때 마지막으로 보던 카드 번호를 넘긴다 */
  onClose: (index: number) => void;
  /** 닫힌 뒤 포커스를 돌려줄 곳 */
  onCloseFocus: () => void;
}

const roundButton =
  'flex items-center justify-center rounded-full bg-white/10 text-white outline-none transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white';

const ViewerBody = ({
  cards,
  source,
  initial,
  onIndex,
  close,
}: {
  cards: PostCardSlide[];
  source?: string;
  initial: number;
  onIndex: (index: number) => void;
  close: () => void;
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const target = useRef(initial);
  const [current, setCurrent] = useState(initial);
  const total = cards.length;

  useLayoutEffect(() => {
    const track = trackRef.current;
    track?.scrollTo({ left: initial * track.clientWidth, behavior: 'instant' });
  }, [initial]);

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const next = Math.max(0, Math.min(total - 1, index));
      target.current = next;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      track.scrollTo({ left: next * track.clientWidth, behavior: reduce ? 'instant' : 'smooth' });
    },
    [total]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let settle: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      const index = Math.round(track.scrollLeft / track.clientWidth);
      setCurrent(index);
      onIndex(index);
      // 손으로 넘긴 경우에도 다음 화살표가 지금 카드에서 이어지게 한다
      clearTimeout(settle);
      settle = setTimeout(() => (target.current = index), 120);
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(settle);
      track.removeEventListener('scroll', onScroll);
    };
  }, [onIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const index = {
        ArrowLeft: target.current - 1,
        ArrowRight: target.current + 1,
        Home: 0,
        End: total - 1,
      }[e.key];
      if (index === undefined) return;
      e.preventDefault();
      goTo(index);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goTo, total]);

  return (
    <>
      <div className='flex h-16 shrink-0 items-center justify-between px-4 text-white sm:px-6'>
        <p className='text-[14px] font-semibold tabular-nums' aria-live='polite'>
          {current + 1} <span className='font-normal text-white/60'>/ {total}</span>
        </p>
        <DialogPrimitive.Close aria-label='닫기' className={cn(roundButton, 'size-10')}>
          <X className='size-5' aria-hidden />
        </DialogPrimitive.Close>
      </div>

      <div
        ref={trackRef}
        className='flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
      >
        {cards.map((card, i) => (
          // 카드 바깥을 누르면 닫힌다
          <div
            key={i}
            aria-hidden={i !== current}
            onClick={(e) => e.target === e.currentTarget && close()}
            className='flex w-full shrink-0 snap-center snap-always items-center justify-center'
          >
            {/* 4:5 카드가 높이와 너비 어느 쪽으로도 넘치지 않는 크기 */}
            <div className='w-[min(92vw,calc((100dvh-9rem)*0.8),44rem)] overflow-hidden rounded-[20px] ring-1 ring-white/15'>
              <CardSlide card={card} index={i} total={total} source={source} />
            </div>
          </div>
        ))}
      </div>

      <div className='flex h-20 shrink-0 items-center justify-center gap-4 pb-[env(safe-area-inset-bottom)]'>
        <button
          type='button'
          aria-label='이전 카드'
          disabled={current === 0}
          onClick={() => goTo(target.current - 1)}
          className={cn(roundButton, 'size-11 disabled:opacity-30')}
        >
          <ChevronLeft className='size-5' aria-hidden />
        </button>
        <button
          type='button'
          aria-label='다음 카드'
          disabled={current === total - 1}
          onClick={() => goTo(target.current + 1)}
          className={cn(roundButton, 'size-11 disabled:opacity-30')}
        >
          <ChevronRight className='size-5' aria-hidden />
        </button>
      </div>
    </>
  );
};

/** 카드만 크게 보는 전체 화면 보기. 화살표, 좌우 방향키, 스와이프로 넘긴다. */
const CardViewer = ({ cards, source, openIndex, onClose, onCloseFocus }: Props) => {
  const index = useRef(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const onIndex = useCallback((i: number) => {
    index.current = i;
  }, []);
  const close = () => onClose(index.current);

  useLayoutEffect(() => {
    if (openIndex !== null) index.current = openIndex;
  }, [openIndex]);

  return (
    <DialogPrimitive.Root open={openIndex !== null} onOpenChange={(open) => !open && close()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className='fixed inset-0 z-50 bg-black/85 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0' />
        <DialogPrimitive.Content
          ref={contentRef}
          aria-describedby={undefined}
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            contentRef.current?.focus();
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            onCloseFocus();
          }}
          className='fixed inset-0 z-50 flex h-dvh flex-col pt-[env(safe-area-inset-top)] outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0'
        >
          <DialogPrimitive.Title className='sr-only'>카드 크게 보기</DialogPrimitive.Title>
          {openIndex !== null ? (
            <ViewerBody cards={cards} source={source} initial={openIndex} onIndex={onIndex} close={close} />
          ) : null}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};

export default CardViewer;
