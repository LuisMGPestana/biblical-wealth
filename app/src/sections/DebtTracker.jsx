import ScriptureBanner from '../components/ScriptureBanner';

export default function DebtTracker({ d, showVerses, onPay, onDelete, onAddDebt }) {
  const handlePay = (id) => (e) => {
    e.preventDefault();
    const v = parseFloat(e.target.elements.amt.value);
    if (!v) return;
    onPay(id, Math.abs(v));
    e.target.reset();
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const f = e.target.elements;
    onAddDebt({ name: f.name.value, balance: f.balance.value, apr: f.apr.value, min: f.min.value });
    e.target.reset();
  };

  return (
    <div>
      <div className="bw-eyebrow">Release</div>
      <h1 className="bw-h1">Debt Tracker</h1>
      <div className="bw-divider">
        <div className="seg" />
        <div className="diamond" />
        <div className="seg right" />
      </div>

      <ScriptureBanner
        show={showVerses}
        dropCap="O"
        text="we no man any thing, but to love one another: for he that loveth another hath fulfilled the law."
        citation="Romans 13:8"
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16, marginBottom: 22 }}>
        <div className="bw-card-dark" style={{ padding: '20px 24px' }}>
          <div className="bw-label-dark">Total owed</div>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 40, color: '#f6efda' }}>{d.debtTotalStr}</div>
        </div>
        <div className="bw-card" style={{ padding: '20px 24px' }}>
          <div className="bw-label">Obligations</div>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 40, color: '#2c2718' }}>{d.debtCount}</div>
          <div style={{ fontSize: 13, color: '#6b5f44', fontStyle: 'italic' }}>The borrower is servant to the lender.</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 22 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {d.debtView.map((deb) => (
            <div key={deb.id} className="bw-card" style={{ padding: '20px 22px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 21, color: '#2c2718' }}>{deb.name}</div>
                  <div style={{ fontSize: 13, color: '#8a7d60' }}>{deb.aprStr} APR &middot; min {deb.minStr}/mo &middot; {deb.shareStr} of total</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 24, color: '#a8553a' }}>{deb.balanceStr}</div>
                </div>
              </div>
              <div className="bw-bar-track" style={{ height: 9, marginBottom: 14 }}>
                <div className="bw-bar-fill" style={{ width: `${deb.pct}%`, background: 'linear-gradient(180deg,#c06a4c,#a8553a)' }} />
              </div>
              <form onSubmit={handlePay(deb.id)} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <input name="amt" type="number" step="0.01" placeholder="Payment amount" className="bw-input" style={{ flex: 1, fontSize: 14, padding: '8px 11px' }} />
                <button type="submit" className="bw-btn-primary" style={{ padding: '8px 16px', fontSize: 15 }}>Pay</button>
                <button type="button" onClick={() => onDelete(deb.id)} className="bw-btn-secondary" style={{ padding: '8px 13px', fontSize: 14, fontWeight: 400, fontFamily: "'EB Garamond',serif" }}>Settled</button>
              </form>
            </div>
          ))}
        </div>

        <div className="bw-card" style={{ padding: '22px 24px', alignSelf: 'flex-start' }}>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 22, color: '#2c2718', marginBottom: 16 }}>Add an obligation</div>
          <form onSubmit={handleAdd}>
            <input name="name" type="text" placeholder="Name (e.g. Car loan)" className="bw-input" style={{ marginBottom: 10 }} />
            <input name="balance" type="number" step="0.01" placeholder="Balance" className="bw-input" style={{ marginBottom: 10 }} />
            <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
              <input name="apr" type="number" step="0.1" placeholder="APR %" className="bw-input" style={{ flex: 1 }} />
              <input name="min" type="number" step="1" placeholder="Min/mo" className="bw-input" style={{ flex: 1 }} />
            </div>
            <button type="submit" className="bw-btn-primary" style={{ width: '100%' }}>Record obligation</button>
          </form>
        </div>
      </div>
    </div>
  );
}
