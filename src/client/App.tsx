import React, { useState, useEffect } from 'react';
import { Task, TaskFilter } from '../shared/types.js';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<TaskFilter>('all');
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');

  const fetchTasks = async () => {
    const res = await fetch(`/api/tasks?filter=${filter}`);
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, [filter]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !dueDate) return;
    await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, dueDate }),
    });
    setTitle('');
    setDueDate('');
    fetchTasks();
  };

  const handleComplete = async (id: string) => {
    await fetch(`/api/tasks/${id}/complete`, { method: 'PATCH' });
    fetchTasks();
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
    fetchTasks();
  };

  return (
    <div style={{ maxWidth: 600, margin: '2rem auto', fontFamily: 'system-ui' }}>
      <h1>Task Tracker</h1>

      <form onSubmit={handleAdd} style={{ marginBottom: '1rem' }}>
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ marginRight: 8 }}
        />
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          style={{ marginRight: 8 }}
        />
        <button type="submit">Add</button>
      </form>

      <div style={{ marginBottom: '1rem' }}>
        {(['all', 'pending', 'completed'] as TaskFilter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              marginRight: 4,
              fontWeight: filter === f ? 'bold' : 'normal',
            }}
          >
            {f}
          </button>
        ))}
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              padding: '0.5rem',
              borderBottom: '1px solid #eee',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              opacity: task.status === 'completed' ? 0.6 : 1,
            }}
          >
            <span>
              <strong>{task.title}</strong>{' '}
              <small style={{ color: '#666' }}>due {task.dueDate}</small>
              {task.status === 'completed' && (
                <small style={{ color: 'green', marginLeft: 8 }}>done</small>
              )}
            </span>
            <span>
              {task.status === 'pending' && (
                <button onClick={() => handleComplete(task.id)} style={{ marginRight: 4 }}>
                  Complete
                </button>
              )}
              <button onClick={() => handleDelete(task.id)}>Delete</button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
