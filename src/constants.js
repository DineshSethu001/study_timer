export const MODES = [
  { id: 'study', label: 'Study' },
  { id: 'task', label: 'Task sprint' },
  { id: 'break', label: 'Break' },
];

export const ENERGY_LEVELS = [
  { id: 'low', label: 'Low' },
  { id: 'steady', label: 'Steady' },
  { id: 'sharp', label: 'Sharp' },
];

export const DEFAULT_SETTINGS = {
  lengths: { low: 25, steady: 45, sharp: 60 },
  taskMinutes: 25,
  breakMinutes: 10,
  sound: true,
};

// Length in seconds for a phase. Study length follows the energy pick.
export function phaseLength(mode, energy, settings = DEFAULT_SETTINGS) {
  if (mode === 'break') return settings.breakMinutes * 60;
  if (mode === 'task') return settings.taskMinutes * 60;
  const minutes = settings.lengths[energy] ?? settings.lengths.steady;
  return minutes * 60;
}

export const DEFAULT_TASKS = [
  { title: 'DSA — Graphs: BFS & DFS', kind: 'Study', need: 2, done: 1 },
  { title: 'Revise SQL joins', kind: 'Study', need: 1, done: 0 },
  { title: 'Fix login API bug', kind: 'Task', need: 2, done: 0 },
  { title: 'Aptitude practice set', kind: 'Study', need: 1, done: 0 },
];

export const DEFAULT_PARKED = ['Check internship email', 'Look up useEffect cleanup'];

// Sample entries have no date, so Week review leaves them out.
export const DEFAULT_LOG = [
  { time: '09:10', what: 'DSA — Graphs', len: '45m', note: '' },
  { time: '10:05', what: 'Read FastAPI docs', len: '50m', note: '' },
];

export const DEFAULT_STATS = { sessionsDone: 2, focusMin: 95, drifts: 1, streak: 6 };
