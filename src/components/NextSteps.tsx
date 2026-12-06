import { CONTACT, CTA_URL } from '../lib/config';
import { icons, Icon } from './Icon';
import { Tile } from './Tile';

const STEPS = [
  { title: '1 · NDA e apresentação da proposta', text: 'Assinado e apresentado. Nada pendente deste lado.', icon: icons.check, status: 'Concluído', done: true, tile: { bg: '#00a544', fg: '#ffffff' } },
  { title: '2 · Aceite formal e integração', text: 'Aceite da proposta, contrato, análise de risco e integração técnica.', icon: icons.shield, status: 'Aguardando', done: false, tile: { bg: '#4644b4', fg: '#ffffff' } },
  { title: '3 · Projeto piloto', text: '20 a 30% da assinatura.', icon: icons.clock, status: 'Aguardando', done: false, tile: { bg: '#e4016b', fg: '#ffffff' } },
];

export function NextSteps() {
  return (
    <section id="proximos" className="sec sec--round next">
      <div className="wrap">
        <div className="head rv">
          <span className="eyebrow eyebrow--dark">Próximos passos</span>
          <h2 className="h2" style={{ color: '#ffffff' }}>
            Três passos até o piloto
          </h2>
          <p className="lead" style={{ color: 'var(--slate-300)' }}>
            Do NDA ao piloto rodando, sem trocar uma peça da sua stack.
          </p>
        </div>

        <div className="grid-3 rv">
          {STEPS.map((s) => (
            <div key={s.title} className={s.done ? 'card next-card next-card--done' : 'card next-card'} style={{ padding: 26 }}>
              <div className="card-head">
                <Tile bg={s.tile.bg} fg={s.tile.fg}>
                  <Icon>{s.icon}</Icon>
                </Tile>
                <span className={s.done ? 'status status--done' : 'status status--pending'}>{s.status}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>

        <div className="closing rv">
          <p className="closing__title">
            Vocês focam na frota.
            <br />
            <span>A Marlim cuida do pagamento.</span>
          </p>

          <div className="contact">
            <div className="stack" style={{ gap: 6 }}>
              <span className="contact__name">{CONTACT.name}</span>
              <a className="contact__link" href={CONTACT.mailHref}>
                {CONTACT.email}
              </a>
              <a className="contact__link" href={CONTACT.phoneHref}>
                {CONTACT.phone}
              </a>
            </div>
            <a className="btn btn--primary btn--block btn--lg" href={CTA_URL} target="_blank" rel="noopener noreferrer">
              Agendar 30 min
            </a>
            <a className="btn btn--line btn--block btn--lg" style={{ fontSize: 17, minHeight: 52 }} href={CONTACT.mailHref}>
              Responder por e-mail
            </a>
          </div>
        </div>

        <footer className="footer">
          <p>Proposta válida por 30 dias a partir de 05/11/2026. Condições sujeitas à análise de crédito e KYC.</p>
          <p>marlim.co · Proposta Turbi</p>
        </footer>
      </div>
    </section>
  );
}
