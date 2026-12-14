export const pad = (n) => String(n).padStart(2, '0');

// Seconds -> "MM:SS"
export function formatClock(seconds) {
  return `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`;
}

// Current time as "HH:MM" for the session log
export function nowHHMM() {
  const d = new Date();
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

// Local date as "YYYY-MM-DD", used as the key for daily totals
export function dayKey(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

// The last n days, oldest first, with short weekday labels
export function lastDays(n) {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (n - 1 - i));
    return { key: dayKey(d), label: d.toLocaleDateString(undefined, { weekday: 'short' }) };
  });
}

// Keep a task's wave count between 1 and 6
export const clampNeed = (n) => Math.min(6, Math.max(1, Math.round(Number(n)) || 1));
