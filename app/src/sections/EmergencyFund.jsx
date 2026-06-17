import { useRef } from 'react';
import ScriptureBanner from '../components/ScriptureBanner';

export default function EmergencyFund({ d, showVerses, onDeposit, onWithdraw }) {
  const amtRef = useRef(null);

  const handleDeposit = (e) => {
    e.preventDefault();
    const v = parseFloat(amtRef.current.value);
    if (!v) return;
    onDeposit(v);
    amtRef.current.value = '';
  };

  const handleWithdraw = () => {
    const v = parseFloat(amtRef.current.value);
    if (!v) return;
    onWithdraw(v);
    amtRef.current.value = '';
  };

  return (
    <div>
      <div className="bw-eyebrow">Provision</div>
      <h1 className="bw-h1">Emergency Refuge</h1>
      <div className="bw-divider">
        <div className="seg" />
        <div className="diamond" />
        <div className="seg right" />
      </div>

      <ScriptureBanner
        show={showVerses}
        dropCap="T"
        text="here is treasure to be desired and oil in the dwelling of the wise; but a foolish man spendeth it up."
        citation="Proverbs 21:20"
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 22 }}>
        <div className="bw-card" style={{ padding: 26, textAlign: 'center' }}>
          <div className="bw-label">Gathered into the refuge</div>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 54, color: '#2c2718', lineHeight: 1.1, margin: '6px 0 2px' }}>{d.emgSavedStr}</div>
          <div style={{ fontSize: 15, color: '#6b5f44', marginBottom: 22 }}>of {d.emgTargetStr} target &middot; {d.emgRemainStr} remaining</div>
          <div style={{ maxWidth: 230, margin: '0 auto 18px', height: 160, border: '2px solid #a37d2c', borderTop: 'none', borderRadius: '0 0 22px 22px', position: 'relative', overflow: 'hidden', background: '#f3ead0' }}>
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: `${d.emgPct}%`, background: 'linear-gradient(180deg,#9aa35a,#6f7040)' }} />
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 30, color: '#2c2718', textShadow: '0 1px 0 rgba(246,239,218,.6)' }}>{d.emgPct}%</div>
          </div>
          <div style={{ fontSize: 13, color: '#8a7d60', fontStyle: 'italic' }}>A wise vessel, kept full against the day of trouble.</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div className="bw-card" style={{ padding: '22px 24px' }}>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 22, color: '#2c2718', marginBottom: 14 }}>Add to the refuge</div>
            <form onSubmit={handleDeposit}>
              <label style={{ fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', color: '#8a7d60', display: 'block', marginBottom: 5 }}>Amount</label>
              <input ref={amtRef} name="amt" type="number" step="0.01" placeholder="0.00" className="bw-input" style={{ fontSize: 16, padding: '10px 12px', marginBottom: 14 }} />
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="submit" className="bw-btn-primary" style={{ flex: 1 }}>Deposit</button>
                <button type="button" onClick={handleWithdraw} className="bw-btn-secondary" style={{ flex: 1 }}>Withdraw</button>
              </div>
            </form>
          </div>
          <div style={{ background: '#f1e6c9', border: '1px solid #cbb377', padding: '20px 22px' }}>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 19, color: '#2c2718', marginBottom: 8 }}>The counsel of the ant</div>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: '#4a4126', fontStyle: 'italic' }}>
              &ldquo;Go to the ant&hellip; which provideth her meat in the summer, and gathereth her food in the harvest.&rdquo;{' '}
              <span style={{ fontStyle: 'normal', color: '#a37d2c' }}>— Proverbs 6:6–8.</span> A common counsel is to keep three to six months of expenses in refuge.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
