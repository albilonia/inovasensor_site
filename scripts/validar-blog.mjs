// Valida os artigos passados (caminhos de content/blog/*.md). Sai com erro e lista o motivo se algum não serve.
// Uso: node scripts/validar-blog.mjs content/blog/a.md content/blog/b.md
import {readFileSync} from 'node:fs';
import {lerPost} from '../app/lib/blog-formato.ts';

const caminhos = process.argv.slice(2);
if (!caminhos.length) { console.error('Nenhum artigo para validar.'); process.exit(1); }

let falhas = 0;
for (const c of caminhos) {
  if (!/^content\/blog\/[a-z0-9-]+\.md$/.test(c)) { console.error(`${c}: fora de content/blog/<slug>.md`); falhas++; continue; }
  const r = lerPost(c, readFileSync(c, 'utf8'));
  if (r.ok) console.log(`ok ${r.post.slug}: "${r.post.titulo}" (${r.post.palavras} palavras)`);
  else { console.error(r.erro); falhas++; }
}
process.exit(falhas ? 1 : 0);
