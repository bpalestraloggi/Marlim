import { icons, Icon } from './Icon';
import { Tile } from './Tile';

const LAYERS = [
  { label: 'Adquirentes', bg: '#161538' },
  { label: 'Pix Automático', bg: '#2a296b' },
  { label: 'Antifraude', bg: '#4644b4' },
];

const FEATURES = [
  { n: '01', icon: icons.route, title: 'Roteamento inteligente', text: 'Cada transação vai para o adquirente com maior chance de aprovação, decidido em milissegundos.' },
  { n: '02', icon: icons.shieldLock, title: 'Antifraude próprio', text: 'Regras de risco calibradas na base da Turbi, não em padrões genéricos de mercado.' },
  { n: '03', icon: icons.refresh, title: 'Fallback em tempo real', text: 'Falhou na primeira tentativa, a cobrança sai por outra rota na hora, sem o assinante perceber.' },
];

export function Platform() {
  return (
    <section id="plataforma" className="sec sec--round surface-white">
      <div className="wrap">
        <div className="head rv">
          <span className="eyebrow eyebrow--brand">Por que a Marlim</span>
          <h2 className="h2">Uma camada única orquestra tudo</h2>
          <p className="lead" style={{ color: 'var(--text-body-strong)' }}>
            A Turbi integra uma vez. A Marlim decide a rota de cada transação.
          </p>
        </div>

        <div className="flow rv">
          <span className="flow__chip flow__chip--client">Turbi</span>
          <span className="flow__arrow flow__arrow--indigo" aria-hidden="true">
            →
          </span>
          <span className="flow__chip flow__chip--marlim">Marlim</span>
          <span className="flow__arrow flow__arrow--rose" aria-hidden="true">
            →
          </span>
          <div className="flow__group">
            <span className="flow__group-label">Orquestrado pela Marlim</span>
            {LAYERS.map((l) => (
              <span key={l.label} className="flow__item" style={{ background: l.bg }}>
                {l.label}
              </span>
            ))}
          </div>
        </div>

        <div className="grid-4 rv">
          {FEATURES.map((f) => (
            <div key={f.n} className="card card-light">
              <div className="card-head">
                <Tile bg="#e9e9f7" fg="#353387">
                  <Icon>{f.icon}</Icon>
                </Tile>
                <span className="card-index">{f.n}</span>
              </div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}

          <div className="card" style={{ background: 'linear-gradient(180deg, #e4016b 0%, #b90056 100%)', boxShadow: 'var(--shadow-card)' }}>
            <div className="card-head">
              <Tile bg="#b90056" fg="#ffffff">
                <Icon>{icons.shield}</Icon>
              </Tile>
              <span className="card-index" style={{ color: '#ffe0ef' }}>
                04
              </span>
            </div>
            <h3 className="h3" style={{ color: '#ffffff' }}>
              Chargeback garantido
            </h3>
            <p className="body-sm" style={{ color: '#ffe0ef' }}>
              Cobertura financeira total nas transações aprovadas com 3DS.*
            </p>
          </div>
        </div>

        <div className="fee-banner rv">
          <div className="fee-banner__copy">
            <span className="kicker">Taxa de orquestração</span>
            <p className="fee-banner__title">
              A Turbi integra uma vez.
              <br />
              A Marlim cuida de todo o resto.
            </p>
          </div>
          <div className="fee-banner__figure">
            <span className="fee-banner__currency">R$</span>
            <span className="num fee-banner__amount">0,00</span>
          </div>
        </div>

        <p className="footnote">* Chargeback garantido nas transações aprovadas com 3DS.</p>
      </div>
    </section>
  );
}
