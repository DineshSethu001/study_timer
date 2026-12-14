# Tide — focus timer

A React focus app with a timer, task queue, session log, weekly review and settings.

## Run it

You need Node.js 18 or newer.

```bash
cd tide-react
npm install
npm run dev
```

Open the address Vite prints (usually http://localhost:5173).

To build a production copy: `npm run build`. The output goes to `dist/`.

## Pages

- **Focus:** Pick your energy level, start a wave, and let the break start automatically when it ends. Park stray thoughts and log drifts.
- **Tasks:** Add, rename, edit and delete tasks. Set how many waves each one needs, reset progress, and choose the current task.
- **Week review:** A bar chart of focus minutes for the last 7 days, weekly totals, and the full session log.
- **Settings:** Change the length of each energy level, the task sprint and the break. Turn chimes on or off. Reset all data.

## Session log

Click any entry in the log (on Focus or Week review) to edit its name, note and length, or to delete it.

## Keyboard shortcuts (Focus page)

- **Space:** start or pause
- **R:** reset the current phase
- **D:** log a drift

Shortcuts are ignored while you're typing in a field.

## Saved in your browser

Tasks, the session log, parked thoughts, daily totals, stats and settings are saved in localStorage. The live timer isn't saved, so a reload starts a fresh phase. Use "Reset everything" in Settings to clear all data.

## Project layout

```
src/
  App.jsx                 views, timer logic, task and log actions
  constants.js            phase lengths, default settings and sample data
  utils.js                time formatting and day keys
  hooks/
    useLocalState.js      useState that saves to localStorage
    useChime.js           Web Audio tones
  components/
    Sidebar.jsx
    TimerPanel.jsx        Focus screen: mode, energy, ring, controls, parking lot
    TaskQueue.jsx         current task list (Focus screen)
    Stats.jsx
    SessionLog.jsx        editable log
    TasksPage.jsx
    WeekReview.jsx
    SettingsPage.jsx
  styles.css
  pages.css               styles for the Tasks, Week review and Settings pages
```

## Notes

- The sample log entries from the design have no date, so Week review doesn't count them. Only waves finished in this app appear there.
