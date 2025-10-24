'use client';

import { useEffect, useRef } from 'react';
import { useTimerStore } from '../stores/timer';

export function useTimer() {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const {
    isRunning,
    timeRemaining,
    setTimeRemaining,
    setIsRunning,
    incrementSessionCount,
  } = useTimerStore();

  useEffect(() => {
    if (isRunning && timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining(timeRemaining - 1);
      }, 1000);
    } else if (timeRemaining === 0 && isRunning) {
      setIsRunning(false);
      incrementSessionCount();

      if (typeof window !== 'undefined' && 'Notification' in window) {
        if (Notification.permission === 'granted') {
          new Notification('Pomodoro Complete!', {
            body: 'Time for a break',
          });
        }
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeRemaining, setTimeRemaining, setIsRunning, incrementSessionCount]);

  return {
    formatTime: (seconds: number) => {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    },
  };
}
