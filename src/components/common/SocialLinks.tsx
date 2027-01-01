import { Instagram } from 'lucide-react';

import ThreadsIcon from '@/components/icon/ThreadsIcon';
import { cn } from '@/lib/utils';

const links = [
  { name: '스레드', icon: ThreadsIcon, href: 'https://www.threads.com/@devtimes_com' },
  { name: '인스타그램', icon: Instagram, href: 'https://www.instagram.com/devtimes_com' },
];

/** 스레드·인스타그램 아이콘. 첫 화면 소개와 푸터에서 함께 쓴다. */
const SocialLinks = ({ className }: { className?: string }) => (
  <ul className={cn('flex gap-2', className)}>
    {links.map((l) => (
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
);

export default SocialLinks;
