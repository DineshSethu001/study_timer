import { useCallback, useRef } from 'react';

// Returns a function that plays a short sequence of sine-wave tones.
// Browsers only allow audio after a user action, so the context is created lazily.
export function useChime(enabled) {
  const ctxRef = useRef(null);

  return useCallback(
    (frequencies) => {
      if (!enabled) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      if (!ctxRef.current) ctxRef.current = new AudioCtx();
      const ctx = ctxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      frequencies.forEach((freq, i) => {
        const start = ctx.currentTime + i * 0.25;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.2, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.6);
      });
    },
    [enabled]
  );
}
