import { useEffect, useState } from 'react';
import { api } from '../api';
import { useTasks } from '../hooks/useTasks';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Blobs from './Blobs.jsx';
import Stats from './Stats.jsx';
import Filters from './Filters.jsx';
import TaskForm from './TaskForm.jsx';
import TaskCard from './TaskCard.jsx';
import Board from './Board.jsx';

const emptyFilters = { search: '', status: '', priority: '', category: '', sort: 'newest' };

export default function Dashboard({ user, onLogout }) {
  const [filters, setFilters] = useState(emptyFilters);
  const [editing, setEditing] = useState(null);
  const [view, setView] = useState(localStorage.getItem('view') || 'board');
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [notice, setNotice] = useState('');
  const { tasks, stats, loading, error, setError, refresh } = useTasks(filters);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => localStorage.setItem('view', view), [view]);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''), 2500);
    return () => clearTimeout(timer);
  }, [notice]);

  const change = async (path, options, message) => {
    try {
      await api(path, options);
      setNotice(message);
      refresh();
    } catch (e) {
      setError(e.message);
    }
  };

  const update = (task, body) => change(`/tasks/${task._id}`, { method: 'PATCH', body }, 'Task updated');

  const remove = (task) => {
    if (window.confirm(`Delete "${task.title}"?`)) change(`/tasks/${task._id}`, { method: 'DELETE' }, 'Task deleted');
  };

  const renderCard = (task) => (
    <TaskCard
      key={task._id}
      task={task}
      onEdit={() => setEditing(task)}
      onDelete={() => remove(task)}
      onUpdate={(body) => update(task, body)}
    />
  );

  return (
    <>
      <Header user={user} theme={theme} onLogout={onLogout} onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')} />
      <div className="page">
        <section className="hero">
          <Blobs />
          <div className="hero-text">
            <h1>Make today count, {user.name.split(' ')[0]}</h1>
            <p>{new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
            <button className="pink" onClick={() => setEditing({})}>+ Add task</button>
          </div>
        </section>
        <Stats stats={stats} />
        <div className="toolbar">
          <Filters filters={filters} onChange={setFilters} categories={stats?.categories || []} />
          <div className="switch">
            {['board', 'list'].map((v) => (
              <button key={v} className={view === v ? '' : 'link'} onClick={() => setView(v)}>
                {v === 'board' ? 'Board' : 'List'}
              </button>
            ))}
          </div>
        </div>
        {error && <p className="error">{error} <button className="link" onClick={refresh}>Retry</button></p>}
        {loading ? (
          <p className="center">Loading tasks…</p>
        ) : tasks.length === 0 ? (
          <div className="center panel">
            <h3>No tasks to show</h3>
            <p className="muted">Add your first task or clear the filters.</p>
            <button onClick={() => setFilters(emptyFilters)}>Clear filters</button>
          </div>
        ) : view === 'board' ? (
          <Board tasks={tasks} renderCard={renderCard} onMove={update} />
        ) : (
          <section className="list">{tasks.map(renderCard)}</section>
        )}
        {editing && (
          <TaskForm
            task={editing}
            onClose={() => setEditing(null)}
            onSaved={() => {
              setEditing(null);
              setNotice('Task saved');
              refresh();
            }}
          />
        )}
        {notice && <div className="toast" role="status">{notice}</div>}
      </div>
      <Footer />
    </>
  );
}