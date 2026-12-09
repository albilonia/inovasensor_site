import { createFileRoute } from '@tanstack/react-router';
import Diagnostico from '../components/clinicas/Diagnostico';

// Quem chega aqui veio do formulário do anúncio: fora da busca, e sem compartilhamento próprio.
export const Route = createFileRoute('/diagnostico')({
  head: () => ({
    meta: [
      {title: 'Quanto a cadeira vazia te custou? | InovaSensor'},
      {name: 'robots', content: 'noindex'},
      {name: 'theme-color', content: '#14070f'},
    ],
    links: [
      {rel: 'preload', as: 'font', type: 'font/woff2', href: '/clinicas-assets/fonts/bricolage-latin.woff2', crossOrigin: 'anonymous'},
      {rel: 'icon', type: 'image/webp', href: '/mentoria-assets/brand/logo-inova.webp'},
    ],
  }),
  component: Diagnostico,
});
