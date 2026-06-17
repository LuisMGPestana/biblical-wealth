import { m0, m2, dateStr } from './format';
import { buildSpark } from './sparkline';

export const POS = '#6f7040';
export const NEG = '#a8553a';

export function deriveBudget(state, currency, tithePercent = 10) {
  const tx = state.transactions;
  const income = tx.filter((t) => t.type === 'income').reduce((a, b) => a + b.amount, 0);
  const expense = tx.filter((t) => t.type === 'expense').reduce((a, b) => a + b.amount, 0);
  const net = income - expense;

  const investValue = state.holdings.reduce((a, h) => a + h.shares * h.price, 0);
  const investCost = state.holdings.reduce((a, h) => a + h.shares * h.basis, 0);
  const investGain = investValue - investCost;
  const dayChange = state.holdings.reduce((a, h) => a + h.shares * (h.price - h.prevClose), 0);
  const dayBase = state.holdings.reduce((a, h) => a + h.shares * h.prevClose, 0) || 1;

  const debtTotal = state.debts.reduce((a, d) => a + d.balance, 0);
  const goalsSaved = state.goals.reduce((a, g) => a + g.saved, 0);
  const emg = state.emergency;
  const assets = emg.saved + investValue + goalsSaved || 1;
  const netWorth = emg.saved + investValue + goalsSaved - debtTotal;

  const given = tx.filter((t) => t.category === 'Giving').reduce((a, b) => a + b.amount, 0);
  const titheDue = income * (tithePercent / 100);
  const givePct = titheDue > 0 ? Math.min(100, Math.round((given / titheDue) * 100)) : 0;

  const mapTx = (t) => ({
    id: t.id,
    desc: t.desc,
    category: t.category,
    dateStr: dateStr(t.date),
    amountStr: (t.type === 'income' ? '+ ' : '− ') + m2(t.amount, currency),
    color: t.type === 'income' ? POS : NEG,
    dot: t.type === 'income' ? POS : NEG,
  });
  const sortedTx = [...tx].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id));
  const txAll = sortedTx.map(mapTx);
  const txRecent = txAll.slice(0, 6);

  const catMap = {};
  tx.filter((t) => t.type === 'expense').forEach((t) => {
    catMap[t.category] = (catMap[t.category] || 0) + t.amount;
  });
  const palette = ['#6f7040', '#a8553a', '#a37d2c', '#8a7d60', '#9c6b35', '#5f6b6b'];
  const cats = Object.keys(catMap).map((k) => ({ name: k, val: catMap[k] })).sort((a, b) => b.val - a.val);
  const catTotal = cats.reduce((a, c) => a + c.val, 0) || 1;
  const categoryView = cats.slice(0, 6).map((c, i) => ({
    name: c.name,
    valStr: m2(c.val, currency),
    pct: Math.round((c.val / catTotal) * 100),
    color: palette[i % palette.length],
  }));

  const goalView = state.goals.map((g) => {
    const pct = g.target > 0 ? Math.min(100, Math.round((g.saved / g.target) * 100)) : 0;
    return {
      id: g.id,
      name: g.name,
      kind: g.kind,
      pct,
      savedStr: m0(g.saved, currency),
      targetStr: m0(g.target, currency),
      remainStr: m0(Math.max(0, g.target - g.saved), currency),
      deadlineStr: dateStr(g.deadline),
      barColor: pct >= 100 ? POS : '#a37d2c',
    };
  });

  const debtMax = Math.max(...state.debts.map((d) => d.balance), 1);
  const debtView = state.debts.map((d) => ({
    id: d.id,
    name: d.name,
    balanceStr: m2(d.balance, currency),
    aprStr: d.apr + '%',
    minStr: m0(d.min, currency),
    pct: Math.round((d.balance / debtMax) * 100),
    shareStr: Math.round((d.balance / (debtTotal || 1)) * 100) + '%',
  }));

  const holdingView = state.holdings.map((h) => {
    const val = h.shares * h.price;
    const dc = h.price - h.prevClose;
    const dpct = (dc / h.prevClose) * 100;
    const tot = h.shares * (h.price - h.basis);
    return {
      ticker: h.ticker,
      name: h.name,
      shares: h.shares,
      priceStr: m2(h.price, currency),
      valueStr: m2(val, currency),
      dayStr: (dc >= 0 ? '▲ ' : '▼ ') + Math.abs(dpct).toFixed(2) + '%',
      dayColor: dc >= 0 ? POS : NEG,
      totStr: (tot >= 0 ? '+' : '−') + m0(Math.abs(tot), currency),
      totColor: tot >= 0 ? POS : NEG,
      spark: buildSpark(h.hist),
      sparkColor: dc >= 0 ? POS : NEG,
    };
  });
  const topHoldings = holdingView.slice(0, 3);

  return {
    income, expense, net,
    netStr: (net >= 0 ? '+' : '−') + m0(Math.abs(net), currency),
    netColor: net >= 0 ? POS : NEG,
    incomeStr: m0(income, currency),
    expenseStr: m0(expense, currency),

    investValue, investGain,
    investValue2: m2(investValue, currency),
    investGainStr: (investGain >= 0 ? '+' : '−') + m0(Math.abs(investGain), currency),
    investGainColor: investGain >= 0 ? POS : NEG,
    dayChangeStr: (dayChange >= 0 ? '+' : '−') + m2(Math.abs(dayChange), currency),
    dayChangeColor: dayChange >= 0 ? POS : NEG,
    dayPctStr: (dayChange >= 0 ? '▲ ' : '▼ ') + Math.abs((dayChange / dayBase) * 100).toFixed(2) + '%',

    debtTotal, debtCount: state.debts.length,
    debtTotalStr: m0(debtTotal, currency),

    netWorth, netWorthStr: m0(netWorth, currency),

    emgSavedStr: m0(emg.saved, currency),
    emgTargetStr: m0(emg.target, currency),
    emgPct: emg.target > 0 ? Math.min(100, Math.round((emg.saved / emg.target) * 100)) : 0,
    emgRemainStr: m0(Math.max(0, emg.target - emg.saved), currency),

    titheDueStr: m0(titheDue, currency),
    givenStr: m0(given, currency),
    givePct,

    storeEmgStr: m0(emg.saved, currency),
    storeInvestStr: m0(investValue, currency),
    storeGoalsStr: m0(goalsSaved, currency),
    barEmg: Math.round((emg.saved / assets) * 100),
    barInvest: Math.round((investValue / assets) * 100),
    barGoals: Math.round((goalsSaved / assets) * 100),

    txRecent, txAll, categoryView, goalView, debtView, holdingView, topHoldings,
  };
}
