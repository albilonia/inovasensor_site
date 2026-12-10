import {CTA} from '../cta';
import {Icon} from '../icons';
import {PERGUNTAS} from './perguntas-dados';
import './perguntas.css';

// Perguntas frequentes em <details>: o texto sai no HTML do servidor, então Google e IAs leem mesmo fechado.
export default function Perguntas() {
  return <section id="perguntas" className="s-perguntas" data-tema="claro" aria-labelledby="perguntas-titulo">
    <div className="cl-wrap s-perguntas__grade">
      <header className="s-perguntas__cab">
        <p className="cl-kicker">Perguntas frequentes</p>
        <h2 id="perguntas-titulo" className="cl-h2">O que o dono da clínica <em>pergunta antes</em></h2>
        <a className="cl-btn s-perguntas__cta" href="#avaliacao" data-cta="avaliacao" data-cta-pos="perguntas">{CTA}<Icon name="seta" size={18} /></a>
      </header>
      <div className="s-perguntas__lista">
        {PERGUNTAS.map((q, i) => <details key={q.p} className="s-perguntas__item" open={i === 0}>
          <summary><h3>{q.p}</h3><span className="s-perguntas__mais" aria-hidden="true" /></summary>
          <p>{q.r}</p>
        </details>)}
      </div>
    </div>
  </section>;
}
