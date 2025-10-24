'use client';

import { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useUIStore } from '@/lib/stores/ui';
import { useTasksStore } from '@/lib/stores/tasks';
import { parseNaturalLanguageDate } from '@/lib/utils/date-parser';
import { Calendar } from 'lucide-react';

export function QuickAddDialog() {
  const [mounted, setMounted] = useState(false);
  const [title, setTitle] = useState('');
  const [parsedDate, setParsedDate] = useState<Date | null>(null);
  const { quickAddOpen, setQuickAddOpen } = useUIStore();
  const { addTask, tasks } = useTasksStore();

  useEffect(() => {
    setMounted(true);
    const down = (e: KeyboardEvent) => {
      if (e.key === 'q' && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
        const target = e.target as HTMLElement;
        if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;

        e.preventDefault();
        setQuickAddOpen(true);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [setQuickAddOpen]);

  useEffect(() => {
    if (title) {
      const date = parseNaturalLanguageDate(title);
      setParsedDate(date);
    } else {
      setParsedDate(null);
    }
  }, [title]);

  if (!mounted) return null;

  const handleAdd = () => {
    if (!title.trim()) return;

    addTask({
      id: crypto.randomUUID(),
      user_id: 'demo-user',
      title: title.trim(),
      notes: null,
      due_date: parsedDate?.toISOString() || null,
      priority: 'medium',
      status: 'inbox',
      tags: [],
      order_index: tasks.length,
      completed_at: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });

    setTitle('');
    setParsedDate(null);
    setQuickAddOpen(false);
  };

  return (
    <Dialog open={quickAddOpen} onOpenChange={setQuickAddOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Quick Add Task</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Input
              placeholder="Task title (try 'Review docs tomorrow at 3pm')"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
              autoFocus
            />
            {parsedDate && (
              <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4 text-accent" />
                <span>Due: {parsedDate.toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit'
                })}</span>
              </div>
            )}
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setQuickAddOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAdd}>
              Add Task
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
