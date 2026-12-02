import { PropsWithChildren } from 'react';

import { LinkProps } from 'next/link';

export const ExternalLink = ({ children, href, ...props }: PropsWithChildren<LinkProps>) => {
  return (
    <a
      {...props}
      target='_blank'
      href={href.toString() || ''}
      rel='noopener noreferrer'
      className='break-words'
    >
      {children}
    </a>
  );
};
