import { useState } from 'react';

// Every logged wave, newest first. Click one to edit or delete it.
export default function SessionLog({ log, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ what: '', len: '', note: '' });

  const rows = log.map((entry, index) => ({ entry, index })).reverse();

  const startEdit = (index, entry) => {
    setEditing(index);
    setForm({ what: entry.what, len: entry.len, note: entry.note || '' });
  };

  const save = () => {
    onUpdate(editing, {
      what: form.what.trim() || 'Focus',
      len: form.len.trim() || '0m',
      note: form.note.trim(),
    });
    setEditing(null);
  };

  const remove = (index) => {
    onDelete(index);
    setEditing(null);
  };

  return (
    <div>
      <h2 className="section-title">Session log</h2>
      {rows.length === 0 && <p className="muted small">No waves logged yet.</p>}

      <div className="log-list scroll">
        {rows.map(({ entry, index }) =>
          editing === index ? (
            <div key={`edit-${index}`} className="log-edit">
              <input
                type="text"
                value={form.what}
                onChange={(e) => setForm({ ...form, what: e.target.value })}
                aria-label="Session name"
              />
              <input
                type="text"
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
                placeholder="Note"
                aria-label="Note"
              />
              <div className="log-edit-actions">
                <input
                  type="text"
                  value={form.len}
                  onChange={(e) => setForm({ ...form, len: e.target.value })}
                  className="len-input"
                  aria-label="Length"
                />
                <button type="button" className="btn-teal small-btn" onClick={save}>
                  Save
                </button>
                <button type="button" className="btn-ghost small-btn" onClick={() => setEditing(null)}>
                  Cancel
                </button>
                <button type="button" className="btn-danger small-btn" onClick={() => remove(index)}>
                  Delete
                </button>
              </div>
            </div>
          ) : (
            <button
              key={`row-${index}`}
              type="button"
              className="log-row log-button"
              onClick={() => startEdit(index, entry)}
            >
              <span className="log-time">{entry.time}</span>
              <span className="log-what">
                {entry.what}
                {entry.note ? <span className="log-note"> — {entry.note}</span> : null}
              </span>
              <span className="log-len">{entry.len}</span>
            </button>
          )
        )}
      </div>
    </div>
  );
}
