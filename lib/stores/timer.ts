import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type TimerMode = 'focus' | 'short_break' | 'long_break';

interface TimerState {
  mode: TimerMode;
  duration: number;
  timeRemaining: number;
  isRunning: boolean;
  sessionCount: number;
  presets: {
    focus: number;
    short_break: number;
    long_break: number;
  };
  setMode: (mode: TimerMode) => void;
  setTimeRemaining: (time: number) => void;
  setIsRunning: (isRunning: boolean) => void;
  incrementSessionCount: () => void;
  updatePresets: (presets: Partial<TimerState['presets']>) => void;
  reset: () => void;
  startTimer: () => void;
  pauseTimer: () => void;
  stopTimer: () => void;
  switchMode: (mode: TimerMode) => void;
}

const DEFAULT_PRESETS = {
  focus: 25 * 60,
  short_break: 5 * 60,
  long_break: 15 * 60,
};

export const useTimerStore = create<TimerState>()(
  persist(
    (set, get) => ({
      mode: 'focus',
      duration: DEFAULT_PRESETS.focus,
      timeRemaining: DEFAULT_PRESETS.focus,
      isRunning: false,
      sessionCount: 0,
      presets: DEFAULT_PRESETS,
      setMode: (mode) => set({ mode }),
      setTimeRemaining: (timeRemaining) => set({ timeRemaining }),
      setIsRunning: (isRunning) => set({ isRunning }),
      incrementSessionCount: () => set((state) => ({ sessionCount: state.sessionCount + 1 })),
      updatePresets: (newPresets) =>
        set((state) => ({
          presets: { ...state.presets, ...newPresets },
        })),
      reset: () => {
        const { mode, presets } = get();
        set({ timeRemaining: presets[mode], isRunning: false });
      },
      startTimer: () => set({ isRunning: true }),
      pauseTimer: () => set({ isRunning: false }),
      stopTimer: () => {
        const { mode, presets } = get();
        set({ isRunning: false, timeRemaining: presets[mode] });
      },
      switchMode: (mode) => {
        const { presets } = get();
        set({
          mode,
          duration: presets[mode],
          timeRemaining: presets[mode],
          isRunning: false,
        });
      },
    }),
    {
      name: 'prefrontal-timer',
    }
  )
);
