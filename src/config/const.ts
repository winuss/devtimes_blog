export const baseDomain = 'https://blog.devtimes.com';

export const blogName = 'DevTimes 개발 블로그';
export const blogDesc =
  '개발 지식과 경험, 그리고 개발자가 알아야 할 소식을 원문까지 확인해 풀어드립니다.';

// 본 사이트. 헤더와 푸터 메뉴를 함께 쓴다
export const mainSite = 'https://devtimes.com/ko';
export const mainSiteNav = [
  { name: '앱', href: `${mainSite}/apps` },
  { name: '도구', href: `${mainSite}/tools` },
  { name: '뉴스', href: `${mainSite}/news` },
];

export const blogThumbnailURL = `${baseDomain}/blog_thumbnail.png`;

// SEO 공통 값
export const blogAuthor = 'Yoo Seongsu';
export const blogAuthorURL = 'https://github.com/winuss';
export const blogLocale = 'ko_KR';
// 페이지에서 alternates를 지정하면 상위 값이 통째로 대체되므로 RSS 링크를 함께 넘긴다
export const rssAlternateTypes = {
  'application/rss+xml': [{ url: '/rss.xml', title: blogName }],
};

// AdSense 설정
export const ADSENSE_CLIENT = 'ca-pub-1154659137489563';
export const ADSENSE_LIST_SLOT = '5130375812';

// 태그 필터 표시 기본 개수 (나머지는 접기)
export const TAGS_INITIAL_VISIBLE_COUNT = 12;

// 기본 규칙(dir_name -> Dir Name)으로 표기가 어색한 카테고리 이름
export const CATEGORY_DISPLAY_NAMES: Record<string, string> = {
  ai: 'AI',
  javascript: 'JavaScript',
};

// 목록과 상세 페이지가 같은 본문 너비를 쓰도록 한 곳에서 관리한다.
// lg 너비를 더 키우면 1280px 화면에서 상세 페이지 오른쪽 목차가 잘린다.
export const CONTENT_WIDTH_CLASS = 'mx-auto w-full max-w-[42rem] px-4 sm:max-w-[46rem] sm:px-6 lg:max-w-[50rem]';
