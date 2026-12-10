import {createFileRoute} from '@tanstack/react-router';
import Moldura, {ChamadaDiagnostico} from '../components/blog/Moldura';
import {CATEGORIAS, dataPorExtenso, listarPosts} from '../lib/blog';

const SITE = 'https://www.inovasensor.com.br';
const titulo = 'Conteúdo para donos de clínica | InovaSensor';
const descricao = 'Artigos práticos para clínicas de odontologia estética e dermatologia: faltas, confirmação de consulta, orçamento parado, recepção e IA na operação.';

export const Route = createFileRoute('/blog/')({
  head: () => {
    const vazio = listarPosts().length === 0;
    return {
      meta: [
        {title: titulo}, {name: 'description', content: descricao},
        // Sem artigo, a página não vai para o Google (página vazia pesa contra o site).
        ...(vazio ? [{name: 'robots', content: 'noindex'}] : []),
        {property: 'og:title', content: titulo}, {property: 'og:description', content: descricao},
        {property: 'og:type', content: 'website'}, {property: 'og:url', content: `${SITE}/blog`},
        {property: 'og:image', content: `${SITE}/clinicas-assets/og-faltas.jpg`},
      ],
      links: [{rel: 'canonical', href: `${SITE}/blog`}, {rel: 'icon', href: '/favicon.ico', sizes: 'any'}],
    };
  },
  component: Blog,
});

function Blog() {
  const posts = listarPosts();
  return <Moldura>
    <div className="blog-lista">
      <header className="blog-lista__cab">
        <p className="cl-kicker">Conteúdo InovaSensor</p>
        <h1>O que custa caro na operação da clínica</h1>
        <p className="cl-lead">Falta sem reposição, orçamento que ninguém retoma, WhatsApp respondido tarde. Um problema por artigo, com a conta e o que fazer.</p>
      </header>
      {posts.length === 0
        ? <p className="blog-vazio">Os primeiros artigos saem nos próximos dias. Enquanto isso, calcule na <a href="/#faltas">calculadora de faltas</a> quanto a cadeira vazia custa para a sua clínica.</p>
        : <div className="blog-cards">
            {posts.map(p => <a key={p.slug} className="blog-card" href={`/blog/${p.slug}`}>
              <span className="blog-card__cat">{CATEGORIAS[p.categoria]}</span>
              <h2>{p.titulo}</h2>
              <p>{p.descricao}</p>
              <span className="blog-card__data">{dataPorExtenso(p.publicado)}</span>
            </a>)}
          </div>}
      <ChamadaDiagnostico pos="blog-lista" />
    </div>
  </Moldura>;
}
