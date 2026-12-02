import { AnchorHTMLAttributes } from 'react';
import Link from 'next/link';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  /** 페이지가 아닌 주소(RSS 같은 파일, 외부 사이트)면 true: Next의 미리 받기 없이 일반 링크로 건다 */
  plain?: boolean;
};

const LinkOrAnchor = ({ href, plain, ...props }: Props) =>
  plain ? <a href={href} {...props} /> : <Link href={href} {...props} />;

export default LinkOrAnchor;
