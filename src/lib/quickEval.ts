const USD_RATES: Record<string, number> = {
  USD: 1,
  IDR: 15850,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 151.5,
  SGD: 1.34,
  MYR: 4.46,
  AUD: 1.53,
  SAR: 3.75,
};

export interface QuickEvalResult {
  kind: 'math' | 'currency' | 'unit';
  display: string;
  copyValue: string;
  note: string;
}

function safeEvalArithmetic(expr: string): number | null {
  const cleaned = expr.replace(/,/g, '').replace(/x/gi, '*').trim();
  if (!cleaned || !/^[0-9+\-*/().%\s]+$/.test(cleaned)) return null;
  try {
    const normalized = cleaned.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');
    const fn = new Function(`"use strict"; return (${normalized});`);
    const out = fn();
    if (typeof out !== 'number' || !Number.isFinite(out)) return null;
    return out;
  } catch {
    return null;
  }
}

export function evaluateQuickCommand(raw: string): QuickEvalResult | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const expr = trimmed.endsWith('=') ? trimmed.slice(0, -1).trim() : trimmed;
  if (!expr) return null;

  // Currency conversion pattern, e.g. "100 usd to idr" or "50usd in jpy".
  const curMatch = expr.match(/^(\d+(?:[.,]\d+)?)\s*([a-zA-Z]{3})\s+(?:to|in)\s+([a-zA-Z]{3})$/i);
  if (curMatch) {
    const amount = Number(curMatch[1].replace(',', '.'));
    const from = curMatch[2].toUpperCase();
    const to = curMatch[3].toUpperCase();
    if (Number.isFinite(amount) && USD_RATES[from] && USD_RATES[to]) {
      const converted = (amount / USD_RATES[from]) * USD_RATES[to];
      const formatted =
        to === 'IDR' || to === 'JPY'
          ? Math.round(converted).toLocaleString('en-US')
          : converted.toLocaleString('en-US', { maximumFractionDigits: 2 });
      const label = to === 'IDR' ? `Rp ${formatted}` : `${formatted} ${to}`;
      return {
        kind: 'currency',
        display: label,
        copyValue: to === 'IDR' ? String(Math.round(converted)) : formatted.replace(/,/g, ''),
        note: `Offline ref rate (${from} -> ${to})`,
      };
    }
  }

  // Unit conversion shortcuts (C/F, km/mi, kg/lb, px/rem).
  const unitMatch = expr.match(/^(-?\d+(?:[.,]\d+)?)\s*(c|f|km|mi|kg|lb|px|rem)\s+(?:to|in)\s+(c|f|km|mi|kg|lb|px|rem)$/i);
  if (unitMatch) {
    const v = Number(unitMatch[1].replace(',', '.'));
    const from = unitMatch[2].toLowerCase();
    const to = unitMatch[3].toLowerCase();
    let res: number | null = null;
    if (from === 'c' && to === 'f') res = (v * 9) / 5 + 32;
    else if (from === 'f' && to === 'c') res = ((v - 32) * 5) / 9;
    else if (from === 'km' && to === 'mi') res = v * 0.621371;
    else if (from === 'mi' && to === 'km') res = v * 1.60934;
    else if (from === 'kg' && to === 'lb') res = v * 2.20462;
    else if (from === 'lb' && to === 'kg') res = v / 2.20462;
    else if (from === 'px' && to === 'rem') res = v / 16;
    else if (from === 'rem' && to === 'px') res = v * 16;
    if (res != null) {
      const formatted = res.toLocaleString('en-US', { maximumFractionDigits: 3 });
      return {
        kind: 'unit',
        display: `${formatted} ${to}`,
        copyValue: formatted.replace(/,/g, ''),
        note: `Unit conversion`,
      };
    }
  }

  // Arithmetic calculation (requires either trailing "=" or at least one operator).
  if (trimmed.endsWith('=') || /[+\-*/%]/.test(expr)) {
    const val = safeEvalArithmetic(expr);
    if (val != null) {
      const formatted = Number.isInteger(val)
        ? val.toLocaleString('en-US')
        : Number(val.toFixed(4)).toString();
      return {
        kind: 'math',
        display: formatted,
        copyValue: String(Number(val.toFixed(6))),
        note: 'Click to copy result',
      };
    }
  }

  return null;
}
