import {marked} from 'marked';
import {parse as lerYaml} from 'yaml';
import {z} from 'zod';

// Formato de um artigo do blog: content/blog/<slug>.md com cabeçalho YAML.
// Sem nada do Vite aqui: o site usa (lib/blog.ts) e a publicação automática também (scripts/validar-blog.mjs).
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

export type Leitura = {ok: true; post: Post} | {ok: false; erro: string};

/** Lê um artigo. Nunca lança: devolve o erro em texto para o site registrar ou a publicação recusar. */
export function lerPost(caminho: string, texto: string): Leitura {
  const slug = caminho.split('/').pop()!.replace(/\.md$/, '');
  if (!/^[a-z0-9-]+$/.test(slug)) return {ok: false, erro: `${slug}: nome do arquivo só pode ter letras minúsculas, números e hífen`};
  const m = texto.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return {ok: false, erro: `${slug}: falta o cabeçalho entre linhas ---`};
  let bruto: unknown;
  try { bruto = lerYaml(m[1]); } catch (e) { return {ok: false, erro: `${slug}: cabeçalho YAML inválido (${(e as Error).message})`}; }
  const ok = cabecalho.safeParse(bruto);
  if (!ok.success) return {ok: false, erro: `${slug}: ${ok.error.issues.map(i => `${i.path.join('.') || 'cabeçalho'}: ${i.message}`).join('; ')}`};
  const corpo = m[2].trim();
  if (!corpo) return {ok: false, erro: `${slug}: o corpo do artigo está vazio`};
  return {ok: true, post: {...ok.data, slug, atualizado: ok.data.atualizado ?? ok.data.publicado,
    html: marked.parse(corpo, {async: false}) as string, palavras: corpo.split(/\s+/).length}};
}
