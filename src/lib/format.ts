import { PRICING } from './config';

const brlWhole = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const brlCents = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const integer = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });

export const formatBRL = (value: number) => brlWhole.format(value);
export const formatBRLCents = (value: number) => brlCents.format(value);
export const formatInt = (value: number) => integer.format(value);

/** Monthly saving on card-vs-Pix: only the 1x credit MDR, before any advance fee. */
export function monthlySavings(subscriptions: number, ticket: number) {
  const cardMonthly = subscriptions * ticket * PRICING.cardCreditRate;
  const pixMonthly = subscriptions * PRICING.pixPerCharge;
  return { cardMonthly, pixMonthly, annual: (cardMonthly - pixMonthly) * 12 };
}
