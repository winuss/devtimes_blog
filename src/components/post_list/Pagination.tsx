'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

interface Props {
  currentPage: number;
  totalPages: number;
}

export default function Pagination({ currentPage, totalPages }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const go = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(page));
    router.push(`${pathname}?${params.toString()}`);
  };

  if (totalPages <= 1) return null;

  return (
    <nav
      className='mt-8 flex items-center justify-center gap-4'
      aria-label='페이지 탐색'
    >
      <button
        type='button'
        className='rounded-full bg-tile px-5 py-2.5 text-[14px] font-semibold text-foreground transition-colors hover:bg-foreground hover:text-background disabled:pointer-events-none disabled:opacity-40'
        disabled={currentPage <= 1}
        onClick={() => go(currentPage - 1)}
      >
        이전
      </button>
      <span className='text-sm tabular-nums text-muted-foreground'>
        {currentPage} / {totalPages}
      </span>
      <button
        type='button'
        className='rounded-full bg-tile px-5 py-2.5 text-[14px] font-semibold text-foreground transition-colors hover:bg-foreground hover:text-background disabled:pointer-events-none disabled:opacity-40'
        disabled={currentPage >= totalPages}
        onClick={() => go(currentPage + 1)}
      >
        다음
      </button>
    </nav>
  );
}


