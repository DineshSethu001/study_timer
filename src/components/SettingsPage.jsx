import { ENERGY_LEVELS } from '../constants.js';

const clamp = (value, min, max) => Math.min(max, Math.max(min, Math.round(Number(value)) || min));

export default function SettingsPage({ settings, onChange, onResetAll }) {
  const setLength = (id, value) =>
    onChange({ ...settings, lengths: { ...settings.lengths, [id]: clamp(value, 5, 120) } });

  const confirmReset = () => {
    if (window.confirm('Reset all Tide data in this browser? This clears tasks, the log and stats.')) {
      onResetAll();
    }
  };

  return (
    <div className="page narrow">
      <h1 className="page-title">Settings</h1>

      <section className="card settings-group">
        <h2 className="section-title">Study wave lengths</h2>
        <p className="muted small">Used when you pick Low, Steady or Sharp on the Focus screen.</p>
        {ENERGY_LEVELS.map((level) => (
          <label key={level.id} className="setting-row">
            <span>{level.label}</span>
            <span className="num-wrap">
              <input
                type="number"
                min="5"
                max="120"
                value={settings.lengths[level.id]}
                onChange={(e) => setLength(level.id, e.target.value)}
                className="num"
              />
              min
            </span>
          </label>
        ))}
      </section>

      <section className="card settings-group">
        <h2 className="section-title">Other phases</h2>
        <label className="setting-row">
          <span>Task sprint</span>
          <span className="num-wrap">
            <input
              type="number"
              min="5"
              max="90"
              value={settings.taskMinutes}
              onChange={(e) => onChange({ ...settings, taskMinutes: clamp(e.target.value, 5, 90) })}
              className="num"
            />
            min
          </span>
        </label>
        <label className="setting-row">
          <span>Break</span>
          <span className="num-wrap">
            <input
              type="number"
              min="1"
              max="30"
              value={settings.breakMinutes}
              onChange={(e) => onChange({ ...settings, breakMinutes: clamp(e.target.value, 1, 30) })}
              className="num"
            />
            min
          </span>
        </label>
      </section>

      <section className="card settings-group">
        <h2 className="section-title">Sound</h2>
        <label className="setting-row">
          <span>Play chimes when a wave or break ends</span>
          <input
            type="checkbox"
            checked={settings.sound}
            onChange={(e) => onChange({ ...settings, sound: e.target.checked })}
          />
        </label>
      </section>

      <section className="card settings-group">
        <h2 className="section-title">Data</h2>
        <p className="muted small">Clears tasks, the session log, stats and settings stored in this browser.</p>
        <div>
          <button type="button" className="btn-danger" onClick={confirmReset}>
            Reset everything
          </button>
        </div>
      </section>
    </div>
  );
}
