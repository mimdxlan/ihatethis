'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import { useUIStore } from '@/lib/stores/ui';
import { useTimerStore } from '@/lib/stores/timer';
import { useTheme } from 'next-themes';
import {
  Plus,
  Search,
  Play,
  Pause,
  Moon,
  Sun,
  Settings,
  CheckSquare,
  Flame,
  FileText,
  Calendar,
} from 'lucide-react';

export function CommandPalette() {
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const { commandPaletteOpen, setCommandPaletteOpen, setQuickAddOpen, setCurrentView } = useUIStore();
  const { isRunning, startTimer, pauseTimer } = useTimerStore();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [commandPaletteOpen, setCommandPaletteOpen]);

  if (!mounted) return null;

  const handleAction = (action: () => void) => {
    action();
    setCommandPaletteOpen(false);
  };

  return (
    <CommandDialog open={commandPaletteOpen} onOpenChange={setCommandPaletteOpen}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="Actions">
          <CommandItem onSelect={() => handleAction(() => setQuickAddOpen(true))}>
            <Plus className="mr-2 h-4 w-4" />
            <span>New Task</span>
            <kbd className="ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
              Q
            </kbd>
          </CommandItem>

          <CommandItem onSelect={() => handleAction(() => isRunning ? pauseTimer() : startTimer())}>
            {isRunning ? (
              <>
                <Pause className="mr-2 h-4 w-4" />
                <span>Pause Timer</span>
              </>
            ) : (
              <>
                <Play className="mr-2 h-4 w-4" />
                <span>Start Timer</span>
              </>
            )}
            <kbd className="ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
              Space
            </kbd>
          </CommandItem>

          <CommandItem onSelect={() => handleAction(() => setTheme(theme === 'dark' ? 'light' : 'dark'))}>
            {theme === 'dark' ? (
              <>
                <Sun className="mr-2 h-4 w-4" />
                <span>Light Theme</span>
              </>
            ) : (
              <>
                <Moon className="mr-2 h-4 w-4" />
                <span>Dark Theme</span>
              </>
            )}
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Navigate">
          <CommandItem onSelect={() => handleAction(() => { setCurrentView('inbox'); router.push('/app'); })}>
            <CheckSquare className="mr-2 h-4 w-4" />
            <span>Tasks</span>
          </CommandItem>

          <CommandItem onSelect={() => handleAction(() => { setCurrentView('habits'); router.push('/app/habits'); })}>
            <Flame className="mr-2 h-4 w-4" />
            <span>Habits</span>
          </CommandItem>

          <CommandItem onSelect={() => handleAction(() => { setCurrentView('notes'); router.push('/app/notes'); })}>
            <FileText className="mr-2 h-4 w-4" />
            <span>Notes</span>
          </CommandItem>

          <CommandItem onSelect={() => handleAction(() => { setCurrentView('calendar'); router.push('/app/calendar'); })}>
            <Calendar className="mr-2 h-4 w-4" />
            <span>Calendar</span>
          </CommandItem>

          <CommandItem onSelect={() => handleAction(() => { setCurrentView('focus'); router.push('/app/focus'); })}>
            <Play className="mr-2 h-4 w-4" />
            <span>Focus Mode</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Settings">
          <CommandItem onSelect={() => handleAction(() => { setCurrentView('settings'); router.push('/app/settings'); })}>
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
