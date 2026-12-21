import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

/** 按日期倒序返回全部非草稿文章。 */
export async function getSortedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function postPath(post: BlogPost): string {
  return `/posts/${post.id}/`;
}

const shanghaiFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
});

interface DateParts {
  year: string;
  month: string;
  day: string;
  hour: string;
  minute: string;
  second: string;
}

function getParts(date: Date): DateParts {
  const result: Record<string, string> = {};
  for (const part of shanghaiFormatter.formatToParts(date)) {
    if (part.type !== 'literal') result[part.type] = part.value;
  }
  return result as unknown as DateParts;
}

/** 按 Asia/Shanghai 時區輸出 YYYY-MM-DD。 */
export function formatDate(date: Date): string {
  const p = getParts(date);
  return `${p.year}-${p.month}-${p.day}`;
}

export function formatMonthDay(date: Date): string {
  return formatDate(date).slice(5, 10);
}

/** 按 Asia/Shanghai 時區輸出 YYYY-MM-DD HH:mm。 */
export function formatDateTime(date: Date): string {
  const p = getParts(date);
  return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}`;
}

/** 純日期（YYYY-MM-DD）會被解析為 UTC 零點；帶時區的時間戳則不是。 */
export function hasExplicitTime(date: Date): boolean {
  return (
    date.getUTCHours() !== 0 ||
    date.getUTCMinutes() !== 0 ||
    date.getUTCSeconds() !== 0 ||
    date.getUTCMilliseconds() !== 0
  );
}

/** 列表與文章頭使用：只有日期時顯示 YYYY-MM-DD，帶時間時顯示到分鐘。 */
export function formatPostDate(date: Date): string {
  return hasExplicitTime(date) ? formatDateTime(date) : formatDate(date);
}

/** 年份按 Asia/Shanghai 時區計算，避免跨年時間戳被分到錯誤年份。 */
export function getPostYear(date: Date): number {
  return Number(getParts(date).year);
}

/** 粗略估算閱讀時間：中文 350 字/分鐘，英文 200 詞/分鐘。 */
export function readingMinutes(body = ''): number {
  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1');
  const cjk = (text.match(/[\u3400-\u9fff]/g) ?? []).length;
  const words = (text.replace(/[\u3400-\u9fff]/g, ' ').match(/[A-Za-z0-9]+/g) ?? []).length;
  return Math.max(1, Math.ceil(cjk / 350 + words / 200));
}

export interface TagCount {
  name: string;
  count: number;
}

/** 統計標籤，按文章數倒序、名稱升序排列。 */
export function getAllTags(posts: BlogPost[]): TagCount[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags ?? []) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-TW'));
}

export function tagPath(tag: string): string {
  return `/tags/${encodeURIComponent(tag)}/`;
}
