import { lastDays } from '../utils.js';
import SessionLog from './SessionLog.jsx';

export default function WeekReview({ daily, log, onUpdateLog, onDeleteLog }) {
  const days = lastDays(7).map((d) => ({
    ...d,
    minutes: daily[d.key]?.minutes ?? 0,
    waves: daily[d.key]?.waves ?? 0,
  }));

  const tallest = Math.max(60, ...days.map((d) => d.minutes));
  const totalMinutes = days.reduce((sum, d) => sum + d.minutes, 0);
  const totalWaves = days.reduce((sum, d) => sum + d.waves, 0);
  const activeDays = days.filter((d) => d.minutes > 0).length;

  return (
    <div className="page">
      <h1 className="page-title">Week review</h1>

      <div className="week-summary">
        <div className="stat-card">
          <div className="stat-value">
            {Math.floor(totalMinutes / 60)}h {totalMinutes % 60}m
          </div>
          <div className="muted tiny">focus this week</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{totalWaves}</div>
          <div className="muted tiny">waves</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{activeDays}/7</div>
          <div className="muted tiny">active days</div>
        </div>
      </div>

      <div className="card bars" role="img" aria-label="Focus minutes per day, last 7 days">
        {days.map((d) => (
          <div key={d.key} className="bar-col">
            <div className="bar-value">{d.minutes}m</div>
            <div className="bar-track">
              <div className="bar-fill" style={{ height: `${(d.minutes / tallest) * 100}%` }} />
            </div>
            <div className="muted small">{d.label}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <SessionLog log={log} onUpdate={onUpdateLog} onDelete={onDeleteLog} />
      </div>
    </div>
  );
}
