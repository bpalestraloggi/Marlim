import { icons, Icon } from './Icon';
import { Tile } from './Tile';

const HIGHLIGHTS = [
  { icon: icons.bars, title: 'Margem previsível', text: 'R$ 0,69 por cobrança no Pix' },
  { icon: icons.bolt, title: 'Liquidação rápida', text: 'Sem antecipar recebível' },
  { icon: icons.users, title: 'Menos Churn + Receita', text: 'Menos custo e dor de cabeça com cartão' },
];

const STEPS = [
  { n: '1', title: 'Um aceite', text: 'O assinante autoriza uma vez, no app do banco, junto com a primeira mensalidade.' },
  { n: '2', title: 'Cobrança sozinha', text: 'Mensalidade e sinistros são debitados automaticamente, sem nova ordem de compra.' },
  { n: '3', title: 'Aviso e conciliação', text: 'Aviso prévio de saldo e conciliação automática, sem cobrança perdida por cartão vencido ou sem limite.' },
];

export function Solution() {
  return (
    <section id="solucao" className="sec sec--round solution">
      <div className="wrap">
        <div className="head rv">
          <span className="eyebrow eyebrow--gradient">A solução</span>
          <h2 className="h2" style={{ color: '#ffffff' }}>
            Um aceite. Toda a recorrência no Pix
          </h2>
          <p className="lead" style={{ color: 'var(--slate-300)' }}>
            Um sim. Depois, a mensalidade se paga sozinha.
          </p>
        </div>

        <div className="solution__panel rv">
          <span className="kicker" style={{ fontSize: 20, letterSpacing: '0.08em' }}>
            Por mensalidade de R$ 2.500
          </span>

          <div className="bar-row">
            <span className="bar-row__label">Cartão</span>
            <div className="bar-track">
              <div className="bar bar--card" />
            </div>
            <span className="bar-value__value" style={{ textAlign: 'right' }}>
              R$ 50
            </span>
          </div>

          <div className="bar-row">
            <span className="bar-row__label">Pix Automático</span>
            <div className="bar-track bar-track--pix">
              <div className="bar bar--pix" />
            </div>
            <div className="bar-value">
              <span className="num bar-value__old">R$ 0,79</span>
              <span className="num bar-value__value bar-value__value--accent">R$ 0,69</span>
            </div>
          </div>

          <span className="solution__note">
            As barras estão fora de escala. A diferença entre cartão e Pix não está: são <strong>72 vezes</strong> nesta mensalidade.
          </span>
        </div>

        <div className="grid-3 rv">
          {HIGHLIGHTS.map((h) => (
            <div key={h.title} className="card dark-card" style={{ background: 'var(--indigo-600)' }}>
              <Tile bg="#161538" fg="#ff1f87">
                <Icon>{h.icon}</Icon>
              </Tile>
              <div className="stack" style={{ gap: 4 }}>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="rv stack" style={{ gap: 20 }}>
          <span className="kicker">Como funciona</span>
          <div className="grid-3">
            {STEPS.map((s) => (
              <div key={s.n} className="step">
                <span className="step-num">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
