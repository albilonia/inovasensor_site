import {createFileRoute} from '@tanstack/react-router';
import Moldura, {ChamadaDiagnostico} from '../components/blog/Moldura';
import {PERGUNTAS} from '../components/clinicas/secoes/perguntas-dados';

const SITE = 'https://www.inovasensor.com.br';
const titulo = 'Sobre a InovaSensor: IA na operação de clínicas';
const descricao = 'Quem é a InovaSensor, o que faz na operação de clínicas de odontologia estética e dermatologia, como trabalha e quem está à frente.';

// Página de entidade: diz ao Google e às IAs quem é a InovaSensor e separa da InovaSensor antiga
// (sensores, algas, BPO-AI). Só fatos confirmados: sem número de clientes, sem casos, sem endereço de atendimento.
const ESQUEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {'@type': 'AboutPage', '@id': `${SITE}/sobre#pagina`, url: `${SITE}/sobre`, name: titulo, description: descricao,
      inLanguage: 'pt-BR', about: {'@id': `${SITE}/#org`}, isPartOf: {'@id': `${SITE}/#site`}},
    {'@type': 'Organization', '@id': `${SITE}/#org`, name: 'InovaSensor', url: `${SITE}/`,
      logo: `${SITE}/mentoria-assets/brand/logo-inova.webp`, description: PERGUNTAS[0].r,
      disambiguatingDescription: 'Empresa de IA na operação de clínicas. Não fabrica sensores nem equipamentos de medição e não é uma clínica.',
      founder: {'@id': `${SITE}/#gustavo`}, sameAs: ['https://www.instagram.com/inova_sensor/']},
    {'@type': 'Person', '@id': `${SITE}/#gustavo`, name: 'Gustavo Henrique', jobTitle: 'Fundador',
      worksFor: {'@id': `${SITE}/#org`}, knowsAbout: ['Inteligência artificial', 'Operação de clínicas', 'Atendimento por WhatsApp']},
    {'@type': 'BreadcrumbList', itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Início', item: `${SITE}/`},
      {'@type': 'ListItem', position: 2, name: 'Sobre', item: `${SITE}/sobre`}]},
  ],
};

export const Route = createFileRoute('/sobre')({
  head: () => ({
    meta: [
      {title: `${titulo} | InovaSensor`}, {name: 'description', content: descricao},
      {property: 'og:title', content: titulo}, {property: 'og:description', content: descricao},
      {property: 'og:type', content: 'website'}, {property: 'og:locale', content: 'pt_BR'},
      {property: 'og:url', content: `${SITE}/sobre`}, {property: 'og:image', content: `${SITE}/clinicas-assets/og-faltas.jpg`},
    ],
    links: [{rel: 'canonical', href: `${SITE}/sobre`}, {rel: 'icon', href: '/favicon.ico', sizes: 'any'}],
    scripts: [{type: 'application/ld+json', children: JSON.stringify(ESQUEMA)}],
  }),
  component: Sobre,
});

function Sobre() {
  return <Moldura>
    <article className="blog-ler">
      <header className="blog-cab">
        <p className="cl-kicker">Sobre</p>
        <h1>InovaSensor: IA na operação de clínicas</h1>
      </header>
      <div className="blog-resposta">
        <p>A InovaSensor coloca IA na operação de clínicas de odontologia estética e dermatologia: confirmação de consultas, encaixe quando alguém desmarca, retorno de pacientes e retomada de orçamentos no WhatsApp da clínica. A equipe da clínica continua no comando.</p>
      </div>
      <div className="blog-corpo">
        <h2>O que a InovaSensor faz?</h2>
        <p>{PERGUNTAS[0].r}</p>

        <h2>Como é o trabalho?</h2>
        <ol>
          <li><strong>Mapear.</strong> Olhamos como a agenda, o WhatsApp e os orçamentos funcionam hoje e onde a clínica perde consulta e dinheiro.</li>
          <li><strong>Aplicar.</strong> Colocamos a IA nos pontos que mais pesam, seguindo a diretriz da clínica: o que a IA responde e o que passa para a equipe.</li>
          <li><strong>Capacitar.</strong> Treinamos a recepção para usar no dia a dia e acompanhamos os números.</li>
        </ol>
        <p>A entrada é o <a href="/#avaliacao">Diagnóstico de 1 hora</a>, online e gratuito. Não tem teste grátis: se fizer sentido, vem a proposta e depois a implantação.</p>

        <h2>Para quem é?</h2>
        <p>{PERGUNTAS[4].r}</p>

        <h2>Quem está à frente?</h2>
        <p>Gustavo Henrique, fundador da InovaSensor. Ele assina os artigos do <a href="/blog">blog</a>, que tratam de faltas, recepção, WhatsApp e orçamentos de clínicas, sempre com fontes.</p>

        <h2>O que a InovaSensor não é?</h2>
        <p>A InovaSensor não fabrica sensores nem equipamentos de medição e não é uma clínica. Também não pede dados de pacientes para mapear a operação: olhamos o processo, não a ficha de ninguém.</p>

        <h2>Onde fica?</h2>
        <p>No Parque de Inovação Tecnológica de São José dos Campos (SP). O atendimento é online, para clínicas de todo o Brasil.</p>

        <h2>Como falar com a InovaSensor?</h2>
        <p>Pelo <a href="/#avaliacao">formulário do Diagnóstico de 1 hora</a> ou pelo Instagram <a href="https://www.instagram.com/inova_sensor/" target="_blank" rel="noopener">@inova_sensor</a>.</p>
      </div>
      <ChamadaDiagnostico pos="sobre" />
    </article>
  </Moldura>;
}
