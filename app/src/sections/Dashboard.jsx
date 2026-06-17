import ScriptureBanner from '../components/ScriptureBanner';

export default function Dashboard({ d, showVerses, tithePercent, onNavigate }) {
  return (
    <div>
      <div className="bw-eyebrow">The Storehouse</div>
      <h1 className="bw-h1">A Faithful Overview</h1>
      <div className="bw-divider">
        <div className="seg" />
        <div className="diamond" />
        <div className="seg right" />
      </div>

      <ScriptureBanner
        show={showVerses}
        dropCap="H"
        text="onour the LORD with thy substance, and with the firstfruits of all thine increase: so shall thy barns be filled with plenty."
        citation="Proverbs 3:9–10"
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 22 }}>
        <div className="bw-card" style={{ padding: '16px 18px' }}>
          <div className="bw-label">Net Worth</div>
          <div className="bw-stat">{d.netWorthStr}</div>
          <div className="bw-stat-sub">Your storehouse</div>
        </div>
        <div className="bw-card" style={{ padding: '16px 18px' }}>
          <div className="bw-label">This Month</div>
          <div className="bw-stat" style={{ color: d.netColor }}>{d.netStr}</div>
          <div className="bw-stat-sub">Income less expense</div>
        </div>
        <div className="bw-card" style={{ padding: '16px 18px' }}>
          <div className="bw-label">Emergency Fund</div>
          <div className="bw-stat">{d.emgSavedStr}</div>
          <div className="bw-stat-sub">{d.emgPct}% of refuge</div>
        </div>
        <div className="bw-card" style={{ padding: '16px 18px' }}>
          <div className="bw-label">Total Debt</div>
          <div className="bw-stat" style={{ color: '#a8553a' }}>{d.debtTotalStr}</div>
          <div className="bw-stat-sub">{d.debtCount} obligations</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 22 }}>
        {/* LEFT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div className="bw-card" style={{ padding: '22px 24px' }}>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 23, color: '#2c2718', marginBottom: 4 }}>Allocation of the Storehouse</div>
            <div style={{ fontSize: 13.5, color: '#6b5f44', marginBottom: 18, fontStyle: 'italic' }}>&ldquo;She bringeth her food from afar.&rdquo; — how your provision is gathered</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <AllocRow label="Emergency Refuge" value={d.storeEmgStr} pct={d.barEmg} color="#6f7040" />
              <AllocRow label="Investments" value={d.storeInvestStr} pct={d.barInvest} color="#a37d2c" />
              <AllocRow label="Goals & Vows" value={d.storeGoalsStr} pct={d.barGoals} color="#9c6b35" />
            </div>
          </div>

          <div className="bw-card" style={{ padding: '22px 24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 23, color: '#2c2718' }}>The Ledger, of late</div>
              <button className="bw-link-btn" onClick={() => onNavigate('log')}>View all &rsaquo;</button>
            </div>
            {d.txRecent.map((t) => (
              <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '9px 0', borderBottom: '1px solid #e3d6b4' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', flexShrink: 0, background: t.dot }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 15, color: '#2c2718', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.desc}</div>
                  <div style={{ fontSize: 12, color: '#8a7d60' }}>{t.category} &middot; {t.dateStr}</div>
                </div>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 17, color: t.color }}>{t.amountStr}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div className="bw-card-dark" style={{ padding: '20px 22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <div className="bw-label-dark">The Talents</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10.5, letterSpacing: 1.5, textTransform: 'uppercase', color: '#cbb377' }}>
                <span className="bw-live-dot" style={{ background: '#8fbf6f' }} />Live
              </div>
            </div>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 34, color: '#f6efda' }}>{d.investValue2}</div>
            <div style={{ fontSize: 14, color: d.dayChangeColor, marginTop: 2 }}>{d.dayChangeStr} today &middot; {d.dayPctStr}</div>
            <div style={{ height: 1, background: '#5a4f2a', margin: '14px 0' }} />
            {d.topHoldings.map((h) => (
              <div key={h.ticker} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0' }}>
                <div style={{ width: 46, fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 15, color: '#f1e6c9' }}>{h.ticker}</div>
                <svg viewBox="0 0 120 28" preserveAspectRatio="none" style={{ flex: 1, height: 26, display: 'block' }}>
                  <polyline points={h.spark} fill="none" stroke={h.sparkColor} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                </svg>
                <div style={{ width: 64, textAlign: 'right', fontSize: 13.5, color: h.dayColor }}>{h.dayStr}</div>
              </div>
            ))}
          </div>

          <div className="bw-card" style={{ padding: '20px 22px' }}>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 22, color: '#2c2718', marginBottom: 3 }}>Tithe &amp; Giving</div>
            <div style={{ fontSize: 13, color: '#6b5f44', fontStyle: 'italic', marginBottom: 14 }}>The firstfruits, set apart — {tithePercent}%</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 6 }}>
              <span style={{ color: '#4a4126' }}>Given {d.givenStr}</span>
              <span style={{ color: '#8a7d60' }}>of {d.titheDueStr} due</span>
            </div>
            <div className="bw-bar-track" style={{ height: 12 }}>
              <div className="bw-bar-fill" style={{ width: `${d.givePct}%`, background: 'linear-gradient(180deg,#b8923a,#9a7526)' }} />
            </div>
          </div>

          <div className="bw-card" style={{ padding: '20px 22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 22, color: '#2c2718' }}>Goals in Progress</div>
              <button className="bw-link-btn" onClick={() => onNavigate('goals')}>More &rsaquo;</button>
            </div>
            {d.goalView.slice(0, 3).map((g) => (
              <div key={g.id} style={{ marginBottom: 13 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 5 }}>
                  <span style={{ color: '#2c2718' }}>{g.name}</span>
                  <span style={{ color: '#8a7d60' }}>{g.pct}%</span>
                </div>
                <div className="bw-bar-track" style={{ height: 9 }}>
                  <div className="bw-bar-fill" style={{ width: `${g.pct}%`, background: g.barColor }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AllocRow({ label, value, pct, color }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 5 }}>
        <span style={{ color: '#4a4126' }}>{label}</span>
        <span style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, color: '#2c2718' }}>{value}</span>
      </div>
      <div className="bw-bar-track">
        <div className="bw-bar-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}
