import ScriptureBanner from '../components/ScriptureBanner';
import { HAS_LIVE_MARKET } from '../lib/market';

export default function Investments({ d, showVerses }) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
        <div className="bw-eyebrow" style={{ marginBottom: 0 }}>The Talents</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10.5, letterSpacing: 1.5, textTransform: 'uppercase', color: '#6f7040' }}>
          <span className="bw-live-dot" style={{ background: '#6f7040' }} />Live market
        </div>
      </div>
      <h1 className="bw-h1">Investments</h1>
      <div className="bw-divider">
        <div className="seg" />
        <div className="diamond" />
        <div className="seg right" />
      </div>

      <ScriptureBanner
        show={showVerses}
        dropCap="W"
        text="ell done, thou good and faithful servant: thou hast been faithful over a few things, I will make thee ruler over many things."
        citation="Matthew 25:21"
      />

      <div className="bw-card-dark" style={{ padding: '24px 26px', marginBottom: 22, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
        <div>
          <div className="bw-label-dark">Portfolio value</div>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 38, color: '#f6efda' }}>{d.investValue2}</div>
        </div>
        <div>
          <div className="bw-label-dark">Today</div>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 38, color: d.dayChangeColor }}>{d.dayChangeStr}</div>
          <div style={{ fontSize: 13, color: d.dayChangeColor }}>{d.dayPctStr}</div>
        </div>
        <div>
          <div className="bw-label-dark">Total gain</div>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 38, color: d.investGainColor }}>{d.investGainStr}</div>
        </div>
      </div>

      <div className="bw-card" style={{ overflow: 'hidden' }}>
        <div style={{ display: 'flex', padding: '14px 24px', background: '#ebdfbe', borderBottom: '1px solid #cbb377', fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', color: '#8a7d60' }}>
          <div style={{ width: 200 }}>Holding</div>
          <div style={{ flex: 1 }}>Trend</div>
          <div style={{ width: 90, textAlign: 'right' }}>Price</div>
          <div style={{ width: 80, textAlign: 'right' }}>Today</div>
          <div style={{ width: 110, textAlign: 'right' }}>Value</div>
          <div style={{ width: 90, textAlign: 'right' }}>Gain</div>
        </div>
        {d.holdingView.map((h) => (
          <div key={h.ticker} style={{ display: 'flex', alignItems: 'center', padding: '14px 24px', borderBottom: '1px solid #e3d6b4' }}>
            <div style={{ width: 200 }}>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 18, color: '#2c2718' }}>{h.ticker}</div>
              <div style={{ fontSize: 12.5, color: '#8a7d60' }}>{h.name} &middot; {h.shares} sh</div>
            </div>
            <div style={{ flex: 1, paddingRight: 16 }}>
              <svg viewBox="0 0 120 30" preserveAspectRatio="none" style={{ width: '100%', height: 30, display: 'block' }}>
                <polyline points={h.spark} fill="none" stroke={h.sparkColor} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
            <div style={{ width: 90, textAlign: 'right', fontSize: 15, color: '#2c2718' }}>{h.priceStr}</div>
            <div style={{ width: 80, textAlign: 'right', fontSize: 14, color: h.dayColor }}>{h.dayStr}</div>
            <div style={{ width: 110, textAlign: 'right', fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 17, color: '#2c2718' }}>{h.valueStr}</div>
            <div style={{ width: 90, textAlign: 'right', fontSize: 14, color: h.totColor }}>{h.totStr}</div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 12.5, color: '#8a7d60', fontStyle: 'italic', marginTop: 12, textAlign: 'center' }}>
        {HAS_LIVE_MARKET
          ? 'Prices update from a live market feed.'
          : 'Prices shown are simulated for preview — add a Finnhub API key to wire a live feed.'}
      </div>
    </div>
  );
}
