'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Brain, CheckSquare, Flame, FileText, Calendar, Target, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/lib/stores/ui';

const navigation = [
  { name: 'Tasks', href: '/app', icon: CheckSquare, id: 'inbox' },
  { name: 'Habits', href: '/app/habits', icon: Flame, id: 'habits' },
  { name: 'Notes', href: '/app/notes', icon: FileText, id: 'notes' },
  { name: 'Calendar', href: '/app/calendar', icon: Calendar, id: 'calendar' },
  { name: 'Focus', href: '/app/focus', icon: Target, id: 'focus' },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed } = useUIStore();

  if (sidebarCollapsed) return null;

  return (
    <aside className="w-64 border-r bg-card/50 flex flex-col">
      <div className="p-6 border-b">
        <Link href="/app" className="flex items-center gap-2 group">
          <Brain className="h-6 w-6 text-accent transition-transform group-hover:scale-110" />
          <span className="text-lg font-semibold">Prefrontal</span>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href || (item.href === '/app' && pathname === '/app');
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t">
        <Link
          href="/app/settings"
          className={cn(
            'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
            pathname === '/app/settings'
              ? 'bg-accent text-accent-foreground'
              : 'text-muted-foreground hover:bg-muted hover:text-foreground'
          )}
        >
          <Settings className="h-4 w-4" />
          Settings
        </Link>
      </div>
    </aside>
  );
}
