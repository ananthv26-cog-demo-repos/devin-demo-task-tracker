import { describe, it, expect } from 'vitest';
import { sortByDueDateAsc } from '../shared/sort.js';
import { Task } from '../shared/types.js';

function makeTask(dueDate: string, title = 'task'): Task {
  return {
    id: crypto.randomUUID(),
    title,
    dueDate,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
}

describe('sortByDueDateAsc', () => {
  it('sorts tasks by due date ascending', () => {
    const tasks: Task[] = [
      makeTask('2024-12-25', 'Christmas'),
      makeTask('2024-01-15', 'Mid Jan'),
      makeTask('2024-06-01', 'Summer'),
      makeTask('2024-03-10', 'March'),
    ];

    const sorted = sortByDueDateAsc(tasks);

    expect(sorted.map((t) => t.dueDate)).toEqual([
      '2024-01-15',
      '2024-03-10',
      '2024-06-01',
      '2024-12-25',
    ]);
  });

  it('handles tasks with the same due date', () => {
    const tasks: Task[] = [
      makeTask('2024-05-01', 'B'),
      makeTask('2024-05-01', 'A'),
    ];

    const sorted = sortByDueDateAsc(tasks);
    expect(sorted.length).toBe(2);
    expect(sorted[0].dueDate).toBe('2024-05-01');
    expect(sorted[1].dueDate).toBe('2024-05-01');
  });

  it('returns empty array for empty input', () => {
    expect(sortByDueDateAsc([])).toEqual([]);
  });

  it('does not mutate the original array', () => {
    const tasks: Task[] = [
      makeTask('2024-12-01'),
      makeTask('2024-01-01'),
    ];
    const original = [...tasks];
    sortByDueDateAsc(tasks);
    expect(tasks).toEqual(original);
  });
});
