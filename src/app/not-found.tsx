import Link from 'next/link';

import { CONTENT_WIDTH_CLASS } from '@/config/const';

const NotFound = () => {
  return (
    <div className={`${CONTENT_WIDTH_CLASS} flex flex-1 flex-col justify-center py-24`}>
      <p className='text-sm tabular-nums text-muted-foreground'>404</p>
      <h1 className='mt-2 text-[28px] font-bold tracking-tight text-foreground sm:text-[32px]'>
        이 주소에는 글이 없어요
      </h1>
      <p className='mt-3 text-[16px] leading-relaxed text-muted-foreground'>
        주소가 바뀌었거나 글이 내려갔을 수 있어요. 최근 글에서 찾아보세요.
      </p>
      <Link
        href='/'
        className='mt-8 w-fit rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
      >
        최근 글 보기
      </Link>
    </div>
  );
};

export default NotFound;
