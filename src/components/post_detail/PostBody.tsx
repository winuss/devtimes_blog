import { MdxComponents } from '../mdx';
import { Post } from '@/config/types';
import Link from 'next/link';
import dayjs from 'dayjs';
import { getRelatedPosts, getSeriesNav } from '@/lib/post';
// @ts-expect-error no types
import remarkA11yEmoji from '@fec/remark-a11y-emoji';
import { MDXRemote } from 'next-mdx-remote/rsc';
import rehypePrettyCode from 'rehype-pretty-code';
import rehypeSlug from 'rehype-slug';
import remarkBreaks from 'remark-breaks';
import remarkGfm from 'remark-gfm';

interface Props {
  post: Post;
}

export const PostBody = async ({ post }: Props) => {
  const related = await getRelatedPosts(post, 5);
  const series = await getSeriesNav(post);
  return (
    <div className='prose prose-neutral max-w-none dark:prose-invert'>
      <MDXRemote
        source={post.content}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm, remarkA11yEmoji, remarkBreaks],
            rehypePlugins: [
              [
                // @ts-ignore
                rehypePrettyCode,
                { theme: { dark: 'github-dark-dimmed', light: 'github-light' } },
              ],
              rehypeSlug,
            ],
          },
        }}
        components={MdxComponents}
      />
      {post.tags?.length ? (
        <ul className='not-prose mt-12 flex flex-wrap gap-2 text-[13px] font-semibold'>
          {post.tags.map((t) => (
            <li key={t}>
              <Link
                href={`/?tag=${encodeURIComponent(t)}`}
                className='inline-flex h-8 items-center rounded-full bg-tile px-3.5 text-foreground transition-colors hover:bg-foreground hover:text-background'
              >
                #{t}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      {series.prev || series.next ? (
        <nav
          aria-label={`${post.series} 시리즈`}
          className='not-prose mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2'
        >
          {series.prev ? (
            <Link href={series.prev.url} className='group block rounded-[20px] bg-tile p-5'>
              <span className='text-[13px] text-muted-foreground'>이전 글</span>
              <span className='mt-1 line-clamp-2 block text-[15px] font-semibold leading-snug text-foreground group-hover:underline'>
                {series.prev.title}
              </span>
            </Link>
          ) : (
            <span className='hidden sm:block' />
          )}
          {series.next ? (
            <Link
              href={series.next.url}
              className='group block rounded-[20px] bg-tile p-5 sm:text-right'
            >
              <span className='text-[13px] text-muted-foreground'>다음 글</span>
              <span className='mt-1 line-clamp-2 block text-[15px] font-semibold leading-snug text-foreground group-hover:underline'>
                {series.next.title}
              </span>
            </Link>
          ) : null}
        </nav>
      ) : null}
      {related.length ? (
        <section className='not-prose mt-14'>
          <h2 className='text-[20px] font-bold tracking-[-0.03em] text-foreground'>같은 태그의 글</h2>
          <ul className='mt-4 divide-y divide-foreground/10 rounded-[22px] bg-tile px-5'>
            {related.map((p) => (
              <li key={p.url}>
                <Link href={p.url} className='group flex items-baseline justify-between gap-4 py-4'>
                  <span className='line-clamp-2 text-[15px] font-medium leading-snug text-foreground group-hover:underline'>
                    {p.title}
                  </span>
                  <time className='shrink-0 text-[13px] tabular-nums text-muted-foreground'>
                    {dayjs(p.date).format('YYYY.MM.DD')}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
};
