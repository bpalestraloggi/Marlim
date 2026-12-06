import { useId, useState } from 'react';
import { PRICING } from '../lib/config';
import { formatBRL, formatBRLCents, formatInt, monthlySavings } from '../lib/format';
import { icons, Icon } from './Icon';
import { Tile } from './Tile';

export function Proposal() {
  return (
    <section id="proposta" className="sec sec--round proposal">
      <div className="wrap">
        <div className="head rv" style={{ gap: 20 }}>
          <span className="eyebrow eyebrow--brand">A proposta</span>
          <h2 className="h2">A proposta em uma página</h2>
        </div>

        <div className="grid-3 rv">
          <div className="card price-card">
            <Tile bg="#ffe0ef" fg="#b90056">
              <Icon>{icons.bolt}</Icon>
            </Tile>
            <div className="stack" style={{ gap: 4 }}>
              <span className="price-card__label">Pix Automático, por cobrança</span>
              <div className="price-card__row">
                <span className="num price-card__value price-card__value--accent">{formatBRLCents(PRICING.pixPerCharge)}</span>
                <span className="num price-card__old">{formatBRLCents(PRICING.pixPerChargeOld)}</span>
              </div>
            </div>
          </div>

          <div className="card price-card">
            <Tile bg="#e9e9f7" fg="#353387">
              <Icon>{icons.clock}</Icon>
            </Tile>
            <div className="stack" style={{ gap: 4 }}>
              <span className="price-card__label">Antecipação</span>
              <span className="num price-card__value">R$ 0</span>
            </div>
          </div>

          <div className="card price-card">
            <Tile bg="#e9e9f7" fg="#353387">
              <Icon>{icons.nodes}</Icon>
            </Tile>
            <div className="stack" style={{ gap: 4 }}>
              <span className="price-card__label">Orquestração</span>
              <span className="num price-card__value">R$ 0</span>
            </div>
          </div>
        </div>

        <div className="rv" style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'stretch' }}>
          <RatesPanel />
          <Calculator />
        </div>
      </div>
    </section>
  );
}

function RatesPanel() {
  const rates = [
    { label: 'Débito', value: '0,00%', accent: true },
    { label: 'Crédito 1x', value: '2,00%', accent: false },
    { label: 'Crédito 2x–6x', value: '2,55%', accent: false },
    { label: 'Crédito 7x–12x', value: '2,60%', accent: false },
  ];

  return (
    <div className="mdr-panel">
      <div className="mdr-panel__head">
        <Tile bg="#e9e9f7" fg="#353387" size="sm">
          <Icon size={26}>{icons.card}</Icon>
        </Tile>
        <div className="stack">
          <span className="mdr-panel__eyebrow">Cartão e boleto · por transação</span>
          <span className="mdr-panel__sub">Para o que continuar fora do Pix</span>
        </div>
      </div>

      <div className="mdr-grid">
        {rates.map((r) => (
          <div key={r.label} className={r.accent ? 'rate rate--accent' : 'rate'}>
            <span className="rate__label">{r.label}</span>
            <span className="rate__value">{r.value}</span>
          </div>
        ))}
      </div>

      <div className="boleto">
        <span className="boleto__label">Boleto · por cobrança</span>
        <div className="boleto__prices">
          <span className="num boleto__old">R$ 2,10</span>
          <span className="num boleto__new">R$ 2,00</span>
        </div>
      </div>
    </div>
  );
}

function Calculator() {
  const [subs, setSubs] = useState<number>(PRICING.defaultSubscriptions);
  const [ticket, setTicket] = useState<number>(PRICING.defaultTicket);
  const subsId = useId();
  const ticketId = useId();

  const { cardMonthly, pixMonthly, annual } = monthlySavings(subs, ticket);

  return (
    <div className="calc">
      <div className="calc__head">
        <Tile bg="#2a296b" fg="#ff1f87" size="sm">
          <Icon size={26}>{icons.bars}</Icon>
        </Tile>
        <span className="calc__title">Calculadora de economia anual</span>
      </div>

      <p className="calc__result num" aria-live="polite">
        {formatBRL(annual)}
      </p>
      <p className="calc__context">
        <span>{formatInt(subs)}</span> assinaturas no Pix · mensalidade de <span>{formatBRL(ticket)}</span>
      </p>

      <div className="calc__divider" />

      <div className="slider">
        <div className="slider__head">
          <label htmlFor={subsId} className="slider__label">
            Assinaturas no Pix
          </label>
          <span className="slider__value">{formatInt(subs)}</span>
        </div>
        <input
          id={subsId}
          type="range"
          min={PRICING.subscriptionsMin}
          max={PRICING.subscriptionsMax}
          step={100}
          value={subs}
          onChange={(e) => setSubs(Number(e.target.value))}
        />
      </div>

      <div className="slider">
        <div className="slider__head">
          <label htmlFor={ticketId} className="slider__label">
            Mensalidade
          </label>
          <span className="slider__value">{formatBRL(ticket)}</span>
        </div>
        <input
          id={ticketId}
          type="range"
          min={PRICING.ticketMin}
          max={PRICING.ticketMax}
          step={100}
          value={ticket}
          onChange={(e) => setTicket(Number(e.target.value))}
        />
      </div>

      <div className="compare">
        <div className="compare__item">
          <span className="compare__label">No cartão (crédito 1x, 2,00%)</span>
          <span className="compare__value">
            {formatBRL(cardMonthly)} <span className="compare__unit">por mês</span>
          </span>
        </div>
        <div className="compare__item">
          <span className="compare__label">
            No Pix Automático · <span className="num" style={{ color: 'var(--indigo-200)', textDecoration: 'line-through' }}>R$ 0,79</span> R$ 0,69
          </span>
          <span className="compare__value">
            {formatBRL(pixMonthly)} <span className="compare__unit">por mês</span>
          </span>
        </div>
      </div>

      <p className="calc__disclaimer">
        Economia ilustrativa: só o MDR do crédito 1x, sem contar a antecipação. Os números reais da base entram no escopo de precificação.
      </p>
    </div>
  );
}
