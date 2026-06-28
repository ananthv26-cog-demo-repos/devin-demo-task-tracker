export interface Task {
  id: string;
  title: string;
  dueDate: string; // ISO date string YYYY-MM-DD
  status: 'pending' | 'completed';
  createdAt: string; // ISO datetime
}

export type TaskFilter = 'all' | 'pending' | 'completed';

export interface CreateTaskInput {
  title: string;
  dueDate: string;
}
