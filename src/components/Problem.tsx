import { icons, Icon } from './Icon';
import { Tile } from './Tile';

const PAINS = [
  { icon: icons.clock, title: 'Caixa refém da antecipação', text: 'Recebível parcelado só vira caixa se for antecipado.' },
  { icon: icons.warning, title: 'Aprovação travada em 78–80%', text: 'O provedor atual não prioriza a aprovação.' },
  { icon: icons.pulse, title: 'Sinistro vira cobrança nova', text: 'Cada evento pede uma nova ordem de compra.' },
];

export function Problem() {
  return (
    <section id="problema" className="sec sec--round surface-slate">
      <div className="wrap">
        <div className="head rv">
          <span className="eyebrow eyebrow--accent">O problema</span>
          <h2 className="h2">Hoje, o cartão cobra caro da Turbi</h2>
          <p className="lead" style={{ color: 'var(--text-body-strong)' }}>
            Um pedágio silencioso, cobrado todo mês, em cada assinatura.
          </p>
        </div>

        <div className="problem__pair rv">
          <div className="toll">
            <span className="kicker" style={{ fontWeight: 600 }}>
              O pedágio do cartão
            </span>
            <span className="num toll__value">R$ 50</span>
            <span className="toll__note">em cada mensalidade de R$ 2.500. Todo mês. Antes da antecipação.</span>
          </div>

          <div className="pains">
            {PAINS.map((p) => (
              <div key={p.title} className="pain">
                <Tile bg="#ffe0ef" fg="#b90056">
                  <Icon>{p.icon}</Icon>
                </Tile>
                <div>
                  <h3 className="h3" style={{ color: 'var(--slate-800)' }}>
                    {p.title}
                  </h3>
                  <p>{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="problem__ask rv">
          <span>Quanto isso soma na base inteira, em um ano?</span>
          <a className="txt-link" href="#proposta">
            Ver a conta →
          </a>
        </p>
      </div>
    </section>
  );
}
