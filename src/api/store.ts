import { Task } from '../shared/types.js';
import { v4 as uuidv4 } from 'uuid';

const tasks: Map<string, Task> = new Map();

export function getAllTasks(): Task[] {
  return Array.from(tasks.values());
}

export function addTask(title: string, dueDate: string): Task {
  const task: Task = {
    id: uuidv4(),
    title,
    dueDate,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  tasks.set(task.id, task);
  return task;
}

export function completeTask(id: string): Task | null {
  const task = tasks.get(id);
  if (!task) return null;
  task.status = 'completed';
  return task;
}

export function deleteTask(id: string): boolean {
  return tasks.delete(id);
}

export function clearAll(): void {
  tasks.clear();
}
