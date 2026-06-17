export const FINNHUB_API_KEY = import.meta.env.VITE_FINNHUB_API_KEY || '';
export const HAS_LIVE_MARKET = Boolean(FINNHUB_API_KEY);

async function fetchQuote(ticker) {
  const url = `https://finnhub.io/api/v1/quote?symbol=${encodeURIComponent(ticker)}&token=${FINNHUB_API_KEY}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Finnhub ${ticker}: ${res.status}`);
  const data = await res.json();
  if (!data || typeof data.c !== 'number' || data.c === 0) throw new Error(`Finnhub ${ticker}: no data`);
  return { price: data.c, prevClose: data.pc || data.c };
}

// Returns updated holdings array with fresh price/prevClose/hist when a live
// API key is configured; falls back to a simulated random drift otherwise
// (matches the design prototype's "ready to wire to a live feed" behavior).
export async function refreshHoldings(holdings) {
  if (!HAS_LIVE_MARKET) {
    return holdings.map((h) => {
      const drift = (Math.random() - 0.5) * 0.011;
      let p = Math.max(0.5, h.price * (1 + drift));
      p = Math.round(p * 100) / 100;
      const hist = [...(h.hist || [h.price]), p].slice(-26);
      return { ...h, price: p, hist };
    });
  }

  const quotes = await Promise.all(
    holdings.map((h) => fetchQuote(h.ticker).catch(() => null))
  );
  return holdings.map((h, i) => {
    const q = quotes[i];
    if (!q) return h;
    const hist = [...(h.hist || [h.price]), q.price].slice(-26);
    return { ...h, price: q.price, prevClose: q.prevClose, hist };
  });
}
