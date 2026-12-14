const LINKS = [
  { id: 'focus', label: 'Focus' },
  { id: 'tasks', label: 'Tasks' },
  { id: 'week', label: 'Week review' },
  { id: 'settings', label: 'Settings' },
];

export default function Sidebar({ streak, view, onView }) {
  return (
    <nav className="sidebar" aria-label="Main">
      <div className="brand">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path d="M3 17c3-4 6-4 9 0s6 4 9 0 4-3 4-3" stroke="#F2A541" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M3 11c3-4 6-4 9 0s6 4 9 0" stroke="#5CC8B8" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <span>Tide</span>
      </div>

      <div className="nav-links">
        {LINKS.map((link) => (
          <button
            key={link.id}
            type="button"
            className={`nav-link${view === link.id ? ' active' : ''}`}
            onClick={() => onView(link.id)}
            aria-current={view === link.id ? 'page' : undefined}
          >
            {link.label}
          </button>
        ))}
      </div>

      <div className="streak-card">
        <div className="muted small">Focus streak</div>
        <div className="streak-value">{streak} days</div>
        <div className="muted small">2 sessions keeps it alive</div>
      </div>
    </nav>
  );
}
