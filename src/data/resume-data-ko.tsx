import IconGithub from '@/components/icon/Github';
import IconLinkedin from '@/components/icon/LinkedIn';

export const RESUME_DATA_KO = {
  name: 'Yoo Seongsu',
  location: '대한민국 서울',
  about: '프로덕트 엔지니어',
  // 소개글 두 문단. 검색 결과에 나오는 설명으로도 쓴다
  summary:
    '필요한 게 있으면 직접 만들어 봅니다. 화면부터 서버, 데이터, 배포까지 혼자 끝까지 만드는 걸 좋아합니다.',
  detail:
    '게임 플랫폼과 매칭 시스템을 개발했고, 지금은 AI와 함께 작은 앱들을 만들며 데브타임즈를 운영합니다. 만들면서 배운 것과 원문까지 읽은 개발 소식을 이 블로그에 적습니다.',
  contact: {
    // 아이콘 링크를 임시로 숨겼다. true로 바꾸면 소개 페이지에 다시 나온다
    visible: false as boolean,
    email: 'niceyss@naver.com',
    social: [
      {
        name: 'GitHub',
        url: 'https://github.com/',
        icon: IconGithub,
      },
      {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/',
        icon: IconLinkedin,
      },
    ],
  },
  skills: [
    {
      title: '웹',
      items: [
        'TypeScript',
        'JavaScript',
        'Angular',
        'React',
        'Next.js',
        'Redux',
        'TanStack Query',
        'Tailwind CSS',
        'shadcn/ui',
      ],
    },
    { title: '서버', items: ['C# TCP', 'Node.js', 'Express', 'NestJS'] },
    { title: '데스크톱·모바일', items: ['WPF', 'WinForms', 'Flutter'] },
    { title: '데이터', items: ['Elastic Stack', 'Python'] },
    { title: '인프라·도구', items: ['AWS', 'Cloudflare', 'Vercel', 'Docker', 'GitHub Actions'] },
    { title: '관심 분야', items: ['AI 에이전트', 'AI 코딩', 'LLM 활용', '웹 보안', '1인 제품 개발'] },
  ],
  // 이름과 설명은 devtimes.com 앱 목록과 같게 둔다
  apps: [
    {
      name: 'Snippi',
      tagline: '몇 초씩 모아 하루 한 편',
      url: 'https://harulog.devtimes.com/',
      icon: 'https://harulog.devtimes.com/apple-icon.png',
    },
    {
      name: '음식네컷',
      tagline: '하루를 음식 네 컷으로',
      url: 'https://mealday.devtimes.com/',
      icon: 'https://mealday.devtimes.com/apple-icon.png',
    },
    {
      name: 'Filldo',
      tagline: '오늘 할 일을 채우고, 습관을 이어가세요',
      url: 'https://filldo.devtimes.com/',
      icon: 'https://filldo.devtimes.com/app-icon.png',
    },
    {
      name: '슬기로운 점심 생활',
      tagline: '점심 사다리, 이제 진짜 식당으로',
      url: 'https://lunch.devtimes.com/',
      icon: 'https://devtimes.com/lunch/icon.svg',
    },
    {
      name: 'Playbit',
      tagline: '가입 없이, 바로 한 판',
      url: 'https://playbit.run/',
      icon: 'https://playbit.run/apple-touch-icon.png',
    },
    {
      name: '페이퍼플라이',
      tagline: '종이비행기로 날리는 편지',
      url: 'https://paperfly.devtimes.com/',
      icon: 'https://paperfly.devtimes.com/icon.svg',
    },
  ],
} as const;
