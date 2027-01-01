import Link from 'next/link';

import CardDeck from '@/components/cards/CardDeck';
import { PostCardSlide } from '@/config/types';
import { cn } from '@/lib/utils';

export interface FeedPost {
  url: string;
  title: string;
  categoryPath: string;
  categoryPublicName: string;
  dateString: string;
  date?: string;
  readingMinutes: number;
  excerpt?: string;
  tags?: string[];
  thumbnail?: string;
  cards?: PostCardSlide[];
  cardSource?: string;
}

const MAX_VISIBLE_TAGS = 3;

/**
 * 피드의 글 하나. 본 사이트 앱 카드와 같은 회색 타일이고 카드뉴스는 오른쪽 끝까지 이어진다.
 * 제목 링크가 아이템 전체를 덮고(after:inset-0), 캐러셀은 그 위(z-10)에 올려서 스와이프와 버튼이 동작하게 한다.
 */
const FeedItem = ({ post }: { post: FeedPost }) => {
  const tags = post.tags ?? [];
  const visibleTags = tags.slice(0, MAX_VISIBLE_TAGS);
  const hasCards = !!post.cards?.length;

  return (
    <article className='group relative overflow-hidden rounded-[22px] bg-tile p-5 sm:p-6'>
      <div className='flex items-center gap-2 text-[13px] leading-5 text-muted-foreground'>
        <img
          src='/profile.png'
          alt=''
          width={24}
          height={24}
          className='size-6 shrink-0 rounded-full object-cover dark:ring-1 dark:ring-white/15'
        />
        <span className='font-semibold text-foreground'>devtimes</span>
        <Link
          href={`/?category=${encodeURIComponent(post.categoryPath)}`}
          className='relative z-10 hover:text-foreground'
        >
          {post.categoryPublicName}
        </Link>
        {post.dateString ? (
          <time dateTime={post.date} className='ml-auto tabular-nums'>
            {post.dateString}
          </time>
        ) : null}
      </div>

      <div className='mt-3.5 flex items-start gap-4 sm:gap-6'>
        <div className='min-w-0 flex-1'>
          <h2 className='text-balance text-[19px] font-bold leading-[1.35] tracking-[-0.025em] text-foreground sm:text-[22px]'>
            <Link
              href={post.url}
              className='decoration-2 underline-offset-4 outline-none after:absolute after:inset-0 after:rounded-[22px] focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring group-hover:underline'
            >
              {post.title}
            </Link>
          </h2>

          {post.excerpt ? (
            <p
              className={cn(
                'mt-2 text-[15px] leading-[1.65] text-muted-foreground',
                hasCards ? 'line-clamp-2' : 'line-clamp-3'
              )}
            >
              {post.excerpt}
            </p>
          ) : null}
        </div>
        {!hasCards && post.thumbnail ? (
          <img
            src={post.thumbnail}
            alt=''
            loading='lazy'
            className='mt-1 size-20 shrink-0 rounded-[14px] object-cover sm:h-[104px] sm:w-[164px]'
          />
        ) : null}
      </div>

      {hasCards ? (
        <CardDeck
          cards={post.cards!}
          source={post.cardSource}
          variant='feed'
          href={post.url}
          className='relative z-10 -mr-5 mt-4 sm:-mr-6'
        />
      ) : null}

      <div className='mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-muted-foreground'>
        <span className='font-semibold text-foreground'>
          {hasCards ? `카드 ${post.cards!.length}장` : `${post.readingMinutes}분 읽기`}
        </span>
        {visibleTags.map((t) => (
          <Link
            key={t}
            href={`/?tag=${encodeURIComponent(t)}`}
            className='relative z-10 hover:text-foreground'
          >
            #{t}
          </Link>
        ))}
      </div>
    </article>
  );
};

export default FeedItem;
