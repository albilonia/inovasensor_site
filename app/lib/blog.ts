import {marked} from 'marked';
import {parse as lerYaml} from 'yaml';
import {z} from 'zod';

// Artigos do blog: um arquivo Markdown por artigo em content/blog/<slug>.md, com cabeçalho YAML.
// O Redator (360-agents) abre um PR por artigo; o merge na main publica.
export const CATEGORIAS = {
  'agenda-e-faltas': 'Agenda e faltas',
  'recepcao-e-whatsapp': 'Recepção e WhatsApp',
  'orcamentos-e-retorno': 'Orçamentos e retorno',
  'ia-na-clinica': 'IA na clínica',
  'noticias': 'Notícias do setor',
} as const;
export type Categoria = keyof typeof CATEGORIAS;

const data = z.union([z.string(), z.date()]).transform(v => (typeof v === 'string' ? v : v.toISOString()).slice(0, 10))
  .pipe(z.string().regex(/^\d{4}-\d{2}-\d{2}$/));

const cabecalho = z.object({
  titulo: z.string().min(10).max(90),
  descricao: z.string().min(50).max(180),
  categoria: z.enum(Object.keys(CATEGORIAS) as [Categoria, ...Categoria[]]),
  publicado: data,
  atualizado: data.optional(),
  palavraChave: z.string().min(3),
  resposta: z.string().min(80),
  faq: z.array(z.object({p: z.string().min(5), r: z.string().min(5)})).default([]),
  fontes: z.array(z.object({titulo: z.string().min(3), url: z.string().url()})).default([]),
});

export type Post = z.infer<typeof cabecalho> & {slug: string; atualizado: string; html: string; palavras: number};

const arquivos = import.meta.glob('../../content/blog/*.md', {query: '?raw', import: 'default', eager: true}) as Record<string, string>;

function lerPost(caminho: string, texto: string): Post | null {
  const slug = caminho.split('/').pop()!.replace(/\.md$/, '');
  const m = texto.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m || !/^[a-z0-9-]+$/.test(slug)) { console.error(`[blog] ${slug}: sem cabeçalho ou nome inválido`); return null; }
  const ok = cabecalho.safeParse(lerYaml(m[1]));
  // Um artigo com cabeçalho errado sai do ar sozinho, sem derrubar o site.
  if (!ok.success) { console.error(`[blog] ${slug}: cabeçalho inválido`, ok.error.issues); return null; }
  const corpo = m[2].trim();
  return {...ok.data, slug, atualizado: ok.data.atualizado ?? ok.data.publicado,
    html: marked.parse(corpo, {async: false}) as string, palavras: corpo.split(/\s+/).length};
}

const POSTS: Post[] = Object.entries(arquivos)
  .map(([c, t]) => lerPost(c, t))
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
