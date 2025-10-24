import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UIState {
  sidebarCollapsed: boolean;
  commandPaletteOpen: boolean;
  quickAddOpen: boolean;
  focusModeActive: boolean;
  currentView: 'inbox' | 'today' | 'upcoming' | 'habits' | 'notes' | 'calendar' | 'focus' | 'settings';
  searchQuery: string;
  selectedTags: string[];
  setSidebarCollapsed: (collapsed: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setQuickAddOpen: (open: boolean) => void;
  setFocusModeActive: (active: boolean) => void;
  setCurrentView: (view: UIState['currentView']) => void;
  setSearchQuery: (query: string) => void;
  setSelectedTags: (tags: string[]) => void;
  toggleTag: (tag: string) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      commandPaletteOpen: false,
      quickAddOpen: false,
      focusModeActive: false,
      currentView: 'inbox',
      searchQuery: '',
      selectedTags: [],
      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
      setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
      setQuickAddOpen: (open) => set({ quickAddOpen: open }),
      setFocusModeActive: (active) => set({ focusModeActive: active }),
      setCurrentView: (view) => set({ currentView: view }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      setSelectedTags: (tags) => set({ selectedTags: tags }),
      toggleTag: (tag) =>
        set((state) => ({
          selectedTags: state.selectedTags.includes(tag)
            ? state.selectedTags.filter((t) => t !== tag)
            : [...state.selectedTags, tag],
        })),
    }),
    {
      name: 'prefrontal-ui',
    }
  )
);
