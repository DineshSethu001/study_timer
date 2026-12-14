import { MODES, ENERGY_LEVELS } from '../constants.js';
import { formatClock } from '../utils.js';

const RING_RADIUS = 150;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS; // ~942.48

export default function TimerPanel({
  timer,
  energy,
  settings,
  taskTitle,
  onMode,
  onEnergy,
  onToggle,
  onReset,
  onDrift,
  drifts,
  sound,
  onToggleSound,
  draft,
  onDraft,
  parked,
  onPark,
  onUnpark,
}) {
  const progress = timer.total ? 1 - timer.remaining / timer.total : 0;
  const offset = RING_CIRCUMFERENCE * (1 - progress);
  const isBreak = timer.mode === 'break';

  const modeLabel =
    timer.mode === 'break' ? 'Break — step away' : timer.mode === 'task' ? 'Task sprint' : 'Deep study';

  return (
    <section className="timer-panel">
      <div className="timer-header">
        <div>
          <div className="eyebrow">Focus</div>
          <h1 className="page-title">Ride one wave at a time</h1>
        </div>
        <div className="segmented" role="group" aria-label="Session type">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`segment${timer.mode === m.id ? (m.id === 'break' ? ' on-break' : ' on') : ''}`}
              onClick={() => onMode(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="energy-row">
        <span className="muted small">How's your energy?</span>
        {ENERGY_LEVELS.map((level) => (
          <button
            key={level.id}
            type="button"
            className={`energy-chip${energy === level.id ? ' selected' : ''}`}
            onClick={() => onEnergy(level.id)}
          >
            {level.label} · {settings.lengths[level.id]}m
          </button>
        ))}
      </div>

      <div className="ring-wrap">
        <svg width="300" height="300" viewBox="0 0 300 300" role="img" aria-label="Session progress">
          <circle cx="150" cy="150" r={RING_RADIUS} fill="none" stroke="#232733" strokeWidth="16" />
          <circle
            cx="150"
            cy="150"
            r={RING_RADIUS}
            fill="none"
            stroke={isBreak ? '#5CC8B8' : '#F2A541'}
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={offset}
            transform="rotate(-90 150 150)"
            style={{ transition: 'stroke-dashoffset 0.9s linear' }}
          />
        </svg>
        <div className="ring-center">
          <div className="eyebrow">{modeLabel}</div>
          <div className="clock">{formatClock(timer.remaining)}</div>
          <div className="task-caption">{taskTitle}</div>
        </div>
      </div>

      <div className="controls">
        <button type="button" className="btn-ghost" onClick={onReset}>
          Reset
        </button>
        <button type="button" className="btn-primary" onClick={onToggle}>
          {timer.running ? 'Pause' : 'Start wave'}
        </button>
        <button type="button" className="btn-ghost" onClick={onDrift}>
          I drifted · {drifts}
        </button>
        <button type="button" className="btn-ghost" onClick={onToggleSound}>
          {sound ? 'Sound on' : 'Sound off'}
        </button>
      </div>

      <div className="parking">
        <label htmlFor="park" className="muted small">
          Thought parking lot — jot it, don't switch tabs
        </label>
        <div className="park-row">
          <input
            id="park"
            type="text"
            value={draft}
            onChange={(e) => onDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onPark()}
            placeholder="e.g. check that email later"
          />
          <button type="button" className="btn-teal" onClick={onPark}>
            Park
          </button>
        </div>
        <div className="chips">
          {parked.map((text, i) => (
            <button key={`${text}-${i}`} type="button" className="chip" onClick={() => onUnpark(i)} title="Remove">
              {text} ×
            </button>
          ))}
        </div>
      </div>

      <p className="shortcuts">Shortcuts: Space start/pause · R reset · D drift</p>
    </section>
  );
}
