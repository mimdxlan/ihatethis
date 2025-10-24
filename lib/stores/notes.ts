import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Note {
  id: string;
  user_id: string;
  title: string;
  content: string;
  linked_task_id: string | null;
  tags: string[];
  created_at: string;
  updated_at: string;
}

interface NotesState {
  notes: Note[];
  setNotes: (notes: Note[]) => void;
  addNote: (note: Note) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  clearNotes: () => void;
}

export const useNotesStore = create<NotesState>()(
  persist(
    (set) => ({
      notes: [],
      setNotes: (notes) => set({ notes }),
      addNote: (note) => set((state) => ({ notes: [...state.notes, note] })),
      updateNote: (id, updates) =>
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === id ? { ...note, ...updates, updated_at: new Date().toISOString() } : note
          ),
        })),
      deleteNote: (id) =>
        set((state) => ({
          notes: state.notes.filter((note) => note.id !== id),
        })),
      clearNotes: () => set({ notes: [] }),
    }),
    {
      name: 'prefrontal-notes',
    }
  )
);
