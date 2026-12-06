import { icons, Icon } from './Icon';
import { Tile } from './Tile';

const CLIENTS = ['Western Union', 'Travelex', 'Nomad', 'Foxbit', 'Efex', 'Transfer'];

export function Clients() {
  return (
    <section id="clientes" className="sec sec--round surface-white">
      <div className="wrap">
        <div className="head rv">
          <span className="eyebrow eyebrow--brand">Quem confia</span>
          <h2 className="h2">Quem já orquestra pagamentos com a Marlim</h2>
          <p className="lead" style={{ color: 'var(--text-body-strong)' }}>
            Câmbio, cripto e cross-border: operações em que o pagamento não tem segunda chance.
          </p>
        </div>

        <div className="clients-panel rv">
          <ul className="chips" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {CLIENTS.map((name) => (
              <li key={name} className="chip">
                {name}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid-3 rv">
          <div className="card" style={{ background: 'var(--slate-100)' }}>
            <Tile bg="#e9e9f7" fg="#353387">
              <Icon>{icons.clock}</Icon>
            </Tile>
            <div className="stack" style={{ gap: 4 }}>
              <span className="num" style={{ fontSize: 'clamp(30px, 3.2vw, 42px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.04em', color: 'var(--indigo-500)' }}>
                2019
              </span>
              <span className="body-sm" style={{ color: 'var(--text-body-strong)' }}>
                no mercado de pagamentos
              </span>
            </div>
          </div>

          <div className="card" style={{ background: 'var(--rose-50)' }}>
            <Tile bg="#ffffff" fg="#b90056">
              <Icon>{icons.bars}</Icon>
            </Tile>
            <div className="stack" style={{ gap: 4 }}>
              <span className="num" style={{ fontSize: 'clamp(30px, 3.2vw, 42px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.04em', color: 'var(--rose-600)' }}>
                Até 60%
              </span>
              <span className="body-sm" style={{ color: '#8f0043' }}>
                de redução no custo total da operação
              </span>
            </div>
          </div>

          <div className="card" style={{ background: 'var(--slate-50)' }}>
            <Tile bg="#e9e9f7" fg="#353387">
              <Icon>{icons.bolt}</Icon>
            </Tile>
            <div className="stack" style={{ gap: 4 }}>
              <span style={{ fontSize: 'clamp(30px, 3.2vw, 42px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.04em', color: 'var(--indigo-500)' }}>
                Alto volume
              </span>
              <span className="body-sm" style={{ color: 'var(--text-body-strong)' }}>
                é a nossa especialidade
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
