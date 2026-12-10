import {createFileRoute, notFound} from '@tanstack/react-router';
import Moldura, {ChamadaDiagnostico} from '../components/blog/Moldura';
import {buscarPost, CATEGORIAS, dataPorExtenso, minutosDeLeitura, relacionados, type Post} from '../lib/blog';

const SITE = 'https://www.inovasensor.com.br';

function esquema(p: Post) {
  const url = `${SITE}/blog/${p.slug}`;
  const graph: object[] = [
    {'@type': 'BlogPosting', '@id': `${url}#artigo`, headline: p.titulo, description: p.descricao, url,
      mainEntityOfPage: url, inLanguage: 'pt-BR', datePublished: p.publicado, dateModified: p.atualizado,
      keywords: p.palavraChave, articleSection: CATEGORIAS[p.categoria], wordCount: p.palavras,
      image: `${SITE}/clinicas-assets/og-faltas.jpg`,
      author: {'@type': 'Person', '@id': `${SITE}/#gustavo`, name: 'Gustavo Henrique'},
      publisher: {'@type': 'Organization', '@id': `${SITE}/#org`, name: 'InovaSensor', logo: `${SITE}/mentoria-assets/brand/logo-inova.webp`},
      citation: p.fontes.map(f => f.url)},
    {'@type': 'BreadcrumbList', itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Início', item: `${SITE}/`},
      {'@type': 'ListItem', position: 2, name: 'Conteúdo', item: `${SITE}/blog`},
      {'@type': 'ListItem', position: 3, name: p.titulo, item: url}]},
  ];
  if (p.faq.length) graph.push({'@type': 'FAQPage', mainEntity: p.faq.map(q => ({'@type': 'Question', name: q.p, acceptedAnswer: {'@type': 'Answer', text: q.r}}))});
  return {'@context': 'https://schema.org', '@graph': graph};
}

export const Route = createFileRoute('/blog/$slug')({
  loader: ({params}) => { const p = buscarPost(params.slug); if (!p) throw notFound(); return p; },
  head: ({loaderData: p}) => p ? {
    meta: [
      {title: `${p.titulo} | InovaSensor`}, {name: 'description', content: p.descricao},
      {property: 'og:title', content: p.titulo}, {property: 'og:description', content: p.descricao},
      {property: 'og:type', content: 'article'}, {property: 'og:locale', content: 'pt_BR'},
      {property: 'og:url', content: `${SITE}/blog/${p.slug}`}, {property: 'og:image', content: `${SITE}/clinicas-assets/og-faltas.jpg`},
      {property: 'article:published_time', content: p.publicado}, {property: 'article:modified_time', content: p.atualizado},
      {name: 'twitter:card', content: 'summary_large_image'},
    ],
    links: [{rel: 'canonical', href: `${SITE}/blog/${p.slug}`}, {rel: 'icon', href: '/favicon.ico', sizes: 'any'}],
    scripts: [{type: 'application/ld+json', children: JSON.stringify(esquema(p))}],
  } : {meta: [{title: 'Artigo não encontrado | InovaSensor'}, {name: 'robots', content: 'noindex'}]},
  component: Artigo,
  notFoundComponent: NaoAchou,
});

function NaoAchou() {
  return <Moldura><div className="blog-ler">
    <h1 style={{fontSize: 40}}>Artigo não encontrado</h1>
    <p style={{marginTop: 16}}>Veja os <a href="/blog">artigos publicados</a>.</p>
  </div></Moldura>;
}

// Tabelas do Markdown ganham uma moldura com rolagem lateral no celular.
const comTabelas = (html: string) => html.replace(/<table>/g, '<div class="blog-tabela"><table>').replace(/<\/table>/g, '</table></div>');

function Artigo() {
  const p = Route.useLoaderData();
  const outros = relacionados(p);
  return <Moldura>
    <article className="blog-ler">
      <nav className="blog-trilha" aria-label="Você está em"><a href="/">Início</a>/<a href="/blog">Conteúdo</a>/<span>{CATEGORIAS[p.categoria]}</span></nav>
      <header className="blog-cab">
        <p className="cl-kicker">{CATEGORIAS[p.categoria]}</p>
        <h1>{p.titulo}</h1>
        <p className="blog-meta">Por Gustavo · {dataPorExtenso(p.publicado)}{p.atualizado !== p.publicado ? ` · atualizado em ${dataPorExtenso(p.atualizado)}` : ''} · {minutosDeLeitura(p)} min de leitura</p>
      </header>
      <p className="blog-resposta"><b>Resposta direta</b>{p.resposta}</p>
      <div className="blog-corpo" dangerouslySetInnerHTML={{__html: comTabelas(p.html)}} />
      {p.faq.length > 0 && <section className="blog-secao" aria-labelledby="faq-titulo">
        <h2 id="faq-titulo">Perguntas frequentes</h2>
        <div className="blog-faq">{p.faq.map(q => <details key={q.p}><summary>{q.p}</summary><p>{q.r}</p></details>)}</div>
      </section>}
      <ChamadaDiagnostico pos="blog-artigo" />
      {p.fontes.length > 0 && <section className="blog-secao" aria-labelledby="fontes-titulo">
        <h2 id="fontes-titulo">Fontes</h2>
        <ol className="blog-fontes">{p.fontes.map(f => <li key={f.url}><a href={f.url} target="_blank" rel="noopener">{f.titulo}</a></li>)}</ol>
      </section>}
      {outros.length > 0 && <section className="blog-secao" aria-labelledby="mais-titulo">
        <h2 id="mais-titulo">Leia também</h2>
        <div className="blog-cards">{outros.map(o => <a key={o.slug} className="blog-card" href={`/blog/${o.slug}`}>
          <span className="blog-card__cat">{CATEGORIAS[o.categoria]}</span><h3>{o.titulo}</h3><p>{o.descricao}</p></a>)}</div>
      </section>}
    </article>
  </Moldura>;
}
