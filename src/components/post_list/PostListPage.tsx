import Link from 'next/link';

import TagFilter from './TagFilter';
import PostListClient from './PostListClient';
import { blogDesc, CONTENT_WIDTH_CLASS } from '@/config/const';

interface PostListProps {
  category?: string;
  page?: number;
  pageSize?: number;
  tag?: string;
  q?: string;
}

const profileLinks = [
  { name: 'About', href: '/about' },
  { name: 'GitHub', href: 'https://github.com/winuss', external: true },
  { name: 'RSS', href: '/rss.xml' },
];

// Threads 프로필처럼: 이름과 소개, 오른쪽에 프로필 사진. 아래로 카테고리 탭과 피드가 이어진다.
const PostListPage = async ({ tag, q }: PostListProps) => {
  return (
    <section className={`${CONTENT_WIDTH_CLASS} pb-20 pt-8 sm:pt-12`}>
      <header className='flex items-start justify-between gap-6'>
        <div className='min-w-0'>
          <h1 className='text-[28px] font-bold leading-tight tracking-tight text-foreground sm:text-[32px]'>
            devtimes
          </h1>
          <p className='mt-0.5 text-[15px] text-muted-foreground'>개발 블로그</p>
          <p className='mt-4 text-[15px] leading-relaxed text-foreground/85'>{blogDesc}</p>
          <ul className='mt-4 flex gap-4 text-sm'>
            {profileLinks.map((l) => (
              <li key={l.name}>
                <Link
                  href={l.href}
                  {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className='rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
                >
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <img
          src='/profile.png'
          alt='devtimes 프로필 사진'
          width={84}
          height={84}
          className='size-16 shrink-0 rounded-full border border-border/70 object-cover sm:size-[84px]'
        />
      </header>
      <PostListClient tagFilter={<TagFilter searchParams={{ q, tag }} />} />
    </section>
  );
};

export default PostListPage;
