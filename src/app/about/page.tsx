import { Metadata } from 'next';

import ContactLinks from '@/components/about/ContactLinks';
import ProjectList from '@/components/about/project-list';
import { blogLocale, blogName, blogThumbnailURL, CONTENT_WIDTH_CLASS, rssAlternateTypes } from '@/config/const';
import { DATAS } from '@/config/types';
import { getSortedProjectList } from '@/lib/project';
import { cn } from '@/lib/utils';
import { ArrowUpRight } from 'lucide-react';

export function generateMetadata(): Metadata {
  const data = DATAS.data;
  const title = `${data.name} | ${data.about}`;
  const description = `${data.summary} ${data.detail}`;
  return {
    title,
    description,
    alternates: { canonical: '/about', types: rssAlternateTypes },
    openGraph: {
      title,
      description,
      siteName: blogName,
      url: '/about',
      locale: blogLocale,
      images: [blogThumbnailURL],
      type: 'profile',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [blogThumbnailURL],
    },
  };
}

const Section = ({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) => (
  <section className={cn('mt-14 print:mt-8', className)}>
    <h2 className='text-[20px] font-bold tracking-[-0.03em] text-foreground'>{title}</h2>
    <div className='mt-4'>{children}</div>
  </section>
);

export default async function AboutPage() {
  const { name, about, location, summary, detail, contact, apps, skills } = DATAS.data;
  const projectList = await getSortedProjectList();
  return (
    <div className={cn(CONTENT_WIDTH_CLASS, 'pb-20 pt-8 sm:pt-12 print:p-12 print:pt-0')}>
      {/* 목록 첫 화면의 머리말과 같은 모양 */}
      <header className='flex items-start justify-between gap-6'>
        <div className='min-w-0'>
          <h1 className='text-[1.9rem] font-bold leading-[1.22] tracking-[-0.04em] text-foreground sm:text-[2.75rem]'>
            {name}
          </h1>
          <p className='mt-3 text-[15px] leading-[1.6] text-muted-foreground sm:text-[16px]'>
            {about} · {location}
          </p>
          {contact.visible ? <ContactLinks /> : null}
        </div>
        <img
          src='/profile.png'
          alt={name}
          width={96}
          height={96}
          className='size-16 shrink-0 rounded-full object-cover dark:ring-1 dark:ring-white/15 sm:size-[96px]'
        />
      </header>

      <div className='mt-10 space-y-4 text-pretty break-keep print:text-[12px]'>
        <p className='text-[18px] font-medium leading-[1.75] tracking-[-0.01em] text-foreground sm:text-[20px]'>
          {summary}
        </p>
        <p className='text-[16px] leading-[1.75] text-muted-foreground'>{detail}</p>
      </div>

      <Section title='만들고 있는 앱'>
        <ul className='grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3'>
          {apps.map((app) => (
            <li key={app.name} className='min-w-0'>
              <a
                href={app.url}
                target='_blank'
                rel='noopener noreferrer'
                className='group flex h-full items-center gap-4 rounded-[22px] bg-tile p-4 outline-none transition-colors hover:bg-foreground/10 focus-visible:ring-2 focus-visible:ring-ring'
              >
                <img
                  src={app.icon}
                  alt=''
                  width={52}
                  height={52}
                  loading='lazy'
                  className='size-[52px] shrink-0 rounded-[14px] bg-background object-cover'
                />
                <span className='min-w-0 flex-1'>
                  <span className='block text-[16px] font-bold tracking-[-0.02em] text-foreground'>{app.name}</span>
                  <span className='mt-0.5 block break-keep text-[14px] leading-[1.5] text-muted-foreground'>
                    {app.tagline}
                  </span>
                </span>
                <ArrowUpRight
                  className='size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground print:hidden'
                  aria-hidden
                />
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section title='다루는 기술'>
        <dl className='divide-y divide-border rounded-[22px] bg-tile px-5 sm:px-6'>
          {skills.map((group) => (
            <div key={group.title} className='grid grid-cols-1 gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6'>
              <dt className='text-[14px] leading-[1.7] text-muted-foreground'>{group.title}</dt>
              <dd className='text-[15px] font-medium leading-[1.7] text-foreground'>{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {projectList.length ? (
        <Section title='프로젝트' className='print-force-new-page scroll-mb-16'>
          <ProjectList list={projectList} />
        </Section>
      ) : null}
    </div>
  );
}
