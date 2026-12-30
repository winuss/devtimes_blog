import IconGithub from '@/components/icon/Github';
import IconLinkedin from '@/components/icon/LinkedIn';

export const RESUME_DATA_KO = {
  name: 'Yoo Seongsu',
  initials: '',
  location: '대한민국 서울특별시 (한국 표준시)',
  locationLink: 'https://www.google.com/maps/place/seoul',
  about: '웹 개발자',
  headline: '폭넓은 스택 경험과 AI 활용으로 문제 전체를 해결하는 개발자',
  summary:
    '게임 플랫폼 및 매칭 시스템 개발 경험을 보유하고 있으며, 웹을 중심으로 서버, 데이터, 인프라까지 폭넓게 다룹니다. 데이터 기반 의사결정과 AI를 활용한 개발을 선호합니다. 현재 데브타임즈 웹사이트와 블로그를 운영하고 있습니다.',
  avatarUrl: '/profile.jpg',
  contact: {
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
    { title: '인프라·도구', items: ['AWS', 'Docker', 'GitHub Actions', 'Vercel'] },
  ],
} as const;
