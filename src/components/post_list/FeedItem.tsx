import Link from 'next/link';

import CardDeck from '@/components/cards/CardDeck';
import { PostCardSlide } from '@/config/types';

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
 * Threads처럼 프로필 사진 옆에 글이 붙는 한 줄 피드 아이템.
 * 제목 링크가 아이템 전체를 덮고(after:inset-0), 캐러셀은 그 위(z-10)에 올려서 스와이프와 버튼이 동작하게 한다.
 */
const FeedItem = ({ post }: { post: FeedPost }) => {
  const tags = post.tags ?? [];
  const visibleTags = tags.slice(0, MAX_VISIBLE_TAGS);
  const hasCards = !!post.cards?.length;

  return (
    <article className='group relative flex gap-3 py-5 sm:gap-4 sm:py-6'>
      <img
        src='/profile.png'
        alt=''
        width={40}
        height={40}
        className='size-9 shrink-0 rounded-full border border-border/70 object-cover sm:size-10'
      />

      <div className='min-w-0 flex-1'>
        <div className='flex flex-wrap items-center gap-x-1.5 text-[13px] leading-5 sm:text-sm'>
          <span className='font-semibold text-foreground'>devtimes</span>
          <Link
            href={`/?category=${encodeURIComponent(post.categoryPath)}`}
            className='relative z-10 text-muted-foreground hover:text-foreground'
          >
            {post.categoryPublicName}
          </Link>
          {post.dateString ? (
            <>
              <span aria-hidden className='text-muted-foreground/60'>
                ·
              </span>
              <time dateTime={post.date} className='text-muted-foreground'>
                {post.dateString}
              </time>
            </>
          ) : null}
        </div>

        <h2 className='mt-1 text-balance break-keep text-[17px] font-semibold leading-snug tracking-tight text-foreground sm:text-lg'>
          <Link
            href={post.url}
            className='outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-ring'
          >
            {post.title}
          </Link>
        </h2>

        {post.excerpt ? (
          <p
            className={
              hasCards
                ? 'mt-1.5 line-clamp-2 text-[15px] leading-relaxed text-foreground/75'
                : 'mt-1.5 line-clamp-3 text-[15px] leading-relaxed text-foreground/75'
            }
          >
            {post.excerpt}
          </p>
        ) : null}

        {hasCards ? (
          <CardDeck
            cards={post.cards!}
            source={post.cardSource}
            variant='feed'
            href={post.url}
            className='relative z-10 -mr-4 mt-3 sm:-mr-6'
          />
        ) : post.thumbnail ? (
          <img
            src={post.thumbnail}
            alt=''
            loading='lazy'
            className='mt-3 max-h-80 w-full rounded-xl border border-border/70 object-cover'
          />
        ) : null}

        <div className='mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-muted-foreground'>
          {hasCards ? <span>카드 {post.cards!.length}장</span> : <span>{post.readingMinutes}분 읽기</span>}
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
      </div>
    </article>
  );
};

export default FeedItem;
