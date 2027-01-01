import { Instagram } from 'lucide-react';

import ThreadsIcon from '@/components/icon/ThreadsIcon';

import PostListClient from './PostListClient';
import { blogDesc, blogHeadline, CONTENT_WIDTH_CLASS } from '@/config/const';
import { CATEGORIES } from '@/config/taxonomy';

const profileLinks = [
  { name: '스레드', icon: ThreadsIcon, href: 'https://www.threads.com/@devtimes_com' },
  { name: '인스타그램', icon: Instagram, href: 'https://www.instagram.com/devtimes_com' },
];

const categoryTabs = [
  { dir: '', label: '전체' },
  ...CATEGORIES.map(({ id, name }) => ({ dir: id, label: name })),
];

// 이름과 소개, 오른쪽에 프로필 사진. 아래로 카테고리 탭과 피드가 이어진다.
const PostListPage = () => {
  return (
    <section className={`${CONTENT_WIDTH_CLASS} pb-20 pt-8 sm:pt-12`}>
      <header className='flex items-start justify-between gap-6'>
        <div className='min-w-0'>
          <h1 className='text-balance text-[1.9rem] font-bold leading-[1.22] tracking-[-0.04em] text-foreground sm:text-[2.75rem]'>
            {blogHeadline}
          </h1>
          <p className='mt-3 max-w-[30rem] text-pretty break-keep text-[15px] leading-[1.6] text-muted-foreground sm:text-[16px]'>{blogDesc}</p>
          <ul className='mt-5 flex gap-2'>
            {profileLinks.map((l) => (
              <li key={l.name}>
                <a
                  href={l.href}
                  aria-label={l.name}
                  title={l.name}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex size-10 items-center justify-center rounded-full bg-tile text-foreground transition-colors hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
                >
                  <l.icon className='size-[18px]' />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <img
          src='/profile.png'
          alt='devtimes 프로필 사진'
          width={96}
          height={96}
          className='size-16 shrink-0 rounded-full object-cover dark:ring-1 dark:ring-white/15 sm:size-[96px]'
        />
      </header>
      <PostListClient categoryTabs={categoryTabs} />
    </section>
  );
};

export default PostListPage;
