import { getCollection } from 'astro:content';
import { getPostSlug } from '../../utils/posts';
import type { OwnerArchiveEntry } from '../../../worker/ownerIndexPage';

// Build-only export from canonical localized article records. astro:build:done
// removes this payload from Static Assets and moves it into the private Worker bundle.
export async function GET() {
  const posts = await getCollection('posts');
  const entries: OwnerArchiveEntry[] = posts.flatMap(post => {
    const p = post.data;
    if (p.status !== 'published' || !p.publishedAt) return [];
    return [{slug:getPostSlug(post.id),publishedAt:p.publishedAt,fi:p.fi,en:p.en,sources:p.sources,
      graphic:p.graphic,interactiveGraphic:p.interactiveGraphic}];
  }).sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt));
  return new Response(JSON.stringify(entries),{headers:{'Content-Type':'application/json','Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow, noarchive'}});
}
