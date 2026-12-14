import { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import TimerPanel from './components/TimerPanel.jsx';
import TaskQueue from './components/TaskQueue.jsx';
import Stats from './components/Stats.jsx';
import SessionLog from './components/SessionLog.jsx';
import TasksPage from './components/TasksPage.jsx';
import WeekReview from './components/WeekReview.jsx';
import SettingsPage from './components/SettingsPage.jsx';
import { useLocalState } from './hooks/useLocalState.js';
import { useChime } from './hooks/useChime.js';
import {
  phaseLength,
  DEFAULT_SETTINGS,
  DEFAULT_TASKS,
  DEFAULT_PARKED,
  DEFAULT_LOG,
  DEFAULT_STATS,
} from './constants.js';
import { nowHHMM, dayKey, clampNeed } from './utils.js';

export default function App() {
  const [view, setView] = useState('focus');

  // Persisted settings and history
  const [settings, setSettings] = useLocalState('tide.settings', DEFAULT_SETTINGS);
  const [energy, setEnergy] = useLocalState('tide.energy', 'steady');
  const [tasks, setTasks] = useLocalState('tide.tasks', DEFAULT_TASKS);
  const [taskIdx, setTaskIdx] = useLocalState('tide.taskIdx', 0);
  const [log, setLog] = useLocalState('tide.log', DEFAULT_LOG);
  const [parked, setParked] = useLocalState('tide.parked', DEFAULT_PARKED);
  const [stats, setStats] = useLocalState('tide.stats', DEFAULT_STATS);
  const [daily, setDaily] = useLocalState('tide.daily', {});

  // Live timer state (not persisted: a reload starts a fresh phase)
  const [timer, setTimer] = useState(() => {
    const total = phaseLength('study', energy, settings);
    return { mode: 'study', total, remaining: total, running: false };
  });
  const [draft, setDraft] = useState('');

  const chime = useChime(settings.sound);

  // Start a fresh phase in the given mode, paused.
  const setPhase = (mode, en = energy, cfg = settings) => {
    const total = phaseLength(mode, en, cfg);
    setTimer({ mode, total, remaining: total, running: false });
  };

  // Changing lengths resets a paused timer to the new length.
  // A running wave keeps its length. Toggling sound never resets the timer.
  const updateSettings = (next) => {
    const lengthsChanged =
      next.taskMinutes !== settings.taskMinutes ||
      next.breakMinutes !== settings.breakMinutes ||
      JSON.stringify(next.lengths) !== JSON.stringify(settings.lengths);
    setSettings(next);
    if (lengthsChanged && !timer.running) setPhase(timer.mode, energy, next);
  };

  // Tick once a second while running.
  useEffect(() => {
    if (!timer.running) return undefined;
    const id = setInterval(() => {
      setTimer((t) => (t.remaining > 0 ? { ...t, remaining: t.remaining - 1 } : t));
    }, 1000);
    return () => clearInterval(id);
  }, [timer.running]);

  // Handle the end of a phase.
  useEffect(() => {
    if (!timer.running || timer.remaining > 0) return;

    if (timer.mode === 'break') {
      chime([880, 660]);
      setPhase('study');
      return;
    }

    // A focus phase just finished: record it, then take a break.
    chime([660, 880, 1100]);
    const minutes = Math.round(timer.total / 60);
    const today = dayKey();
    setTasks((ts) =>
      ts.map((t, i) => (i === taskIdx ? { ...t, done: Math.min(t.need, t.done + 1) } : t))
    );
    setStats((s) => ({
      ...s,
      sessionsDone: s.sessionsDone + 1,
      focusMin: s.focusMin + minutes,
    }));
    setDaily((d) => {
      const current = d[today] ?? { minutes: 0, waves: 0 };
      return { ...d, [today]: { minutes: current.minutes + minutes, waves: current.waves + 1 } };
    });
    setLog((l) => [
      ...l,
      {
        time: nowHHMM(),
        date: today,
        what: tasks[taskIdx]?.title ?? 'Focus',
        len: `${minutes}m`,
        note: '',
      },
    ]);
    setPhase('break');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timer.remaining, timer.running]);

  // Focus actions
  const toggle = () => setTimer((t) => ({ ...t, running: !t.running }));
  const reset = () => setPhase(timer.mode);
  const drift = () => setStats((s) => ({ ...s, drifts: s.drifts + 1 }));
  const chooseMode = (mode) => setPhase(mode);

  const chooseEnergy = (en) => {
    setEnergy(en);
    setPhase(timer.mode === 'break' ? 'study' : timer.mode, en);
  };

  const park = () => {
    const text = draft.trim();
    if (!text) return;
    setParked((p) => [...p, text].slice(-5));
    setDraft('');
  };

  const unpark = (index) => setParked((p) => p.filter((_, i) => i !== index));

  // Task actions
  const addTask = (task) => setTasks((ts) => [...ts, { ...task, done: 0 }]);

  const updateTask = (index, patch) =>
    setTasks((ts) =>
      ts.map((t, i) => {
        if (i !== index) return t;
        const next = { ...t, ...patch };
        next.need = clampNeed(next.need);
        next.done = Math.min(next.done, next.need);
        return next;
      })
    );

  const deleteTask = (index) => {
    setTasks((ts) => ts.filter((_, i) => i !== index));
    setTaskIdx(0);
  };

  const resetTask = (index) => updateTask(index, { done: 0 });

  // Session log actions
  const updateLog = (index, patch) =>
    setLog((l) => l.map((entry, i) => (i === index ? { ...entry, ...patch } : entry)));

  const deleteLog = (index) => setLog((l) => l.filter((_, i) => i !== index));

  // Reset everything to the starting data
  const resetAll = () => {
    setSettings(DEFAULT_SETTINGS);
    setEnergy('steady');
    setTasks(DEFAULT_TASKS);
    setTaskIdx(0);
    setLog(DEFAULT_LOG);
    setParked(DEFAULT_PARKED);
    setStats(DEFAULT_STATS);
    setDaily({});
    setPhase('study', 'steady', DEFAULT_SETTINGS);
  };

  // Keyboard shortcuts on the Focus screen: Space start/pause, R reset, D log a drift.
  // Ignored while typing in a field.
  useEffect(() => {
    if (view !== 'focus') return undefined;
    const onKey = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      const key = e.key.toLowerCase();
      if (e.key === ' ') {
        e.preventDefault();
        toggle();
      } else if (key === 'r') {
        reset();
      } else if (key === 'd') {
        drift();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const currentTask = tasks[taskIdx];
  const onFocus = view === 'focus';

  return (
    <div className={`app${onFocus ? '' : ' no-aside'}`}>
      <Sidebar streak={stats.streak} view={view} onView={setView} />

      <main className="main">
        {view === 'focus' && (
          <TimerPanel
            timer={timer}
            energy={energy}
            settings={settings}
            taskTitle={timer.mode === 'break' ? 'Stretch, water, look far away' : currentTask?.title}
            onMode={chooseMode}
            onEnergy={chooseEnergy}
            onToggle={toggle}
            onReset={reset}
            onDrift={drift}
            drifts={stats.drifts}
            sound={settings.sound}
            onToggleSound={() => updateSettings({ ...settings, sound: !settings.sound })}
            draft={draft}
            onDraft={setDraft}
            parked={parked}
            onPark={park}
            onUnpark={unpark}
          />
        )}

        {view === 'tasks' && (
          <TasksPage
            tasks={tasks}
            selected={taskIdx}
            onPick={setTaskIdx}
            onAdd={addTask}
            onUpdate={updateTask}
            onDelete={deleteTask}
            onResetTask={resetTask}
          />
        )}

        {view === 'week' && (
          <WeekReview daily={daily} log={log} onUpdateLog={updateLog} onDeleteLog={deleteLog} />
        )}

        {view === 'settings' && (
          <SettingsPage settings={settings} onChange={updateSettings} onResetAll={resetAll} />
        )}
      </main>

      {onFocus && (
        <aside className="aside">
          <TaskQueue tasks={tasks} selected={taskIdx} onPick={setTaskIdx} />
          <Stats stats={stats} />
          <SessionLog log={log} onUpdate={updateLog} onDelete={deleteLog} />
        </aside>
      )}
    </div>
  );
}
