import type { APIRoute } from 'astro';
import { getSortedPosts, formatDate } from '../lib/posts';

/** 把 Markdown 儘量還原為可搜尋的純文字。 */
function plainText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s{0,3}>\s?/gm, '')
    .replace(/^\s*[-*+]\s+/gm, ' ')
    .replace(/^\s*\d+\.\s+/gm, ' ')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/[*_~|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const GET: APIRoute = async () => {
  const posts = await getSortedPosts();
  const data = posts.map((post) => ({
    title: post.data.title,
    url: `/posts/${post.id}/`,
    date: formatDate(post.data.date),
    tags: post.data.tags,
    description: post.data.description,
    content: plainText(post.body ?? ''),
  }));

  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
