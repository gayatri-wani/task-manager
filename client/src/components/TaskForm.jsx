import { useState } from 'react';
import { api } from '../api';

export default function TaskForm({ task, onClose, onSaved }) {
  const [form, setForm] = useState({
    title: task.title || '',
    description: task.description || '',
    category: task.category || 'General',
    priority: task.priority || 2,
    status: task.status || 'todo',
    dueDate: task.dueDate?.slice(0, 10) || '',
    subtasks: task.subtasks || []
  });
  const [suggestion, setSuggestion] = useState(null);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');

  const bind = (name) => ({ value: form[name], onChange: (e) => setForm({ ...form, [name]: e.target.value }) });

  const run = async (label, action) => {
    setBusy(label);
    setError('');
    try {
      await action();
    } catch (e) {
      setError(e.message);
    }
    setBusy('');
  };

  const ask = (mode) => run(mode, async () => setSuggestion(await api('/ai/suggest', { method: 'POST', body: { title: form.title, mode } })));

  const apply = () => {
    setForm((current) =>
      suggestion.steps
        ? { ...current, subtasks: [...current.subtasks, ...suggestion.steps.map((title) => ({ title }))] }
        : { ...current, description: suggestion.description }
    );
    setSuggestion(null);
  };

  const submit = (e) => {
    e.preventDefault();
    run('save', async () => {
      await api(task._id ? `/tasks/${task._id}` : '/tasks', { method: task._id ? 'PATCH' : 'POST', body: form });
      onSaved();
    });
  };

  return (
    <div className="overlay">
      <form className="panel" onSubmit={submit}>
        <h2>{task._id ? 'Edit task' : 'New task'}</h2>
        <label>Title<input {...bind('title')} maxLength={120} required /></label>
        <label>Description<textarea rows="3" maxLength={2000} {...bind('description')} /></label>
        <div className="row">
          <button type="button" className="link" disabled={!!busy} onClick={() => ask('description')}>Write description</button>
          <button type="button" className="link" disabled={!!busy} onClick={() => ask('steps')}>Break into steps</button>
        </div>
        {(busy === 'description' || busy === 'steps') && <p>Generating suggestion…</p>}
        {suggestion && (
          <div className="suggestion">
            <small>{suggestion.source === 'mock' ? 'Mock AI suggestion' : 'AI suggestion'}</small>
            {suggestion.steps ? <ol>{suggestion.steps.map((s, i) => <li key={i}>{s}</li>)}</ol> : <p>{suggestion.description}</p>}
            <button type="button" onClick={apply}>Use suggestion</button>
          </div>
        )}
        {form.subtasks.map((step, i) => (
          <div className="row" key={step._id || i}>
            <span>{step.title}</span>
            <button type="button" className="link" onClick={() => setForm({ ...form, subtasks: form.subtasks.filter((_, n) => n !== i) })}>Remove</button>
          </div>
        ))}
        <div className="row">
          <label>Category<input maxLength={40} {...bind('category')} /></label>
          <label>Deadline<input type="date" {...bind('dueDate')} /></label>
        </div>
        <div className="row">
          <label>Priority
            <select {...bind('priority')}><option value="1">Low</option><option value="2">Medium</option><option value="3">High</option></select>
          </label>
          <label>Status
            <select {...bind('status')}><option value="todo">To do</option><option value="in-progress">In progress</option><option value="done">Done</option></select>
          </label>
        </div>
        {error && <p className="error">{error}</p>}
        <div className="row">
          <button disabled={!!busy}>{busy === 'save' ? 'Saving…' : 'Save task'}</button>
          <button type="button" className="link" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  );
}