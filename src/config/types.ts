import { RESUME_DATA_KO } from '@/data/resume-data-ko';

/** 카드뉴스 한 장. 본문의 `**강조**`는 포인트 색으로 표시된다. */
export interface PostCardSlide {
  /** cover: 큰 제목의 표지 카드, text(기본): 일반 카드 */
  type?: 'cover' | 'text';
  /** 제목 위의 작은 라벨 */
  label?: string;
  title?: string;
  /** 크게 보여줄 숫자나 한 단어 (예: 90%) */
  stat?: string;
  body?: string;
  /** 짧은 목록 */
  items?: string[];
  /** 표지 하단의 키워드 칩 */
  chips?: string[];
}

export interface PostMatter {
  title: string;
  date: Date;
  dateString: string;
  thumbnail?: string;
  desc: string;
  /** taxonomy.json에 있는 카테고리 id */
  category: string;
  tags?: string[];
  series?: string;
  seriesOrder?: number;
  updated?: Date;
  featured?: boolean;
  pinned?: boolean;
  draft?: boolean;
  /** 카드뉴스. 있으면 목록 피드와 상세 페이지 상단에 캐러셀로 보인다. */
  cards?: PostCardSlide[];
  /** 표지 카드 하단에 표시할 출처 */
  cardSource?: string;
}

export interface Post extends PostMatter {
  url: string;
  slug: string;
  categoryPath: string;
  content: string;
  readingMinutes: number;
  categoryPublicName: string;
  excerpt?: string;
}

export interface CategoryDetail {
  dirName: string;
  publicName: string;
  count: number;
}

export interface HeadingItem {
  text: string;
  link: string;
  indent: number;
}

export interface ProjectMatter {
  title: string;
  desc: string;
  startMonth: string;
  endMonth: string;
  tags: string;
  gitRepoUrl?: string;
  link?: string;
}

export interface Project extends ProjectMatter {
  slug: string;
  startMonthString: string;
  endMonthString?: string;
  content: string;
}

export const DATAS = {
  data: RESUME_DATA_KO,
  aboutClassName: 'sm:whitespace-pre-wrap whitespace-normal',
};

export type Locale = keyof typeof DATAS;
