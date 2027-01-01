// scripts/generate-search-index.js
const fs = require('fs-extra');
const path = require('path');
const matter = require('gray-matter');
const { getPostMdxPaths, parsePostLocation } = require('./lib/post-paths');

function cleanMarkdown(raw) {
  if (!raw) return '';
  return (
    raw
      .replace(/```[\s\S]*?```/g, '')
      .replace(/~~~[\s\S]*?~~~/g, '')
      .replace(/`[^`]*`/g, '')
      .replace(/!\[([^\]]*)\]\([^\)]+\)/g, '$1')
      .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1')
      .replace(/<[^>]*>/g, '')
      .replace(/^>\s?/gm, '')
      .replace(/^[\s-]*[-+*]\s+/gm, '')
      .replace(/^#{1,6}\s*/gm, '')
      .replace(/(\*\*|__)(.*?)\1/g, '$2')
      .replace(/(\*|_)(.*?)\1/g, '$2')
      .replace(/\r?\n+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

// 카드 글자도 검색되게 한다
function cardsToText(cards) {
  if (!Array.isArray(cards)) return '';
  return cards
    .flatMap((c) => [c.label, c.title, c.stat, c.body, ...(c.items || []), ...(c.chips || [])])
    .filter((v) => typeof v === 'string')
    .join('\n');
}

async function generate() {
  const publicDir = path.join(process.cwd(), 'public');
  const outPath = path.join(publicDir, 'search-index.json');

  const mdxFiles = getPostMdxPaths();

  const posts = [];
  for (const mdxPath of mdxFiles) {
    const { slug } = parsePostLocation(mdxPath);
    const url = `/${slug}`;

    const file = await fs.readFile(mdxPath, 'utf8');
    const { data, content } = matter(file);

    posts.push({
      url,
      slug,
      categoryPath: data.category || '',
      title: data.title || '',
      desc: data.desc || data.description || '',
      tags: Array.isArray(data.tags) ? data.tags : [],
      date: data.date || '',
      thumbnail: data.thumbnail || '',
      ...(Array.isArray(data.cards) && data.cards.length
        ? { cards: data.cards, cardSource: data.cardSource || '' }
        : {}),
      // 검색 정확도를 위해 원문을 포함하되, 클라이언트에서 필요시 축약 사용
      content,
      // 가벼운 검색 텍스트도 제공
      searchText: cleanMarkdown(
        `${data.title || ''}\n${data.desc || ''}\n${cardsToText(data.cards)}\n${content || ''}`,
      ),
    });
  }

  // 파일 버전 해시 생성 (포스트 내용 기반)
  const crypto = require('crypto');
  const contentHash = crypto
    .createHash('md5')
    .update(JSON.stringify(posts.map((p) => ({ title: p.title, date: p.date, category: p.categoryPath, tags: p.tags, content: p.content, cards: p.cards }))))
    .digest('hex')
    .substring(0, 8);

  const indexData = { 
    generatedAt: new Date().toISOString(), 
    version: contentHash,
    count: posts.length, 
    posts 
  };

  await fs.ensureDir(publicDir);
  await fs.writeJson(outPath, indexData, { spaces: 2 });
  console.log(`✓ search-index.json generated: ${posts.length} posts (v${contentHash})`);
}

generate().catch((err) => {
  console.error(err);
  process.exit(1);
});


