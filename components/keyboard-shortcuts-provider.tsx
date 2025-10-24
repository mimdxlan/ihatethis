'use client';

import { useEffect } from 'react';
import { useTimerStore } from '@/lib/stores/timer';

export function KeyboardShortcutsProvider({ children }: { children: React.ReactNode }) {
  const { isRunning, startTimer, pauseTimer } = useTimerStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInput = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA';

      if (e.key === ' ' && !isInput && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
        e.preventDefault();
        if (isRunning) {
          pauseTimer();
        } else {
          startTimer();
        }
      }

      if (e.key === '/' && !isInput && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
        e.preventDefault();
        const searchInput = document.querySelector('input[type="search"]') as HTMLInputElement;
        if (searchInput) {
          searchInput.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isRunning, startTimer, pauseTimer]);

  return <>{children}</>;
}
