import { describe, it, expect, beforeEach } from 'vitest';
import { clearAll, addTask, getAllTasks, completeTask, deleteTask } from '../api/store.js';
import { sortByDueDateAsc } from '../shared/sort.js';
import { filterTasks } from '../shared/filter.js';

describe('API store + integration', () => {
  beforeEach(() => {
    clearAll();
  });

  it('adds a task to the store', () => {
    const task = addTask('Test task', '2024-07-01');
    expect(task.title).toBe('Test task');
    expect(task.dueDate).toBe('2024-07-01');
    expect(task.status).toBe('pending');
    expect(task.id).toBeDefined();
  });

  it('lists all tasks', () => {
    addTask('A', '2024-01-01');
    addTask('B', '2024-02-01');
    expect(getAllTasks()).toHaveLength(2);
  });

  it('completes a task', () => {
    const task = addTask('Do thing', '2024-03-01');
    const completed = completeTask(task.id);
    expect(completed?.status).toBe('completed');
  });

  it('returns null when completing non-existent task', () => {
    expect(completeTask('nonexistent')).toBeNull();
  });

  it('deletes a task', () => {
    const task = addTask('Delete me', '2024-04-01');
    expect(deleteTask(task.id)).toBe(true);
    expect(getAllTasks()).toHaveLength(0);
  });

  it('returns false when deleting non-existent task', () => {
    expect(deleteTask('nonexistent')).toBe(false);
  });

  it('filters and sorts tasks together', () => {
    addTask('Late pending', '2024-12-01');
    addTask('Early pending', '2024-01-01');
    const completed = addTask('Completed', '2024-06-01');
    completeTask(completed.id);

    const all = getAllTasks();
    const pending = filterTasks(all, 'pending');
    const sorted = sortByDueDateAsc(pending);

    expect(sorted).toHaveLength(2);
    expect(sorted[0].title).toBe('Early pending');
    expect(sorted[1].title).toBe('Late pending');
  });
});
