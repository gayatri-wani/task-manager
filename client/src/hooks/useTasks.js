import { useCallback, useEffect, useState } from 'react';
import { api } from '../api';

export function useTasks(filters) {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [version, setVersion] = useState(0);

  const refresh = useCallback(() => setVersion((v) => v + 1), []);

  useEffect(() => {
    let stale = false;
    const timer = setTimeout(async () => {
      try {
        const params = new URLSearchParams(Object.entries(filters).filter(([, v]) => v));
        const [list, summary] = await Promise.all([api(`/tasks?${params}`), api('/tasks/stats')]);
        if (stale) return;
        setTasks(list);
        setStats(summary);
        setError('');
      } catch (e) {
        if (!stale) setError(e.message);
      } finally {
        if (!stale) setLoading(false);
      }
    }, 300);
    return () => {
      stale = true;
      clearTimeout(timer);
    };
  }, [filters, version]);

  return { tasks, stats, loading, error, setError, refresh };
}