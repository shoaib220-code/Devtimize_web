import { PUBLIC_PRICING_RANGE } from '@/lib/ai-receptionist-data';
import { services } from '@/lib/services-data';

/**
 * Local-currency display ranges. These are straight conversions of the USD ranges
 * already published on the site — no new prices are invented here.
 * TODO(Shoaib): confirm the KWD / GBP figures you actually want to quote, then
 * either edit the rates below or replace the helpers with fixed numbers.
 */
export const KWD_PER_USD = 0.31;
export const GBP_PER_USD = 0.79;

const roundTo = (n: number, step: number) => Math.max(step, Math.round(n / step) * step);
const fmt = (n: number) => n.toLocaleString('en-US');

export const kwd = (usd: number) => `KD ${fmt(roundTo(usd * KWD_PER_USD, 5))}`;
export const gbp = (usd: number) => `£${fmt(roundTo(usd * GBP_PER_USD, 50))}`;

const webDev = services.find((s) => s.slug === 'web-development')!;
export const WEB_USD = { low: Number(webDev.minPrice), high: Number(webDev.maxPrice) };
export const RECEPTIONIST = PUBLIC_PRICING_RANGE;

export const webKwd = `${kwd(WEB_USD.low)} – ${kwd(WEB_USD.high)}`;
export const webGbp = `${gbp(WEB_USD.low)} – ${gbp(WEB_USD.high)}`;

export const receptionistKwd = {
  setup: `${kwd(RECEPTIONIST.setupLow)} – ${kwd(RECEPTIONIST.setupHigh)}`,
  monthly: `${kwd(RECEPTIONIST.monthlyLow)} – ${kwd(RECEPTIONIST.monthlyHigh)}`,
};
export const receptionistGbp = {
  setup: `${gbp(RECEPTIONIST.setupLow)} – ${gbp(RECEPTIONIST.setupHigh)}`,
  monthly: `${gbp(RECEPTIONIST.monthlyLow)} – ${gbp(RECEPTIONIST.monthlyHigh)}`,
};
