import Logo from '@/components/common/Logo';
import SocialLinks from '@/components/common/SocialLinks';

import { blogDesc, mainSite } from '@/config/const';

export const Footer = () => {
  return (
    <footer className='mt-auto border-t border-border print:hidden'>
      <div className='mx-auto max-w-[1200px] px-5 py-12 lg:px-8'>
        <div className='flex flex-col gap-6 md:flex-row md:items-start md:justify-between'>
          <div>
            <a href={mainSite} className='inline-flex items-center gap-2.5'>
              <Logo className='size-5' />
              <span className='text-[16px] font-bold tracking-[-0.03em]'>DevTimes</span>
            </a>
            <p className='mt-3 max-w-[22rem] text-pretty break-keep text-[14px] leading-[1.6] text-muted-foreground'>{blogDesc}</p>
          </div>
          <SocialLinks />
        </div>
        <p className='mt-12 border-t border-border pt-6 text-[13px] text-muted-foreground'>
          © {new Date().getFullYear()} DevTimes | 데브타임즈
        </p>
      </div>
    </footer>
  );
};
