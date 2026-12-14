import { useState } from 'react';
import { clampNeed } from '../utils.js';

export default function TasksPage({ tasks, selected, onPick, onAdd, onUpdate, onDelete, onResetTask }) {
  const [title, setTitle] = useState('');
  const [kind, setKind] = useState('Study');
  const [need, setNeed] = useState(2);

  const add = () => {
    const text = title.trim();
    if (!text) return;
    onAdd({ title: text, kind, need: clampNeed(need) });
    setTitle('');
  };

  return (
    <div className="page">
      <h1 className="page-title">Tasks</h1>
      <p className="muted small">
        Each task needs a number of focus waves. Pick one to make it the current task on the Focus screen.
      </p>

      <div className="card form-row">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && add()}
          placeholder="New task"
          aria-label="New task title"
          className="grow"
        />
        <select value={kind} onChange={(e) => setKind(e.target.value)} aria-label="Task kind">
          <option>Study</option>
          <option>Task</option>
        </select>
        <label className="muted small">
          Waves{' '}
          <input
            type="number"
            min="1"
            max="6"
            value={need}
            onChange={(e) => setNeed(e.target.value)}
            className="num"
          />
        </label>
        <button type="button" className="btn-teal" onClick={add}>
          Add task
        </button>
      </div>

      <div className="task-admin">
        {tasks.length === 0 && <p className="muted">No tasks yet. Add one above.</p>}

        {tasks.map((task, i) => (
          <div key={i} className={`card task-admin-row${i === selected ? ' selected' : ''}`}>
            <div className="task-admin-main">
              <input
                type="text"
                value={task.title}
                onChange={(e) => onUpdate(i, { title: e.target.value })}
                aria-label={`Title for task ${i + 1}`}
              />
              <select
                value={task.kind}
                onChange={(e) => onUpdate(i, { kind: e.target.value })}
                aria-label={`Kind for task ${i + 1}`}
              >
                <option>Study</option>
                <option>Task</option>
              </select>
              <label className="muted small">
                Waves{' '}
                <input
                  type="number"
                  min="1"
                  max="6"
                  value={task.need}
                  onChange={(e) => onUpdate(i, { need: e.target.value })}
                  className="num"
                />
              </label>
              <span className="muted small">
                {task.done}/{task.need} done
              </span>
            </div>
            <div className="task-admin-actions">
              <button
                type="button"
                className="btn-ghost small-btn"
                onClick={() => onPick(i)}
                disabled={i === selected}
              >
                {i === selected ? 'Current' : 'Make current'}
              </button>
              <button type="button" className="btn-ghost small-btn" onClick={() => onResetTask(i)}>
                Reset progress
              </button>
              <button type="button" className="btn-danger small-btn" onClick={() => onDelete(i)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
