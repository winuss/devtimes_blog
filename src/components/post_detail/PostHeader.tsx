import Link from 'next/link';

import { Post } from '@/config/types';

interface Props {
  post: Post;
}

const toISO = (value?: Date | string) => (value ? new Date(value).toISOString() : undefined);

/**
 * 피드의 글 하나를 펼친 모양. 피드와 같은 작성자 줄(사진, 이름, 카테고리, 날짜)로 시작하고
 * 제목과 요약은 왼쪽 정렬로 둔다.
 */
export const PostHeader = ({ post }: Props) => {
  const hasCards = !!post.cards?.length;

  return (
    <header className='not-prose pt-8 sm:pt-12'>
      <div className='flex items-center gap-3'>
        <img
          src='/profile.png'
          alt=''
          width={40}
          height={40}
          className='size-10 shrink-0 rounded-full object-cover dark:ring-1 dark:ring-white/15'
        />
        <div className='min-w-0 text-sm leading-5'>
          <Link href='/' className='font-semibold text-foreground hover:underline'>
            devtimes
          </Link>
          <p className='flex flex-wrap items-center gap-x-1.5 text-muted-foreground'>
            <Link
              href={`/?category=${encodeURIComponent(post.categoryPath)}`}
              className='hover:text-foreground'
            >
              {post.categoryPublicName}
            </Link>
            <span aria-hidden className='text-muted-foreground/60'>
              ·
            </span>
            <time dateTime={toISO(post.date)}>{post.dateString}</time>
            <span aria-hidden className='text-muted-foreground/60'>
              ·
            </span>
            <span>{hasCards ? `카드 ${post.cards!.length}장` : `${post.readingMinutes}분 읽기`}</span>
          </p>
        </div>
      </div>

      <h1 className='mt-6 text-balance break-keep text-[1.9rem] font-bold leading-[1.25] tracking-[-0.035em] text-foreground sm:text-[2.5rem]'>
        {post.title}
      </h1>
      {post.desc ? (
        <p className='mt-4 break-keep text-[17px] leading-relaxed text-muted-foreground'>{post.desc}</p>
      ) : null}
    </header>
  );
};
