import ScriptureBanner from '../components/ScriptureBanner';

const GOAL_KINDS = ['House', 'Holiday', 'Vehicle', 'Giving', 'Family', 'Goal'];

export default function Goals({ d, showVerses, onContribute, onDelete, onAddGoal }) {
  const handleContribute = (id) => (e) => {
    e.preventDefault();
    const v = parseFloat(e.target.elements.amt.value);
    if (!v) return;
    onContribute(id, Math.abs(v));
    e.target.reset();
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const f = e.target.elements;
    onAddGoal({ name: f.name.value, kind: f.kind.value, target: f.target.value, saved: f.saved.value, deadline: f.deadline.value });
    e.target.reset();
  };

  return (
    <div>
      <div className="bw-eyebrow">The Plans</div>
      <h1 className="bw-h1">Goals &amp; Vows</h1>
      <div className="bw-divider">
        <div className="seg" />
        <div className="diamond" />
        <div className="seg right" />
      </div>

      <ScriptureBanner
        show={showVerses}
        dropCap="F"
        text="or which of you, intending to build a tower, sitteth not down first, and counteth the cost, whether he have sufficient to finish it?"
        citation="Luke 14:28"
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 18, marginBottom: 22 }}>
        {d.goalView.map((g) => (
          <div key={g.id} className="bw-card" style={{ padding: '22px 24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
              <div>
                <div style={{ fontSize: 10.5, letterSpacing: 1.8, textTransform: 'uppercase', color: '#a37d2c' }}>{g.kind}</div>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 23, color: '#2c2718' }}>{g.name}</div>
              </div>
              <button className="bw-delete-btn" onClick={() => onDelete(g.id)}>&times;</button>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, margin: '6px 0 12px' }}>
              <span style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 30, color: '#2c2718' }}>{g.savedStr}</span>
              <span style={{ fontSize: 14, color: '#8a7d60' }}>of {g.targetStr}</span>
            </div>
            <div className="bw-bar-track" style={{ marginBottom: 8 }}>
              <div className="bw-bar-fill" style={{ width: `${g.pct}%`, background: g.barColor }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#6b5f44', marginBottom: 14 }}>
              <span>{g.pct}% gathered &middot; {g.remainStr} to go</span>
              <span>by {g.deadlineStr}</span>
            </div>
            <form onSubmit={handleContribute(g.id)} style={{ display: 'flex', gap: 10 }}>
              <input name="amt" type="number" step="0.01" placeholder="Add to goal" className="bw-input" style={{ flex: 1, fontSize: 14, padding: '8px 11px' }} />
              <button type="submit" className="bw-btn-primary" style={{ padding: '8px 18px', fontSize: 15 }}>Gather</button>
            </form>
          </div>
        ))}
      </div>

      <div style={{ background: '#f1e6c9', border: '1px solid #cbb377', padding: '22px 24px', boxShadow: '0 2px 6px rgba(60,45,15,.08)' }}>
        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 22, color: '#2c2718', marginBottom: 16 }}>Set a new goal or vow</div>
        <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr auto', gap: 10, alignItems: 'center' }}>
          <input name="name" type="text" placeholder="Goal name (e.g. House deposit)" className="bw-input" />
          <select name="kind" className="bw-select">
            {GOAL_KINDS.map((k) => <option key={k}>{k}</option>)}
          </select>
          <input name="target" type="number" step="0.01" placeholder="Target" className="bw-input" />
          <input name="saved" type="number" step="0.01" placeholder="Saved" className="bw-input" />
          <input name="deadline" type="date" className="bw-input" style={{ fontSize: 14, padding: '9px 10px' }} />
          <button type="submit" className="bw-btn-primary" style={{ gridColumn: '1/-1', marginTop: 4 }}>Establish goal</button>
        </form>
      </div>
    </div>
  );
}
