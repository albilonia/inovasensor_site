import { createFileRoute } from '@tanstack/react-router';
import { listarPosts } from '../lib/blog';

// Páginas que devem aparecer no Google e nas IAs. A /diagnostico é página de anúncio (noindex)
// e as políticas de privacidade não entram. Ao criar página nova indexável, acrescente aqui.
const SITE = 'https://www.inovasensor.com.br';
const PAGINAS: {caminho: string; atualizado: string}[] = [
  {caminho: '/', atualizado: '2026-12-09'},
  {caminho: '/sobre', atualizado: '2026-12-10'},
];

function sitemap() {
  const posts = listarPosts();
  // O blog só entra no sitemap quando tem artigo publicado.
  const blog = posts.length ? [{caminho: '/blog', atualizado: posts[0].publicado},
    ...posts.map(p => ({caminho: `/blog/${p.slug}`, atualizado: p.atualizado}))] : [];
  const urls = [...PAGINAS, ...blog].map(p => `  <url><loc>${SITE}${p.caminho}</loc><lastmod>${p.atualizado}</lastmod></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, {headers: {
    'Content-Type': 'application/xml; charset=utf-8',
    'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
  }});
}

export const Route = createFileRoute('/sitemap.xml')({
  server: {handlers: {GET: () => sitemap()}},
});
