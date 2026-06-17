# Biblical Wealth

A budget tracker — emergency fund, income & expense ledger, investments, debt
tracker, and customizable goals — in an illuminated-manuscript style
(parchment, gold leaf, Holy-Land earth tones).

Built with React + Vite. All data is stored in the browser's `localStorage`
(no backend).

## Setup

```bash
npm install
npm run dev
```

## Live market data

The Investments tab pulls live quotes from [Finnhub](https://finnhub.io).
Sign up for a free API key, then:

```bash
cp .env.example .env
# edit .env and set VITE_FINNHUB_API_KEY=your_key
```

Without a key, prices fall back to a simulated random drift (so the
dashboard still feels alive in development).

**Note:** the key is embedded in the client-side bundle, which is fine for a
free-tier key with no billing risk, but don't use a paid/billed key this way.

## Build

```bash
npm run build
npm run preview
```
