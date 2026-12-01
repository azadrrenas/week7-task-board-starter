'use client';

import { useState } from 'react';

export function NewTaskForm() {
  const [title, setTitle] = useState('');
  const [added, setAdded] = useState<string[]>([]);
  const [error, setError] = useState('');

 function handleSubmit(e: React.FormEvent) {
  e.preventDefault();

  if (!title.trim()) {
    setError('Title is required');
    return;
  }

  setError('');
  setAdded([...added, title]);
  setTitle('');
}

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="title">Task title</label>
      <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
      {error && <p className="error">{error}</p>}
      <label htmlFor="note">Note (optional)</label>
      <input id="note" name="note" />
      <button>Add task</button>
      <ul>{added.map((t, i) => <li key={i}>{t}</li>)}</ul>
    </form>
  );
}
