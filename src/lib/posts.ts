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

/** 输出 YYYY-MM-DD。front matter 里的日期按 UTC 解析，这里直接用 UTC 取值。 */
export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function formatMonthDay(date: Date): string {
  return date.toISOString().slice(5, 10);
}

/** 粗略估算阅读时间：中文 350 字/分钟，英文 200 词/分钟。 */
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

/** 统计标签，按文章数倒序、名称升序排列。 */
export function getAllTags(posts: BlogPost[]): TagCount[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags ?? []) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
}

export function tagPath(tag: string): string {
  return `/tags/${encodeURIComponent(tag)}/`;
}
