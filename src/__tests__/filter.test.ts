import { describe, it, expect } from 'vitest';
import { filterTasks } from '../shared/filter.js';
import { Task } from '../shared/types.js';

function makeTask(status: Task['status'], title = 'task'): Task {
  return {
    id: crypto.randomUUID(),
    title,
    dueDate: '2024-06-01',
    status,
    createdAt: new Date().toISOString(),
  };
}

describe('filterTasks', () => {
  const tasks: Task[] = [
    makeTask('pending', 'Buy groceries'),
    makeTask('completed', 'Walk dog'),
    makeTask('pending', 'Write code'),
    makeTask('completed', 'Read book'),
  ];

  it('returns all tasks when filter is "all"', () => {
    const result = filterTasks(tasks, 'all');
    expect(result).toHaveLength(4);
  });

  it('returns only pending tasks when filter is "pending"', () => {
    const result = filterTasks(tasks, 'pending');
    expect(result).toHaveLength(2);
    expect(result.every((t) => t.status === 'pending')).toBe(true);
  });

  it('returns only completed tasks when filter is "completed"', () => {
    const result = filterTasks(tasks, 'completed');
    expect(result).toHaveLength(2);
    expect(result.every((t) => t.status === 'completed')).toBe(true);
  });

  it('returns empty array when no tasks match filter', () => {
    const pending = [makeTask('pending')];
    expect(filterTasks(pending, 'completed')).toEqual([]);
  });
});
