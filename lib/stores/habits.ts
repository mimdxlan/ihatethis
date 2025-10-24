import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Habit {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  frequency: 'daily' | 'weekly';
  target_days: string[];
  streak_count: number;
  longest_streak: number;
  color: string;
  order_index: number;
  created_at: string;
  updated_at: string;
}

interface HabitCompletion {
  id: string;
  habit_id: string;
  completed_at: string;
  date: string;
}

interface HabitsState {
  habits: Habit[];
  completions: HabitCompletion[];
  setHabits: (habits: Habit[]) => void;
  setCompletions: (completions: HabitCompletion[]) => void;
  addHabit: (habit: Habit) => void;
  updateHabit: (id: string, updates: Partial<Habit>) => void;
  deleteHabit: (id: string) => void;
  clearHabits: () => void;
}

export const useHabitsStore = create<HabitsState>()(
  persist(
    (set) => ({
      habits: [],
      completions: [],
      setHabits: (habits) => set({ habits }),
      setCompletions: (completions) => set({ completions }),
      addHabit: (habit) => set((state) => ({ habits: [...state.habits, habit] })),
      updateHabit: (id, updates) =>
        set((state) => ({
          habits: state.habits.map((habit) =>
            habit.id === id ? { ...habit, ...updates, updated_at: new Date().toISOString() } : habit
          ),
        })),
      deleteHabit: (id) =>
        set((state) => ({
          habits: state.habits.filter((habit) => habit.id !== id),
          completions: state.completions.filter((c) => c.habit_id !== id),
        })),
      clearHabits: () => set({ habits: [], completions: [] }),
    }),
    {
      name: 'prefrontal-habits',
    }
  )
);
