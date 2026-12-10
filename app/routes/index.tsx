import { createFileRoute } from '@tanstack/react-router';
import Landing from '../components/clinicas/Landing';
import {PERGUNTAS} from '../components/clinicas/secoes/perguntas-dados';

const SITE = 'https://www.inovasensor.com.br';
const titulo = 'IA na operação de clínicas: menos faltas | InovaSensor';
const descricao = 'Cada falta é uma cadeira vazia. Confirmação, encaixe e retorno no WhatsApp da clínica, com IA. Calcule a perda e marque o Diagnóstico de 1 hora.';

// Quem é a InovaSensor para o Google e para as IAs. Sem endereço (não há atendimento presencial),
// sem preço e sem avaliações: só o que está confirmado. O FAQ repete o texto visível da seção Perguntas.
const ESQUEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization', '@id': `${SITE}/#org`, name: 'InovaSensor', alternateName: ['Inova Sensor'],
      url: `${SITE}/`, logo: `${SITE}/mentoria-assets/brand/logo-inova.webp`,
      description: PERGUNTAS[0].r,
      disambiguatingDescription: 'Empresa de IA na operação de clínicas. Não fabrica sensores nem equipamentos de medição e não é uma clínica.',
      founder: {'@id': `${SITE}/#gustavo`},
      areaServed: {'@type': 'Country', name: 'Brasil'},
      sameAs: ['https://www.instagram.com/inova_sensor/'],
    },
    {'@type': 'Person', '@id': `${SITE}/#gustavo`, name: 'Gustavo Henrique', worksFor: {'@id': `${SITE}/#org`}},
    {
      '@type': 'Service', '@id': `${SITE}/#servico`, name: 'IA na operação de clínicas',
      serviceType: 'Consultoria e implantação de IA na recepção de clínicas',
      provider: {'@id': `${SITE}/#org`}, areaServed: {'@type': 'Country', name: 'Brasil'},
      audience: {'@type': 'BusinessAudience', name: 'Clínicas de odontologia estética e dermatologia'},
      description: 'Confirmação de consultas, encaixe quando alguém desmarca, retorno de pacientes e retomada de orçamentos no WhatsApp da clínica, com IA e a equipe no comando.',
    },
    {'@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: 'InovaSensor', inLanguage: 'pt-BR', publisher: {'@id': `${SITE}/#org`}},
    {
      '@type': 'FAQPage', '@id': `${SITE}/#perguntas`,
      mainEntity: PERGUNTAS.map(q => ({'@type': 'Question', name: q.p, acceptedAnswer: {'@type': 'Answer', text: q.r}})),
    },
  ],
};

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      {title: titulo},
      {name: 'description', content: descricao},
      {name: 'theme-color', content: '#14070f'},
      {property: 'og:title', content: titulo},
      {property: 'og:description', content: 'Cada falta é uma cadeira vazia. Veja quanto isso custa e como encher a agenda.'},
      {property: 'og:type', content: 'website'},
      {property: 'og:locale', content: 'pt_BR'},
      {property: 'og:url', content: `${SITE}/`},
      {property: 'og:image', content: `${SITE}/clinicas-assets/og-faltas.jpg`},
      {property: 'og:image:type', content: 'image/jpeg'},
      {property: 'og:image:width', content: '1200'},
      {property: 'og:image:height', content: '630'},
      {property: 'og:image:alt', content: 'Cada falta é uma cadeira vazia. Calcule quanto ela custa por mês.'},
      {name: 'twitter:image', content: `${SITE}/clinicas-assets/og-faltas.jpg`},
      {name: 'twitter:card', content: 'summary_large_image'},
    ],
    scripts: [{type: 'application/ld+json', children: JSON.stringify(ESQUEMA)}],
    links: [
      {rel: 'canonical', href: `${SITE}/`},
      {rel: 'preload', as: 'font', type: 'font/woff2', href: '/clinicas-assets/fonts/bricolage-latin.woff2', crossOrigin: 'anonymous'},
      {rel: 'icon', href: '/favicon.ico', sizes: 'any'},
    ],
  }),
  component: Landing,
});
