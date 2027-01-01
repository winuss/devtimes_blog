import CopyLinkButton from '@/components/common/CopyLinkButton';
import { Button } from '@/components/ui/button';
import * as D from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { DATAS } from '@/config/types';
import { MailIcon } from 'lucide-react';

/** GitHub, LinkedIn, 이메일 아이콘. resume-data-ko의 contact.visible로 켜고 끈다. */
const ContactLinks = () => {
  const { social, email } = DATAS.data.contact;
  return (
    <div className='mt-5 flex gap-2 print:hidden'>
      {social.map((s) => (
        <Button key={s.name} className='size-10 rounded-full' variant='outline' size='icon' asChild>
          <a href={s.url} target='_blank' rel='noopener noreferrer' aria-label={s.name}>
            <s.icon className='size-[18px]' />
          </a>
        </Button>
      ))}
      <D.Dialog>
        <D.DialogTrigger asChild>
          <Button className='size-10 rounded-full' variant='outline' size='icon' aria-label='이메일 주소 보기'>
            <MailIcon className='size-[18px]' />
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
              <Input id='link' defaultValue={email} readOnly />
            </div>
            <CopyLinkButton variant='default' url={email} className='p-3' />
          </div>
        </D.DialogContent>
      </D.Dialog>
    </div>
  );
};

export default ContactLinks;
