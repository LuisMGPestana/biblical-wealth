import { useCallback, useEffect, useRef, useState } from 'react';
import { refreshHoldings } from './market';

const STORAGE_KEY = 'biblicalWealth';
const TICK_MS = 15000;

function makeTx(date, type, desc, category, amount) {
  return { id: Math.floor(Math.random() * 1e9), date, type, desc, category, amount };
}

function defaults() {
  return {
    currency: 'USD',
    transactions: [
      makeTx('2026-06-14', 'income', 'Salary', 'Income', 4200),
      makeTx('2026-06-13', 'expense', 'Tithe to church', 'Giving', 420),
      makeTx('2026-06-12', 'expense', 'Groceries', 'Food', 142.5),
      makeTx('2026-06-11', 'expense', 'Electric bill', 'Utilities', 88.2),
      makeTx('2026-06-10', 'income', 'Freelance design', 'Income', 650),
      makeTx('2026-06-09', 'expense', 'Fuel', 'Transport', 54.3),
      makeTx('2026-06-07', 'expense', 'Rent', 'Housing', 1350),
      makeTx('2026-06-05', 'expense', 'Offering to the poor', 'Giving', 60),
    ],
    emergency: { target: 15000, saved: 8400 },
    debts: [
      { id: 1, name: 'Student Loan', balance: 9200, apr: 4.5, min: 140 },
      { id: 2, name: 'Car Loan', balance: 6100, apr: 6.2, min: 210 },
      { id: 3, name: 'Credit Card', balance: 1850, apr: 19.9, min: 55 },
    ],
    goals: [
      { id: 11, name: 'House Deposit', target: 40000, saved: 12500, deadline: '2028-01-01', kind: 'House' },
      { id: 12, name: 'Holy Land Pilgrimage', target: 6000, saved: 2200, deadline: '2027-03-01', kind: 'Holiday' },
      { id: 13, name: 'New Car Fund', target: 18000, saved: 4100, deadline: '2027-09-01', kind: 'Vehicle' },
    ],
    holdings: [
      { ticker: 'VOO', name: 'S&P 500 Index', shares: 12, price: 498.2, basis: 430, prevClose: 495.1 },
      { ticker: 'AAPL', name: 'Apple Inc.', shares: 20, price: 214.5, basis: 180, prevClose: 213.0 },
      { ticker: 'MSFT', name: 'Microsoft', shares: 8, price: 452.3, basis: 390, prevClose: 450.0 },
      { ticker: 'BND', name: 'Total Bond Mkt', shares: 30, price: 72.8, basis: 75, prevClose: 72.9 },
      { ticker: 'GLD', name: 'Gold Trust', shares: 5, price: 218.4, basis: 190, prevClose: 217.5 },
    ].map((h) => ({ ...h, hist: [h.prevClose, h.price] })),
  };
}

function load() {
  try {
    const r = localStorage.getItem(STORAGE_KEY);
    return r ? JSON.parse(r) : null;
  } catch (e) {
    return null;
  }
}

export function useBudget({ liveTicker = true } = {}) {
  const [state, setState] = useState(() => ({ ...defaults(), ...(load() || {}) }));
  const stateRef = useRef(state);
  stateRef.current = state;

  const persist = useCallback(() => {
    try {
      const { transactions, emergency, debts, goals, holdings, currency } = stateRef.current;
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ transactions, emergency, debts, goals, holdings, currency }));
    } catch (e) {
      // ignore storage failures (private mode, quota, etc.)
    }
  }, []);

  useEffect(() => {
    if (!liveTicker) return;
    const timer = setInterval(async () => {
      const updated = await refreshHoldings(stateRef.current.holdings);
      setState((s) => ({ ...s, holdings: updated }));
      persist();
    }, TICK_MS);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [liveTicker]);

  const setCurrency = useCallback((currency) => {
    setState((s) => ({ ...s, currency }));
    setTimeout(persist, 0);
  }, [persist]);

  const addTx = useCallback((input) => {
    const amt = parseFloat(input.amount);
    if (!amt) return;
    const tx = {
      id: Date.now(),
      type: input.type || 'expense',
      desc: input.desc || '(untitled)',
      category: input.category || 'General',
      amount: Math.abs(amt),
      date: input.date || new Date().toISOString().slice(0, 10),
    };
    setState((s) => ({ ...s, transactions: [tx, ...s.transactions] }));
    setTimeout(persist, 0);
  }, [persist]);

  const deleteTx = useCallback((id) => {
    setState((s) => ({ ...s, transactions: s.transactions.filter((t) => t.id !== id) }));
    setTimeout(persist, 0);
  }, [persist]);

  const emgDeposit = useCallback((v) => {
    if (!v) return;
    setState((s) => ({ ...s, emergency: { ...s.emergency, saved: Math.round((s.emergency.saved + Math.abs(v)) * 100) / 100 } }));
    setTimeout(persist, 0);
  }, [persist]);

  const emgWithdraw = useCallback((v) => {
    if (!v) return;
    setState((s) => ({ ...s, emergency: { ...s.emergency, saved: Math.max(0, Math.round((s.emergency.saved - Math.abs(v)) * 100) / 100) } }));
    setTimeout(persist, 0);
  }, [persist]);

  const addGoal = useCallback((input) => {
    const target = parseFloat(input.target);
    if (!target) return;
    const g = {
      id: Date.now(),
      name: input.name || 'New Goal',
      target: Math.abs(target),
      saved: parseFloat(input.saved) || 0,
      deadline: input.deadline || '',
      kind: input.kind || 'Goal',
    };
    setState((s) => ({ ...s, goals: [...s.goals, g] }));
    setTimeout(persist, 0);
  }, [persist]);

  const deleteGoal = useCallback((id) => {
    setState((s) => ({ ...s, goals: s.goals.filter((g) => g.id !== id) }));
    setTimeout(persist, 0);
  }, [persist]);

  const contributeGoal = useCallback((id, v) => {
    setState((s) => ({ ...s, goals: s.goals.map((g) => (g.id === id ? { ...g, saved: Math.round((g.saved + v) * 100) / 100 } : g)) }));
    setTimeout(persist, 0);
  }, [persist]);

  const addDebt = useCallback((input) => {
    const bal = parseFloat(input.balance);
    if (!bal) return;
    const d = {
      id: Date.now(),
      name: input.name || 'New Debt',
      balance: Math.abs(bal),
      apr: parseFloat(input.apr) || 0,
      min: parseFloat(input.min) || 0,
    };
    setState((s) => ({ ...s, debts: [...s.debts, d] }));
    setTimeout(persist, 0);
  }, [persist]);

  const deleteDebt = useCallback((id) => {
    setState((s) => ({ ...s, debts: s.debts.filter((d) => d.id !== id) }));
    setTimeout(persist, 0);
  }, [persist]);

  const payDebt = useCallback((id, v) => {
    setState((s) => ({ ...s, debts: s.debts.map((d) => (d.id === id ? { ...d, balance: Math.max(0, Math.round((d.balance - v) * 100) / 100) } : d)) }));
    setTimeout(persist, 0);
  }, [persist]);

  return {
    state,
    setCurrency,
    addTx,
    deleteTx,
    emgDeposit,
    emgWithdraw,
    addGoal,
    deleteGoal,
    contributeGoal,
    addDebt,
    deleteDebt,
    payDebt,
  };
}
