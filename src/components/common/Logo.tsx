/**
 * DevTimes 로고: 둥근 타일 위의 글라이더(라이프 게임).
 * src/app의 icon.svg, favicon.ico, apple-icon.png와 devtimes.com의 DTLLogo가 같은 그림이다. 바꿀 때 함께 바꾼다.
 */
const Logo = ({ className = 'size-6' }: { className?: string }) => (
  <svg viewBox='0 0 32 32' className={`${className} shrink-0`} aria-hidden>
    <rect width='32' height='32' rx='8.5' className='fill-foreground' />
    <g className='fill-background'>
      <rect x='13' y='5' width='6' height='6' rx='1.5' />
      <rect x='21' y='13' width='6' height='6' rx='1.5' />
      <rect x='5' y='21' width='6' height='6' rx='1.5' />
      <rect x='13' y='21' width='6' height='6' rx='1.5' />
      <rect x='21' y='21' width='6' height='6' rx='1.5' />
    </g>
  </svg>
);

export default Logo;
