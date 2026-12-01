// 회사 블로그(blog.cheongdam.group) RSS를 읽어 data/blog.json 으로 저장합니다.
// GitHub Actions가 3시간마다 자동으로 실행합니다. (.github/workflows/blog-sync.yml)
import { writeFile, readFile, mkdir } from 'node:fs/promises';

const RSS = process.env.BLOG_RSS || 'https://blog.cheongdam.group/rss';
const res = await fetch(RSS, { headers: { 'user-agent': 'cheongdamtax-homepage-sync' } });
if (!res.ok) throw new Error('RSS 응답 오류: ' + res.status);
const xml = await res.text();

const dec = (s) => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')
  .trim();
const pick = (s, tag) => { const m = s.match(new RegExp('<' + tag + '[^>]*>([\\s\\S]*?)</' + tag + '>')); return m ? dec(m[1]) : ''; };

const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]).map((s) => ({
  title: pick(s, 'title'),
  link: pick(s, 'link'),
  desc: pick(s, 'description'),
  date: new Date(pick(s, 'pubDate')).toISOString(),
  image: dec((s.match(/<enclosure url="([^"]+)"/) || [])[1] || ''),
})).filter((x) => x.title && x.link).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 12);

if (items.length === 0) throw new Error('블로그 글을 찾지 못했습니다');

await mkdir('data', { recursive: true });
const body = { source: RSS, items };
let prev = null;
try { prev = JSON.parse(await readFile('data/blog.json', 'utf8')); } catch {}
if (prev && JSON.stringify({ source: prev.source, items: prev.items }) === JSON.stringify(body)) {
  console.log('변경 없음');
} else {
  await writeFile('data/blog.json', JSON.stringify({ updated: new Date().toISOString(), ...body }, null, 1));
  console.log('갱신: ' + items.length + '건');
}
