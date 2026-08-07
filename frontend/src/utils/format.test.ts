import { describe, expect, it } from 'vitest';
import { formatDateShort, formatMoney, splitPrices, splitTotals } from './format';

describe('formatDateShort', () => {
  it('formats an ISO date as DD/MM/YYYY', () => {
    expect(formatDateShort('2026-05-10T09:00:00Z')).toBe('10/05/2026');
  });
});

describe('formatMoney', () => {
  it('shows two fraction digits for UAH', () => {
    const result = formatMoney(8200, 'UAH');
    expect(result).toMatch(new RegExp('8[\\s\\u00A0]?200[.,]00'));
  });

  it('shows no fraction digits for USD', () => {
    const result = formatMoney(200, 'USD');
    expect(result).not.toMatch(/[.,]\d/);
    expect(result).toContain('200');
  });
});

describe('splitTotals', () => {
  it('puts UAH as primary and USD as secondary', () => {
    const { primary, secondary } = splitTotals({ UAH: 8200, USD: 200 });
    expect(primary).toContain('8');
    expect(secondary).toContain('200');
  });
});

describe('splitPrices', () => {
  const prices = [
    { value: 200, currency: 'USD', isDefault: false },
    { value: 8200, currency: 'UAH', isDefault: true },
  ];

  it('picks the isDefault price as primary', () => {
    const { primary, secondary } = splitPrices(prices);
    expect(primary).toContain('8');
    expect(secondary).toContain('200');
  });

  it('falls back to the first price when none is marked default', () => {
    const noDefault = prices.map((p) => ({ ...p, isDefault: false }));
    const { primary } = splitPrices(noDefault);
    expect(primary).toContain('200');
  });

  it('returns empty strings for an empty list', () => {
    expect(splitPrices([])).toEqual({ primary: '', secondary: '' });
  });
});
