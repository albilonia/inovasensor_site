import {lerPost, type Post} from './blog-formato';

export {CATEGORIAS, type Categoria, type Post} from './blog-formato';

// Artigos do blog: um arquivo Markdown por artigo em content/blog/<slug>.md.
// O Redator (360-agents) abre um PR por artigo; quando o Revisor comenta "Pronto para publicar",
// o workflow publicar-blog.yml faz o merge e publica.
const arquivos = import.meta.glob('../../content/blog/*.md', {query: '?raw', import: 'default', eager: true}) as Record<string, string>;

const POSTS: Post[] = Object.entries(arquivos)
  .map(([caminho, texto]) => {
    const r = lerPost(caminho, texto);
    // Um artigo com cabeçalho errado sai do ar sozinho, sem derrubar o site.
    if (!r.ok) console.error(`[blog] ${r.erro}`);
    return r.ok ? r.post : null;
  })
  .filter((p): p is Post => p !== null)
  .sort((a, b) => b.publicado.localeCompare(a.publicado) || a.titulo.localeCompare(b.titulo));

export const listarPosts = () => POSTS;
export const buscarPost = (slug: string) => POSTS.find(p => p.slug === slug);
export const relacionados = (p: Post, n = 2) =>
  [...POSTS.filter(o => o.slug !== p.slug && o.categoria === p.categoria), ...POSTS.filter(o => o.slug !== p.slug && o.categoria !== p.categoria)].slice(0, n);

// "2026-12-10" → "10 de dezembro de 2026", sem passar por fuso horário.
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
export const dataPorExtenso = (d: string) => { const [a, m, dia] = d.split('-').map(Number); return `${dia} de ${MESES[m - 1]} de ${a}`; };
export const minutosDeLeitura = (p: Post) => Math.max(1, Math.round(p.palavras / 200));
