import { Task, TaskFilter } from './types.js';

/** Filter tasks by status. */
export function filterTasks(tasks: Task[], filter: TaskFilter): Task[] {
  if (filter === 'all') return tasks;
  return tasks.filter((t) => t.status === filter);
}
