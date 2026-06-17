import { useState } from 'react';
import Sidebar from './components/Sidebar';
import CurrencySelector from './components/CurrencySelector';
import Dashboard from './sections/Dashboard';
import EmergencyFund from './sections/EmergencyFund';
import Ledger from './sections/Ledger';
import Investments from './sections/Investments';
import DebtTracker from './sections/DebtTracker';
import Goals from './sections/Goals';
import { useBudget } from './lib/useBudget';
import { deriveBudget } from './lib/selectors';

const SHOW_VERSES = true;
const TITHE_PERCENT = 10;

function App() {
  const [active, setActive] = useState('dashboard');
  const budget = useBudget({ liveTicker: true });
  const d = deriveBudget(budget.state, budget.state.currency, TITHE_PERCENT);

  return (
    <div className="bw-app">
      <Sidebar active={active} onNavigate={setActive} />
      <main className="bw-main">
        <div className="bw-content">
          <CurrencySelector currency={budget.state.currency} onChange={budget.setCurrency} />

          {active === 'dashboard' && (
            <Dashboard d={d} showVerses={SHOW_VERSES} tithePercent={TITHE_PERCENT} onNavigate={setActive} />
          )}
          {active === 'emergency' && (
            <EmergencyFund d={d} showVerses={SHOW_VERSES} onDeposit={budget.emgDeposit} onWithdraw={budget.emgWithdraw} />
          )}
          {active === 'log' && (
            <Ledger d={d} showVerses={SHOW_VERSES} onAddTx={budget.addTx} onDeleteTx={budget.deleteTx} />
          )}
          {active === 'invest' && (
            <Investments d={d} showVerses={SHOW_VERSES} />
          )}
          {active === 'debt' && (
            <DebtTracker d={d} showVerses={SHOW_VERSES} onPay={budget.payDebt} onDelete={budget.deleteDebt} onAddDebt={budget.addDebt} />
          )}
          {active === 'goals' && (
            <Goals d={d} showVerses={SHOW_VERSES} onContribute={budget.contributeGoal} onDelete={budget.deleteGoal} onAddGoal={budget.addGoal} />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
