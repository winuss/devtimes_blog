'use client';

import { Fragment, ReactNode, useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { usePathname, useRouter } from 'next/navigation';
import CategoryTabs from './CategoryTabs';
import FeedItem, { FeedPost } from './FeedItem';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { SearchX, X } from 'lucide-react';

import { getCategoryPublicName, resolveFilters } from '@/config/taxonomy';
import { PostCardSlide } from '@/config/types';
import { useHydratedSearchParams } from '@/hook/useHydratedSearchParams';

const AdInList = dynamic(() => import('@/components/ads/AdInList'), { ssr: false });
import PostCardSkeleton from './PostCardSkeleton';
import Pagination from './Pagination';

type SearchIndexPost = {
  url: string;
  slug: string;
  categoryPath: string;
  title: string;
  desc?: string;
  tags?: string[];
  date?: string;
  thumbnail?: string;
  cards?: PostCardSlide[];
  cardSource?: string;
  content: string;
  searchText: string;
};

const PAGE_SIZE = 12;

interface Props {
  categoryTabs: { dir: string; label: string }[];
}

export default function PostListClient({ categoryTabs }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const { searchParams, hydrated } = useHydratedSearchParams();
  const q = searchParams.get('q') || '';
  const { category, tag, keyword } = resolveFilters(
    searchParams.get('category') || '',
    searchParams.get('tag') || ''
  );
  const page = Math.max(1, Number(searchParams.get('page') || '1'));

  const [allPosts, setAllPosts] = useState<SearchIndexPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setIsLoading(true);
        
        // 로컬스토리지에서 캐시된 데이터 확인
        const cachedData = localStorage.getItem('search-index-cache');
        const cachedVersion = localStorage.getItem('search-index-version');
        
        const headers: HeadersInit = {};
        if (cachedVersion) {
          headers['If-None-Match'] = cachedVersion;
        }
        
        const res = await fetch('/search-index.json', { 
          cache: 'default',
          headers
        });
        
        if (res.status === 304 && cachedData) {
          // 304 Not Modified - 캐시된 데이터 사용
          const data = JSON.parse(cachedData);
          if (!cancelled) setAllPosts(data.posts || []);
        } else if (res.ok) {
          // 새 데이터 받아옴
          const data = await res.json();
          if (!cancelled) {
            setAllPosts(data.posts || []);
            // 새 데이터를 로컬스토리지에 캐시
            localStorage.setItem('search-index-cache', JSON.stringify(data));
            localStorage.setItem('search-index-version', data.version || '');
          }
        } else {
          throw new Error(`failed to fetch index: ${res.status}`);
        }
      } catch (e: any) {
        if (!cancelled) setError(e?.message || 'failed to load');
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    const byCategory = (p: SearchIndexPost) => (category ? p.categoryPath === category : true);
    const byTag = (p: SearchIndexPost) => (tag ? (p.tags || []).includes(tag) : true);
    const byQuery = (p: SearchIndexPost) => (q ? p.searchText.toLowerCase().includes(q.toLowerCase()) : true);
    const byKeyword = (p: SearchIndexPost) =>
      keyword ? p.searchText.toLowerCase().includes(keyword.toLowerCase()) : true;
    return allPosts.filter((p) => byCategory(p) && byTag(p) && byKeyword(p) && byQuery(p));
  }, [allPosts, tag, keyword, q, category]);

  const sorted = useMemo(() => {
    // 작성일 최신순 정렬 (내림차순)
    return [...filtered].sort((a, b) => {
      const av = a.date ? dayjs(a.date).valueOf() : 0;
      const bv = b.date ? dayjs(b.date).valueOf() : 0;
      return bv - av;
    });
  }, [filtered]);

  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const items = sorted.slice(start, start + PAGE_SIZE);

  const removeParam = (key: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete(key);
    params.delete('page');
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  const activeFilters = [
    q && { key: 'q', label: `"${q}"` },
    (tag || keyword) && { key: 'tag', label: `#${tag || keyword}` },
  ].filter(Boolean) as { key: string; label: string }[];

  const estimateReadingMinutes = (text: string) => {
    const words = (text || '').trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
  };

  const makeExcerpt = (text: string, maxLen = 240) => {
    if (!text) return '';
    const t = text.trim();
    if (t.length <= maxLen) return t;
    const sliced = t.slice(0, maxLen);
    const lastSpace = sliced.lastIndexOf(' ');
    return (lastSpace > 0 ? sliced.slice(0, lastSpace) : sliced).concat('…');
  };

  const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const stripLeadingTitle = (text: string, title?: string) => {
    if (!text || !title) return text;
    const pattern = new RegExp('^\\s*' + escapeRegExp(title) + '(?:\n|\s|:|—|-)*', 'i');
    return text.replace(pattern, '');
  };

  // 왼쪽에 글 개수, 오른쪽 끝에 카테고리 탭
  const toolbar = (count: ReactNode) => (
    <div className='mt-9 flex items-center justify-between gap-3 pb-3'>
      <div className='shrink-0 text-sm text-muted-foreground'>{count}</div>
      {/* key: 첫 로딩에서 '전체'에서 미끄러져 오지 않고 바로 제자리에 나오게 한다 */}
      <CategoryTabs key={hydrated ? 'ready' : 'static'} tabs={categoryTabs} current={category} />
    </div>
  );

  if (isLoading)
    return (
      <section aria-busy='true'>
        {toolbar(<div className='h-4 w-12 animate-pulse rounded-md bg-tile' />)}
        <ul className='list-none space-y-3'>
          {Array.from({ length: 6 }).map((_, idx) => (
            <li key={idx} className='min-w-0'>
              <PostCardSkeleton />
            </li>
          ))}
        </ul>
      </section>
    );
  if (error)
    return (
      <div className='mt-7 rounded-[22px] bg-tile px-6 py-12 text-center text-sm text-muted-foreground'>
        글 목록을 불러오지 못했습니다. 새로고침해 주세요.
        <span className='mt-1 block text-xs opacity-70'>{error}</span>
      </div>
    );

  return (
    <section>
      {toolbar(
        <>
          글 <strong className='font-semibold tabular-nums text-foreground'>{total}</strong>개
        </>
      )}
      {activeFilters.length ? (
        <div className='flex flex-wrap items-center gap-2 pb-3 text-sm text-muted-foreground'>
          {activeFilters.map((f) => (
            <button
              key={f.key}
              type='button'
              onClick={() => removeParam(f.key)}
              className='inline-flex items-center gap-1 rounded-full bg-tile py-1 pl-3 pr-2 text-xs font-semibold text-foreground transition-colors hover:bg-foreground hover:text-background'
              aria-label={`${f.label} 필터 해제`}
            >
              {f.label}
              <X className='size-3.5 opacity-60' aria-hidden />
            </button>
          ))}
          {activeFilters.length > 1 ? (
            <Link href='/' className='text-xs underline-offset-4 hover:text-foreground hover:underline'>
              모두 해제
            </Link>
          ) : null}
        </div>
      ) : null}

      {total === 0 ? (
        <div className='flex flex-col items-center gap-2 rounded-[22px] bg-tile px-6 py-16 text-center'>
          <SearchX className='size-7 text-muted-foreground/70' aria-hidden />
          <p className='mt-1 text-base font-medium text-foreground'>조건에 맞는 글이 없습니다</p>
          <p className='text-sm text-muted-foreground'>다른 검색어나 태그로 찾아보세요.</p>
          <Link
            href='/'
            className='mt-3 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85'
          >
            전체 글 보기
          </Link>
        </div>
      ) : null}

      <ul className='list-none space-y-3'>
        {items.map((p, idx) => {
          const baseForExcerpt = stripLeadingTitle(p.searchText || '', p.title || '');
          const feedPost: FeedPost = {
            url: p.url,
            title: p.title,
            categoryPath: p.categoryPath,
            categoryPublicName: getCategoryPublicName(p.categoryPath),
            date: p.date,
            dateString: p.date ? dayjs(p.date).format('YYYY.MM.DD') : '',
            readingMinutes: estimateReadingMinutes(p.content),
            // 카드 글은 카드가 본문 역할을 하니 desc만 짧게 보여준다
            excerpt: p.cards?.length ? p.desc : makeExcerpt(baseForExcerpt, 220),
            tags: p.tags,
            thumbnail: p.thumbnail,
            cards: p.cards,
            cardSource: p.cardSource,
          };
          return (
            <Fragment key={`row-${p.url}-${p.date || ''}`}>
              <li className='min-w-0'>
                <FeedItem post={feedPost} />
              </li>
              {(idx + 1) % 4 === 0 ? <AdInList key={`ad-${p.url}-${idx}`} /> : null}
            </Fragment>
          );
        })}
      </ul>
      <Pagination currentPage={page} totalPages={totalPages} />
    </section>
  );
}


