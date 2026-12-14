export default function Stats({ stats }) {
  const items = [
    { value: stats.focusMin, label: 'focus min' },
    { value: stats.sessionsDone, label: 'waves' },
    { value: stats.drifts, label: 'drifts' },
  ];

  return (
    <div className="stats-grid">
      {items.map((item) => (
        <div key={item.label} className="stat-card">
          <div className="stat-value">{item.value}</div>
          <div className="muted tiny">{item.label}</div>
        </div>
      ))}
    </div>
  );
}
