import { Project } from '@/config/types';

interface Props {
  project: Project;
}

// 소개 페이지의 프로젝트 한 줄. 누르면 상세 내용이 대화상자로 열린다.
export function ProjectCard({ project }: Props) {
  const { title, desc, startMonthString, endMonthString, tags, link } = project;
  const tagList = tags.split(',').map((item) => item.trim());

  return (
    <div className='group py-4 text-left'>
      <div className='flex items-baseline justify-between gap-4'>
        <h3 className='flex items-center gap-1.5 text-[16px] font-semibold text-foreground group-hover:underline'>
          {title}
          {link && <span className='size-1.5 rounded-full bg-green-500' title='운영 중' />}
        </h3>
        <span className='shrink-0 text-[13px] tabular-nums text-muted-foreground'>
          {startMonthString} - {endMonthString}
        </span>
      </div>
      <p className='mt-1 text-[15px] leading-relaxed text-foreground/80'>{desc}</p>
      <p className='mt-2 text-[13px] text-muted-foreground'>{tagList.map((t) => `#${t}`).join('  ')}</p>
    </div>
  );
}
