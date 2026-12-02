import { Metadata } from 'next';

import ProjectList from '@/components/about/project-list';
import CopyLinkButton from '@/components/common/CopyLinkButton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import * as D from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { blogLocale, blogName, blogThumbnailURL, CONTENT_WIDTH_CLASS, rssAlternateTypes } from '@/config/const';
import { DATAS } from '@/config/types';
import { getSortedProjectList } from '@/lib/project';
import { cn } from '@/lib/utils';
import { GlobeIcon, MailIcon } from 'lucide-react';

export function generateMetadata(): Metadata {
  const data = DATAS.data;
  const title = `${data.name} | ${data.about}`;
  return {
    title,
    description: data.summary,
    alternates: { canonical: '/about', types: rssAlternateTypes },
    openGraph: {
      title,
      description: data.summary,
      siteName: blogName,
      url: '/about',
      locale: blogLocale,
      images: [blogThumbnailURL],
      type: 'profile',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: data.summary,
      images: [blogThumbnailURL],
    },
  };
}

// 소개 페이지 한 줄: 왼쪽 라벨, 오른쪽 내용. 모바일에서는 위아래로 쌓인다.
const Row = ({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) => (
  <section
    className={cn(
      'grid grid-cols-1 gap-3 border-t border-border/70 py-8 sm:grid-cols-[8rem_1fr] sm:gap-8 print:py-4',
      className
    )}
  >
    <h2 className='text-[15px] font-semibold text-foreground'>{label}</h2>
    <div className='min-w-0'>{children}</div>
  </section>
);

const Chip = ({ children }: { children: React.ReactNode }) => (
  <li className='rounded-full border border-border/80 px-3 py-1 text-[13px] text-foreground/85'>{children}</li>
);

export default async function AboutPage() {
  const RESUME_DATA = DATAS.data;
  const projectList = await getSortedProjectList();
  return (
    <div className={cn(CONTENT_WIDTH_CLASS, 'pb-20 pt-8 sm:pt-12 print:p-12 print:pt-0')}>
      {/* 목록 첫 화면의 프로필과 같은 모양 */}
      <header className='flex items-start justify-between gap-6 pb-8'>
        <div className='min-w-0'>
          <h1 className='text-[28px] font-bold leading-tight tracking-tight text-foreground sm:text-[32px]'>
            {RESUME_DATA.name}
          </h1>
          <p className='mt-0.5 text-[15px] text-muted-foreground'>{RESUME_DATA.about}</p>
          <p className='mt-4 text-[15px] text-foreground/85'>
            <a
              className='inline-flex items-center gap-x-1.5 hover:underline'
              href={RESUME_DATA.locationLink}
              target='_blank'
              rel='noopener noreferrer'
            >
              <GlobeIcon className='size-3.5 text-muted-foreground' aria-hidden /> {RESUME_DATA.location}
            </a>
          </p>
          <div className='mt-4 flex gap-2 print:hidden'>
            {RESUME_DATA.contact.social.map((social) => (
              <Button key={social.name} className='size-9 rounded-full' variant='outline' size='icon' asChild>
                <a href={social.url} target='_blank' rel='noopener noreferrer' aria-label={social.name}>
                  <social.icon className='size-4' />
                </a>
              </Button>
            ))}
            {RESUME_DATA.contact.email && (
              <D.Dialog>
                <D.DialogTrigger asChild>
                  <Button className='size-9 rounded-full' variant='outline' size='icon' aria-label='이메일 주소 보기'>
                    <MailIcon className='size-4' />
                  </Button>
                </D.DialogTrigger>
                <D.DialogContent className='max-w-[300px]'>
                  <D.DialogHeader>
                    <D.DialogTitle className='p-0'>이메일 주소</D.DialogTitle>
                    <D.DialogDescription></D.DialogDescription>
                  </D.DialogHeader>
                  <div className='flex items-center space-x-2'>
                    <div className='grid flex-1 gap-2'>
                      <label htmlFor='link' className='sr-only'>
                        이메일 주소
                      </label>
                      <Input id='link' defaultValue={RESUME_DATA.contact.email} readOnly />
                    </div>
                    <CopyLinkButton variant='default' url={RESUME_DATA.contact.email} className='p-3' />
                  </div>
                </D.DialogContent>
              </D.Dialog>
            )}
          </div>
        </div>
        <Avatar className='size-16 shrink-0 border border-border/70 sm:size-[84px]'>
          <AvatarImage alt={RESUME_DATA.name} src={RESUME_DATA.avatarUrl} />
          <AvatarFallback>{RESUME_DATA.initials}</AvatarFallback>
        </Avatar>
      </header>

      <Row label='About'>
        <p
          className={cn(
            'text-pretty text-[16px] leading-[1.8] text-foreground/85 print:text-[12px]',
            DATAS.aboutClassName
          )}
        >
          {RESUME_DATA.summary}
        </p>
      </Row>

      <Row label='Intro'>
        <p className='text-[16px] leading-relaxed text-foreground/85'>
          Hi, I&apos;m <b className='text-foreground'>Yoo, Seongsu</b>
          <br />
          FE Developer 🚀 from Korea
        </p>
      </Row>

      <Row label='Interests'>
        <ul className='flex flex-wrap gap-1.5'>
          {['ML', 'DL', 'PWA', 'WebAssembly', 'Socket.io', 'Flutter'].map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </ul>
      </Row>

      <Row label='Experienced'>
        <div className='grid grid-cols-1 gap-5'>
          {[
            {
              title: 'Framework & Library',
              items: ['React, Next.js, Redux, TanStack Query', 'Node.js, Express, NestJS', 'Tailwind CSS, Shadcn UI'],
            },
            { title: 'Language', items: ['TypeScript, JavaScript', 'Python (Data / Scripting)'] },
            { title: 'Tool', items: ['GitHub / Actions, Vercel', 'Docker, PNPM, ESLint/Prettier'] },
          ].map((group) => (
            <div key={group.title}>
              <h3 className='text-sm font-medium text-foreground'>{group.title}</h3>
              <ul className='mt-1.5 space-y-1 text-[15px] leading-snug text-muted-foreground'>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Row>

      <Row label='Etc'>
        <ul className='list-disc space-y-1 pl-5 text-[16px] leading-relaxed text-foreground/85 marker:text-muted-foreground'>
          <li>블로그/문서화를 통한 지식 공유를 즐깁니다.</li>
          <li>사용자 경험과 성능을 함께 개선하는 것을 선호합니다.</li>
        </ul>
      </Row>

      <Row label='Skills'>
        <ul className='flex flex-wrap gap-1.5'>
          {RESUME_DATA.skills.map((skill) => (
            <Chip key={skill}>{skill}</Chip>
          ))}
        </ul>
      </Row>

      <Row label='Projects' className='print-force-new-page scroll-mb-16'>
        <ProjectList list={projectList} />
      </Row>
    </div>
  );
}
