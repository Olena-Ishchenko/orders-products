import dayjs from '../plugins/dayjs';
import type { Totals } from '../types';

export const formatDateShort = (value: string) => dayjs(value).format('DD/MM/YYYY');

export const formatDateLong = (value: string) => dayjs(value).format('DD / MMM / YYYY');

export const formatWeekday = (value: dayjs.Dayjs) => value.format('dddd');

export const formatDayMonth = (value: dayjs.Dayjs) => value.format('DD MMM, YYYY');

export const formatTime = (value: dayjs.Dayjs) => value.format('HH:mm');

export const formatMoney = (value: number, currency: string) =>
  new Intl.NumberFormat('uk-UA', {
    style: 'currency',
    currency,
    maximumFractionDigits: currency === 'UAH' ? 2 : 0,
  }).format(value);

export const splitTotals = (totals: Totals) => ({
  primary: formatMoney(totals.UAH, 'UAH'),
  secondary: formatMoney(totals.USD, 'USD'),
});

export const splitPrices = (prices: { value: number; currency: string; isDefault: boolean }[]) => {
  const primary = prices.find((p) => p.isDefault) ?? prices[0];
  const secondary = prices.find((p) => p !== primary);
  return {
    primary: primary ? formatMoney(primary.value, primary.currency) : '',
    secondary: secondary ? formatMoney(secondary.value, secondary.currency) : '',
  };
};
