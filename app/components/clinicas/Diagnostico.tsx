import './base.css';
import './diagnostico.css';
import {reais, type Calculo} from './medir';
import Faltas, {type DestinoWhatsApp} from './secoes/Faltas';

// Página de quem preencheu o formulário do anúncio "Dono 1h" (desde 09/12): o botão da tela final da Meta traz para cá.
// A pessoa faz a conta da clínica dela e abre o WhatsApp do Gustavo com a conta escrita, para marcar o Diagnóstico de 1 hora.
const WHATSAPP_GUSTAVO = '5512996496687';

function link(c: Calculo, mexeu: boolean) {
  const partes = ['Oi, Gustavo! Preenchi o formulário da InovaSensor.'];
  if (mexeu && c.perda_mes > 0)
    partes.push(`Fiz a conta no site: ${c.consultas_dia} consultas por dia, ${c.faltas_pct}% de faltas, consulta de ${reais(c.ticket)} e ${c.dias} dias de atendimento. Dá ${reais(c.perda_mes)} por mês de cadeira vazia.`);
  partes.push('Quero marcar o Diagnóstico de 1 hora.');
  return `https://wa.me/${WHATSAPP_GUSTAVO}?text=${encodeURIComponent(partes.join(' '))}`;
}

const destino: DestinoWhatsApp = {
  rotulo: 'Quero meu Diagnóstico de 1 hora',
  link,
  kicker: 'Antes do diagnóstico, a sua conta',
  titulo: <>Quanto a cadeira vazia <em>te custou este mês?</em></>,
  lead: 'Troque pelos números da sua clínica. Esse dinheiro sai todo mês e não aparece em nenhum relatório.',
};

const passos = [
  ['A conta em reais', 'Com a sua agenda aberta: falta, horário vazio e paciente que não voltou.'],
  ['Onde a IA entra', 'O que dá para tirar da rotina da recepção sem tirar a sua equipe do comando.'],
  ['O que fazer primeiro', 'Você sai com a ordem do que atacar, decidindo com a gente ou não.'],
];

export default function Diagnostico() {
  return <div className="clinicas">
    <header className="dg-topo">
      <div className="cl-wrap">
        <img src="/mentoria-assets/brand/logo-inova.webp" alt="InovaSensor" width={130} height={26} />
      </div>
    </header>
    <main>
      <Faltas whatsapp={destino} />
      <section className="dg-hora" data-tema="claro" aria-labelledby="dg-hora-titulo">
        <div className="cl-wrap">
          <p className="cl-kicker">Diagnóstico de 1 hora, por vídeo, com o Gustavo</p>
          <h2 id="dg-hora-titulo" className="dg-hora__titulo">O que você leva da conversa</h2>
          <ol className="dg-hora__lista">
            {passos.map(([t, d], i) => <li key={t}><span>{String(i + 1).padStart(2, '0')}</span><b>{t}</b><p>{d}</p></li>)}
          </ol>
          <p className="dg-hora__quem">Para dono ou sócio de clínica que já tem equipe na recepção. Gustavo, cofundador da InovaSensor.</p>
        </div>
      </section>
    </main>
    <footer className="cl-rodape">
      <div className="cl-wrap cl-rodape__grid">
        <p>© {new Date().getFullYear()} InovaSensor. Parque de Inovação Tecnológica de São José dos Campos. <a href="/privacidade">Política de privacidade</a></p>
      </div>
    </footer>
  </div>;
}
