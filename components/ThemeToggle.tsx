'use client';
import { useEffect, useState } from 'react';

type Mode = 'auto' | 'light' | 'dark';
const LABEL: Record<Mode, string> = { auto: 'automatisch (volgt je apparaat)', light: 'licht', dark: 'donker' };
const NEXT: Record<Mode, Mode> = { auto: 'light', light: 'dark', dark: 'auto' };

function apply(mode: Mode) {
  const root = document.documentElement;
  if (mode === 'auto') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', mode);
}

export default function ThemeToggle() {
  const [mode, setMode] = useState<Mode>('auto');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('theme') as Mode | null;
      if (saved === 'light' || saved === 'dark') setMode(saved);
    } catch {}
  }, []);

  function cycle() {
    const next = NEXT[mode];
    setMode(next);
    apply(next);
    try {
      if (next === 'auto') localStorage.removeItem('theme');
      else localStorage.setItem('theme', next);
    } catch {}
  }

  return (
    <button
      className="chip icon-btn"
      onClick={cycle}
      title={`Thema: ${LABEL[mode]}. Klik om te wisselen.`}
      aria-label={`Thema: ${LABEL[mode]}. Klik om te wisselen.`}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {mode === 'dark' ? (
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
        ) : mode === 'light' ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <>
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 3.5v17A8.5 8.5 0 0 0 12 3.5Z" fill="currentColor" />
          </>
        )}
      </svg>
    </button>
  );
}
