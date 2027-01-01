import { Fragment, ReactNode } from 'react';

import { PostCardSlide } from '@/config/types';

// `**강조**`만 지원한다. 카드는 짧은 글이라 그 이상의 마크다운은 쓰지 않는다.
const renderInline = (text: string): ReactNode =>
  text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <span key={i} className='font-bold text-[#c8f53c]'>
        {part.slice(2, -2)}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );

interface Props {
  card: PostCardSlide;
  index: number;
  total: number;
  source?: string;
}

/**
 * 4:5 비율의 카드 한 장. 글자 크기를 카드 너비(cqw) 기준으로 잡아서
 * 피드의 작은 카드와 상세 페이지의 큰 카드가 같은 이미지처럼 보이게 한다.
 * 280px보다 좁으면 자리가 모자라므로 칩은 숨긴다.
 */
const CardSlide = ({ card, index, total, source }: Props) => {
  const isCover = card.type === 'cover';
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className='card-slide relative aspect-[4/5] w-full overflow-hidden rounded-[inherit] bg-[#121211] dark:ring-1 dark:ring-inset dark:ring-white/10 text-[#f2f1ea] [container-type:inline-size]'>
      <div className='flex h-full flex-col px-[8cqw] pb-[7cqw] pt-[8cqw]'>
        <div className='flex items-center justify-between font-mono text-[max(7.5px,2.4cqw)] text-[#8f8f88]'>
          <span>{'// devtimes'}</span>
          <span className='tabular-nums'>
            {pad(index + 1)} / {pad(total)}
          </span>
        </div>

        <div className={isCover ? 'mt-[6cqw]' : 'mt-[9cqw]'}>
          {card.label ? (
            isCover ? (
              <span className='inline-block rounded-[0.8cqw] bg-[#c8f53c] px-[1.8cqw] py-[0.8cqw] font-mono text-[max(7.5px,2.6cqw)] font-bold uppercase leading-none text-[#121211]'>
                {card.label}
              </span>
            ) : (
              <span className='font-mono text-[max(7.5px,2.6cqw)] font-semibold text-[#c8f53c]'>
                {card.label}
              </span>
            )
          ) : null}

          {card.title ? (
            <h3
              className={
                isCover
                  ? 'mt-[4cqw] whitespace-pre-line break-keep text-[10.5cqw] font-black leading-[1.08] tracking-[-0.04em]'
                  : 'mt-[3cqw] whitespace-pre-line break-keep text-[6.6cqw] font-extrabold leading-[1.2] tracking-[-0.03em]'
              }
            >
              {renderInline(card.title)}
            </h3>
          ) : null}
        </div>

        {card.stat ? (
          <p className='mt-[5cqw] font-mono text-[16cqw] font-bold leading-none tracking-[-0.05em] text-[#c8f53c]'>
            {card.stat}
          </p>
        ) : null}

        {card.body ? (
          <p
            className={
              isCover
                ? 'mt-[4.5cqw] whitespace-pre-line break-keep text-[max(8.5px,3.4cqw)] font-medium leading-[1.55] text-[#f2f1ea]/85'
                : 'mt-[5cqw] whitespace-pre-line break-keep text-[max(8px,3.5cqw)] leading-[1.65] text-[#f2f1ea]/80'
            }
          >
            {renderInline(card.body)}
          </p>
        ) : null}

        {card.items?.length ? (
          <ul className='mt-[5cqw] flex flex-col gap-[2.4cqw]'>
            {card.items.map((item, i) => (
              <li key={i} className='flex gap-[2.4cqw] break-keep text-[3.3cqw] leading-[1.5]'>
                <span className='shrink-0 font-mono text-[#c8f53c]'>{pad(i + 1)}</span>
                <span className='text-[#f2f1ea]/85'>{renderInline(item)}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {card.chips?.length ? (
          <ul className='mt-[5.5cqw] flex flex-wrap gap-[1.2cqw] [@container_(max-width:280px)]:hidden'>
            {card.chips.map((chip) => (
              <li
                key={chip}
                className='rounded-full border border-[#3d3d39] px-[2cqw] py-[0.8cqw] font-mono text-[max(8px,2.2cqw)] leading-none text-[#f2f1ea]/90'
              >
                {chip}
              </li>
            ))}
          </ul>
        ) : null}

        <div className='mt-auto flex items-end justify-between gap-[3cqw] pt-[4cqw] text-[max(7.5px,2.4cqw)] text-[#8f8f88]'>
          <span className='min-w-0 truncate'>
            {isCover && source ? `출처: ${source}` : 'blog.devtimes.com'}
          </span>
          {index < total - 1 ? (
            <span className='shrink-0 text-[#c8f53c]'>넘겨보기 →</span>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default CardSlide;
