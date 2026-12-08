import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../data/site';
export const GET: APIRoute = async () => {
  const entries = (await getCollection('news', ({data}) => data.status === 'published')).sort((a,b) => b.data.date.valueOf()-a.data.date.valueOf());
  const esc=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const items=entries.map(entry=>`<item><title>${esc(entry.data.title)}</title><description>${esc(entry.data.description)}</description><link>${site.domain}/news/${entry.id}/</link><guid>${site.domain}/news/${entry.id}/</guid><pubDate>${entry.data.date.toUTCString()}</pubDate></item>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Nexa Linux News</title><link>${site.domain}/news/</link><description>Official news from the Nexa Linux project.</description>${items}</channel></rss>`,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
};
