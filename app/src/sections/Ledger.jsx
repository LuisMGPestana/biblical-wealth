import ScriptureBanner from '../components/ScriptureBanner';

const CATEGORIES = ['General', 'Income', 'Giving', 'Food', 'Housing', 'Utilities', 'Transport', 'Health'];

export default function Ledger({ d, showVerses, onAddTx, onDeleteTx }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const f = e.target.elements;
    onAddTx({
      type: f.type.value,
      desc: f.desc.value,
      category: f.category.value,
      amount: f.amount.value,
      date: f.date.value,
    });
    e.target.reset();
  };

  return (
    <div>
      <div className="bw-eyebrow">The Ledger</div>
      <h1 className="bw-h1">Income &amp; Expense</h1>
      <div className="bw-divider">
        <div className="seg" />
        <div className="diamond" />
        <div className="seg right" />
      </div>

      <ScriptureBanner
        show={showVerses}
        dropCap="H"
        text="e that is faithful in that which is least is faithful also in much: and he that is unjust in the least is unjust also in much."
        citation="Luke 16:10"
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 22 }}>
        <div className="bw-card" style={{ padding: '16px 18px' }}>
          <div className="bw-label">Income</div>
          <div className="bw-stat" style={{ color: '#6f7040' }}>{d.incomeStr}</div>
        </div>
        <div className="bw-card" style={{ padding: '16px 18px' }}>
          <div className="bw-label">Expense</div>
          <div className="bw-stat" style={{ color: '#a8553a' }}>{d.expenseStr}</div>
        </div>
        <div className="bw-card" style={{ padding: '16px 18px' }}>
          <div className="bw-label">Net</div>
          <div className="bw-stat" style={{ color: d.netColor }}>{d.netStr}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.7fr', gap: 22 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div className="bw-card" style={{ padding: '22px 24px' }}>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 22, color: '#2c2718', marginBottom: 16 }}>Record an entry</div>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
                <label style={{ flex: 1, cursor: 'pointer' }}><input type="radio" name="type" value="income" style={{ marginRight: 6 }} />Income</label>
                <label style={{ flex: 1, cursor: 'pointer' }}><input type="radio" name="type" value="expense" defaultChecked style={{ marginRight: 6 }} />Expense</label>
              </div>
              <input name="desc" type="text" placeholder="Description" className="bw-input" style={{ marginBottom: 10 }} />
              <select name="category" className="bw-select" style={{ marginBottom: 10 }}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
              <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
                <input name="amount" type="number" step="0.01" placeholder="Amount" className="bw-input" style={{ flex: 1 }} />
                <input name="date" type="date" className="bw-input" style={{ flex: 1, padding: '9px 10px' }} />
              </div>
              <button type="submit" className="bw-btn-primary" style={{ width: '100%' }}>Inscribe entry</button>
            </form>
          </div>
          <div className="bw-card" style={{ padding: '22px 24px' }}>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 20, color: '#2c2718', marginBottom: 14 }}>Where it goes</div>
            {d.categoryView.map((c) => (
              <div key={c.name} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, marginBottom: 4 }}>
                  <span style={{ color: '#2c2718' }}>{c.name}</span>
                  <span style={{ color: '#8a7d60' }}>{c.valStr}</span>
                </div>
                <div className="bw-bar-track" style={{ height: 8 }}>
                  <div className="bw-bar-fill" style={{ width: `${c.pct}%`, background: c.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bw-card" style={{ overflow: 'hidden' }}>
          <div style={{ display: 'flex', padding: '14px 22px', background: '#ebdfbe', borderBottom: '1px solid #cbb377', fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', color: '#8a7d60' }}>
            <div style={{ flex: 1 }}>Entry</div>
            <div style={{ width: 110 }}>Category</div>
            <div style={{ width: 80 }}>Date</div>
            <div style={{ width: 110, textAlign: 'right' }}>Amount</div>
            <div style={{ width: 30 }} />
          </div>
          <div style={{ maxHeight: 520, overflowY: 'auto' }}>
            {d.txAll.map((t) => (
              <div key={t.id} style={{ display: 'flex', alignItems: 'center', padding: '12px 22px', borderBottom: '1px solid #e3d6b4' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 7, height: 7, borderRadius: '50%', background: t.dot, flexShrink: 0 }} />
                    <span style={{ fontSize: 15, color: '#2c2718', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.desc}</span>
                  </div>
                </div>
                <div style={{ width: 110, fontSize: 13, color: '#8a7d60' }}>{t.category}</div>
                <div style={{ width: 80, fontSize: 13, color: '#8a7d60' }}>{t.dateStr}</div>
                <div style={{ width: 110, textAlign: 'right', fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 17, color: t.color }}>{t.amountStr}</div>
                <div style={{ width: 30, textAlign: 'right' }}>
                  <button className="bw-delete-btn" onClick={() => onDeleteTx(t.id)}>&times;</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
