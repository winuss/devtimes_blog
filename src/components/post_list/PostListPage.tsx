import LinkOrAnchor from '@/components/common/LinkOrAnchor';

import TagFilter from './TagFilter';
import PostListClient from './PostListClient';
import { blogDesc, blogName, CONTENT_WIDTH_CLASS } from '@/config/const';
import { getCategoryPublicName, getSortedPostList } from '@/lib/post';

interface PostListProps {
  category?: string;
  page?: number;
  pageSize?: number;
  tag?: string;
  q?: string;
}

const profileLinks = [
  { name: 'About', href: '/about' },
  { name: 'GitHub', href: 'https://github.com/winuss', external: true, file: true },
  // RSS는 페이지가 아니라 파일이라 <Link>로 걸면 정적 사이트에서 /rss.xml.txt를 미리 받으려다 404가 난다
  { name: 'RSS', href: '/rss.xml', file: true },
];

// 글이 많은 순서의 카테고리 탭. 서버에서 만들어 첫 화면부터 탭이 다 보인다
const getCategoryTabs = async () => {
  const counts = new Map<string, number>();
  (await getSortedPostList()).forEach((p) =>
    counts.set(p.categoryPath, (counts.get(p.categoryPath) ?? 0) + 1)
  );
  const tabs = Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([dir]) => ({ dir, label: getCategoryPublicName(dir) }));
  return [{ dir: '', label: '전체' }, ...tabs];
};

// 이름과 소개, 오른쪽에 프로필 사진. 아래로 카테고리 탭과 피드가 이어진다.
const PostListPage = async ({ tag, q }: PostListProps) => {
  const categoryTabs = await getCategoryTabs();
  return (
    <section className={`${CONTENT_WIDTH_CLASS} pb-20 pt-8 sm:pt-12`}>
      <header className='flex items-start justify-between gap-6'>
        <div className='min-w-0'>
          <h1 className='text-balance text-[1.9rem] font-bold leading-[1.22] tracking-[-0.04em] text-foreground sm:text-[2.75rem]'>
            {blogName}
          </h1>
          <p className='mt-3 max-w-[30rem] text-pretty break-keep text-[15px] leading-[1.6] text-muted-foreground sm:text-[16px]'>{blogDesc}</p>
          <ul className='mt-5 flex gap-2 text-[13px] font-semibold'>
            {profileLinks.map((l) => (
              <li key={l.name}>
                <LinkOrAnchor
                  href={l.href}
                  plain={l.file}
                  {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className='inline-flex h-8 items-center rounded-full bg-tile px-3.5 text-foreground transition-colors hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
                >
                  {l.name}
                </LinkOrAnchor>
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
      <PostListClient categoryTabs={categoryTabs} tagFilter={<TagFilter searchParams={{ q, tag }} />} />
    </section>
  );
};

export default PostListPage;
