import { Router, Request, Response } from 'express';
import { getAllTasks, addTask, completeTask, deleteTask } from './store.js';
import { sortByDueDateAsc } from '../shared/sort.js';
import { filterTasks } from '../shared/filter.js';
import { TaskFilter } from '../shared/types.js';

const router = Router();

router.get('/tasks', (req: Request, res: Response) => {
  const filter = (req.query.filter as TaskFilter) || 'all';
  let tasks = getAllTasks();
  tasks = filterTasks(tasks, filter);
  tasks = sortByDueDateAsc(tasks);
  res.json(tasks);
});

router.post('/tasks', (req: Request, res: Response) => {
  const { title, dueDate } = req.body;
  if (!title || !dueDate) {
    res.status(400).json({ error: 'title and dueDate are required' });
    return;
  }
  const task = addTask(title, dueDate);
  res.status(201).json(task);
});

router.patch('/tasks/:id/complete', (req: Request, res: Response) => {
  const task = completeTask(req.params.id);
  if (!task) {
    res.status(404).json({ error: 'task not found' });
    return;
  }
  res.json(task);
});

router.delete('/tasks/:id', (req: Request, res: Response) => {
  const deleted = deleteTask(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: 'task not found' });
    return;
  }
  res.status(204).send();
});

export default router;
