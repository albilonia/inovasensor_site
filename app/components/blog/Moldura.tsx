import type {ReactNode} from 'react';
import '../clinicas/base.css';
import './blog.css';

const CTA = 'Quero meu Diagnóstico de 1 hora';

// Topo e rodapé do blog, com a mesma marca e os mesmos tokens do site das clínicas.
export default function Moldura({children}: {children: ReactNode}) {
  return <div className="clinicas blog">
    <header className="cl-topo is-rolado">
      <div className="cl-wrap cl-topo__barra">
        <a href="/" className="cl-marca" aria-label="InovaSensor, página inicial">
          <img src="/mentoria-assets/brand/logo-inova.webp" alt="InovaSensor" width={150} height={30} />
        </a>
        <nav className="cl-nav" aria-label="Site">
          <a href="/">Início</a>
          <a href="/blog">Conteúdo</a>
          <a href="/#faltas">Calculadora</a>
        </nav>
        <a className="cl-btn cl-btn--sm" href="/#avaliacao" data-cta="avaliacao" data-cta-pos="blog-topo">{CTA}</a>
      </div>
    </header>
    <main className="blog__main" data-tema="claro">{children}</main>
    <footer className="cl-rodape">
      <div className="cl-wrap cl-rodape__grid">
        <img src="/mentoria-assets/brand/logo-inova.webp" alt="InovaSensor" width={130} height={26} loading="lazy" />
        <p>IA na operação de clínicas de odontologia estética e dermatologia.</p>
        <p>© {new Date().getFullYear()} InovaSensor. <a href="/blog">Conteúdo</a> · <a href="/sobre">Sobre</a> · <a href="/privacidade">Política de privacidade</a> · <a href="https://www.instagram.com/inova_sensor/" target="_blank" rel="noopener">Instagram</a></p>
      </div>
    </footer>
  </div>;
}

export function ChamadaDiagnostico({pos}: {pos: string}) {
  return <aside className="blog-cta" aria-label="Diagnóstico de 1 hora">
    <p className="blog-cta__titulo">Quer a conta da sua clínica com a agenda aberta?</p>
    <p className="blog-cta__texto">No Diagnóstico de 1 hora, gratuito, olhamos a agenda, o WhatsApp e os orçamentos da sua clínica e mostramos onde estão as faltas e o dinheiro parado.</p>
    <a className="cl-btn" href="/#avaliacao" data-cta="avaliacao" data-cta-pos={pos}>{CTA}</a>
  </aside>;
}
