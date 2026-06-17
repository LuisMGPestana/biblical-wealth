const NAV_ITEMS = [
  { key: 'dashboard', label: 'The Storehouse', sub: 'Overview' },
  { key: 'emergency', label: 'Emergency Fund', sub: 'Provision' },
  { key: 'log', label: 'Income & Expense', sub: 'The Ledger' },
  { key: 'invest', label: 'Investments', sub: 'The Talents' },
  { key: 'debt', label: 'Debt Tracker', sub: 'Release' },
  { key: 'goals', label: 'Goals & Vows', sub: 'The Plans' },
];

export default function Sidebar({ active, onNavigate }) {
  return (
    <aside className="bw-sidebar">
      <div className="bw-sidebar-header">
        <div className="bw-ornament">
          <div className="line" />
          <div className="diamond" />
          <div className="line" />
        </div>
        <div className="bw-title">Biblical Wealth</div>
        <div className="bw-subtitle">Stewardship &amp; Wisdom</div>
      </div>
      <nav className="bw-nav">
        {NAV_ITEMS.map((n) => (
          <button
            key={n.key}
            className={`bw-nav-item${active === n.key ? ' active' : ''}`}
            onClick={() => onNavigate(n.key)}
          >
            <span className="bw-nav-label">{n.label}</span>
            <span className="bw-nav-sub">{n.sub}</span>
          </button>
        ))}
      </nav>
      <div className="bw-sidebar-footer">
        <div className="diamond" />
        <p className="bw-sidebar-quote">&ldquo;The blessing of the LORD, it maketh rich.&rdquo;</p>
        <div className="bw-sidebar-cite">Proverbs 10:22</div>
      </div>
    </aside>
  );
}

export { NAV_ITEMS };
