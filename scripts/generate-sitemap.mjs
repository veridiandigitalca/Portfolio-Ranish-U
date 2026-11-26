import { readFile, writeFile, mkdir } from 'node:fs/promises';
const source = await readFile('src/lib/portfolio-config.ts', 'utf8');
const match = source.match(/canonicalUrl:\s*['"]([^'"]*)['"]/);
const url = match?.[1];
if (!url) { console.log('No canonical URL configured; sitemap intentionally omitted.'); }
else {
 const publicUrl = new URL(url);
 if (publicUrl.protocol !== 'https:') throw new Error('Use an absolute HTTPS canonical URL.');
 const xmlUrl = publicUrl.href.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
 await mkdir('public', { recursive: true });
 await writeFile('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${xmlUrl}</loc></url></urlset>\n`);
 const sitemap = new URL('sitemap.xml', publicUrl.href.endsWith('/') ? publicUrl : publicUrl.href + '/');
 await writeFile('public/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${sitemap.href}\n`);
 console.log('Sitemap created for the configured portfolio URL.');
}
