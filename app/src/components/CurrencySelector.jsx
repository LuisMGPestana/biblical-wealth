import { CURRENCIES } from '../lib/format';

const SYMBOL_ENTITY = {
  USD: '$', GBP: '£', EUR: '€', CAD: '$', AUD: '$', JPY: '¥', INR: '₹', ZAR: 'R', NGN: '₦', BRL: 'R$',
};

export default function CurrencySelector({ currency, onChange }) {
  return (
    <div className="bw-currency-row">
      <span className="bw-currency-label">Currency</span>
      <select
        className="bw-currency-select"
        value={currency}
        onChange={(e) => onChange(e.target.value)}
      >
        {CURRENCIES.map((c) => (
          <option key={c.code} value={c.code}>
            {SYMBOL_ENTITY[c.code]}  {c.code} — {c.name}
          </option>
        ))}
      </select>
    </div>
  );
}
