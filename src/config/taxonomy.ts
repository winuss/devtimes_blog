import taxonomy from './taxonomy.json';

/** 글 분류의 단일 출처. 검증·검색 인덱스 스크립트도 같은 taxonomy.json을 읽는다. */
export const CATEGORIES: { id: string; name: string }[] = taxonomy.categories;

const LEGACY_CATEGORIES: Record<string, string> = taxonomy.legacyCategories;

// 예전 태그 중 지금은 카테고리로 찾는 것
const LEGACY_TAG_CATEGORIES: Record<string, string> = {
  ai: 'ai',
  security: 'security',
  'data lake': 'data',
  ...LEGACY_CATEGORIES,
};

export const LEGACY_CATEGORY_IDS = Object.keys(LEGACY_CATEGORIES);

/** 예전 카테고리 주소(react, python 등)를 지금 카테고리로 바꾼다 */
export const resolveCategory = (id: string) => LEGACY_CATEGORIES[id] ?? id;

export const getCategoryPublicName = (id: string) => {
  const current = resolveCategory(id);
  return CATEGORIES.find((c) => c.id === current)?.name ?? id;
};

const findTag = (tag: string) => taxonomy.tags.find((t) => t.toLowerCase() === tag.toLowerCase());

/**
 * 주소의 category, tag를 지금 분류에 맞춘다.
 * 정리하며 없앤 태그는 카테고리로 잇고, 이을 곳이 없으면 본문에서 찾도록 keyword로 넘긴다.
 */
export const resolveFilters = (categoryParam: string, tagParam: string) => {
  const category = resolveCategory(categoryParam);
  if (!tagParam) return { category, tag: '', keyword: '' };
  const tag = findTag(tagParam);
  if (tag) return { category, tag, keyword: '' };
  const fromTag = LEGACY_TAG_CATEGORIES[tagParam.toLowerCase()];
  if (fromTag) return { category: category || fromTag, tag: '', keyword: '' };
  return { category, tag: '', keyword: tagParam };
};
