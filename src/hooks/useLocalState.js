import { useEffect, useState } from 'react';

// Like useState, but saved to localStorage so tasks, log and settings survive a reload.
export function useLocalState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage full or blocked: the app still works, just without saving.
    }
  }, [key, value]);

  return [value, setValue];
}
