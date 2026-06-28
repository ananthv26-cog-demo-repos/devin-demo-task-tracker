import { Task } from './types.js';

/** Sort tasks by due date ascending (earliest first). */
export function sortByDueDateAsc(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
  });
}
