import * as chrono from 'chrono-node';

export function parseNaturalLanguageDate(input: string): Date | null {
  const results = chrono.parse(input);
  if (results.length > 0) {
    return results[0].start.date();
  }
  return null;
}

export function formatRelativeDate(date: Date | string): string {
  const now = new Date();
  const target = typeof date === 'string' ? new Date(date) : date;

  const diffMs = target.getTime() - now.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Tomorrow';
  if (diffDays === -1) return 'Yesterday';
  if (diffDays > 0 && diffDays <= 7) return `In ${diffDays} days`;
  if (diffDays < 0 && diffDays >= -7) return `${Math.abs(diffDays)} days ago`;

  return target.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
