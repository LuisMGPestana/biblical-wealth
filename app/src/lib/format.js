export const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'CAD', symbol: '$', name: 'Canadian Dollar' },
  { code: 'AUD', symbol: '$', name: 'Australian Dollar' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'ZAR', symbol: 'R', name: 'South African Rand' },
  { code: 'NGN', symbol: '₦', name: 'Nigerian Naira' },
  { code: 'BRL', symbol: 'R$', name: 'Brazilian Real' },
];

const LOCALE_BY_CURRENCY = {
  USD: 'en-US', GBP: 'en-GB', EUR: 'de-DE', CAD: 'en-CA', AUD: 'en-AU',
  JPY: 'ja-JP', INR: 'en-IN', ZAR: 'en-ZA', NGN: 'en-NG', BRL: 'pt-BR',
};

export function formatMoney(n, currency, dp) {
  const c = currency || 'USD';
  try {
    return new Intl.NumberFormat(LOCALE_BY_CURRENCY[c] || 'en-US', {
      style: 'currency',
      currency: c,
      minimumFractionDigits: dp,
      maximumFractionDigits: dp,
    }).format(n);
  } catch (e) {
    return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp });
  }
}

export const m0 = (n, currency) => formatMoney(Math.round(n), currency, 0);
export const m2 = (n, currency) => formatMoney(n, currency, 2);

export function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export function dateStr(s) {
  if (!s) return '—';
  try {
    return new Date(s + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  } catch (e) {
    return s;
  }
}
