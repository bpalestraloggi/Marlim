import { PRICING } from '../lib/config';
import { formatBRLCents, formatBRL, monthlySavings } from '../lib/format';

type HeroProps = { ctaHref: string };

export function Hero({ ctaHref }: HeroProps) {
  const defaultAnnual = monthlySavings(PRICING.defaultSubscriptions, PRICING.defaultTicket).annual;
  const stats = [
    { value: formatBRLCents(PRICING.pixPerCharge), label: 'por cobrança no Pix Automático', accent: true },
    { value: 'R$ 0', label: 'de antecipação e de orquestração', accent: false },
    { value: formatBRL(defaultAnnual), label: 'de economia estimada por ano, em 1.000 assinaturas', accent: false },
  ];

  return (
    <section id="topo" className="sec hero">
      <div className="hero__rings" aria-hidden="true">
        <div className="hero__ring hero__ring--outer" />
        <div className="hero__ring hero__ring--mid" />
        <div className="hero__ring hero__ring--inner" />
        <div className="hero__ring hero__core" />
      </div>

      <div className="hero__content">
        <div className="hero__meta">
          <span className="eyebrow eyebrow--dark">Proposta comercial</span>
          <span className="kicker" style={{ color: 'var(--indigo-200)', fontWeight: 500 }}>
            Confidencial
          </span>
        </div>

        <h1 className="hero__title">
          Alavanca de receita.
          <br />
          <span className="hero__title-accent">Sem pedágios.</span>
        </h1>

        <p className="hero__sub">A recorrência com Pix Inteligente.</p>

        <div className="hero__ctas">
          <a className="btn btn--primary" href={ctaHref} target="_blank" rel="noopener noreferrer">
            Agendar 30 min
          </a>
          <a className="btn btn--ghost" href="#proposta">
            Ver a proposta
          </a>
        </div>

        <p className="hero__date">Para Luiz Bonini · 05/11/2026 · Válida por 30 dias</p>

        <div className="stat-row">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <span className="stat__value num" style={{ color: s.accent ? 'var(--rose-400)' : '#ffffff' }}>
                {s.value}
              </span>
              <span className="stat__label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
