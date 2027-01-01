import { Metadata } from 'next';

import { redirect } from 'next/navigation';
import { blogName, blogThumbnailURL } from '@/config/const';
import {
  CATEGORIES,
  getCategoryPublicName,
  LEGACY_CATEGORY_IDS,
  resolveCategory,
} from '@/config/taxonomy';

type Props = {
  params: Promise<{ category: string }>;
};

// 허용된 param 외 접근시 404
export const dynamicParams = false;
export const dynamic = 'force-static';

// 예전 카테고리 주소(/category/react 등)도 계속 열리게 한다
export function generateStaticParams() {
  return [...CATEGORIES.map((c) => c.id), ...LEGACY_CATEGORY_IDS].map((category) => ({ category }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const title = `${getCategoryPublicName(category)} | ${blogName}`;

  return {
    title,
    openGraph: {
      title,
      url: `/?category=${resolveCategory(category)}`,
      images: [blogThumbnailURL],
    },
    twitter: {
      title,
      images: [blogThumbnailURL],
    },
  };
}

const CategoryPage = async ({ params }: Props) => {
  const { category } = await params;
  redirect(`/?category=${resolveCategory(category)}`);
};

export default CategoryPage;
