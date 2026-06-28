import { Task } from './types.js';

/** Sort tasks by due date ascending (earliest first). */
export function sortByDueDateAsc(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    return a.dueDate.localeCompare(b.dueDate);
  });
}
