import {createFileRoute} from '@tanstack/react-router';
import {PERGUNTAS} from '../components/clinicas/secoes/perguntas-dados';
import {listarPosts} from '../lib/blog';

// Resumo do site para assistentes de IA (padrão llms.txt): quem é a InovaSensor, o que faz
// e a lista dos artigos publicados, gerada a cada pedido a partir de content/blog/.
const SITE = 'https://www.inovasensor.com.br';

function llms() {
  const posts = listarPosts();
  const linhas = [
    '# InovaSensor',
    '',
    '> IA na operação de clínicas de odontologia estética e dermatologia no Brasil: confirmação de consultas, encaixe quando alguém desmarca, retorno de pacientes e retomada de orçamentos no WhatsApp da clínica. A equipe da clínica continua no comando.',
    '',
    'A InovaSensor não fabrica sensores nem equipamentos de medição e não é uma clínica. Fundador: Gustavo Henrique. Atendimento online, para todo o Brasil. A entrada é o Diagnóstico de 1 hora, gratuito; não há teste grátis.',
    '',
    '## Páginas principais',
    `- [Início](${SITE}/): o que a InovaSensor faz, calculadora de faltas e Diagnóstico de 1 hora`,
    `- [Sobre](${SITE}/sobre): quem é a InovaSensor, como trabalha e quem está à frente`,
    `- [Conteúdo](${SITE}/blog): artigos para donos de clínica`,
    '',
    '## Perguntas frequentes',
    ...PERGUNTAS.map(q => `- ${q.p} ${q.r}`),
    '',
    '## Artigos',
    ...(posts.length ? posts.map(p => `- [${p.titulo}](${SITE}/blog/${p.slug}): ${p.resposta}`) : ['- Nenhum artigo publicado ainda.']),
    '',
  ];
  return new Response(linhas.join('\n'), {headers: {
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
  }});
}

export const Route = createFileRoute('/llms.txt')({
  server: {handlers: {GET: () => llms()}},
});
