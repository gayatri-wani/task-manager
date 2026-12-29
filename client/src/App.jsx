import { useEffect, useState } from 'react';
import { api } from './api';
import AuthForm from './components/AuthForm.jsx';
import Dashboard from './components/Dashboard.jsx';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('token')));
  const [error, setError] = useState('');

  useEffect(() => {
    if (!localStorage.getItem('token')) return;
    api('/auth/me').then(setUser).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, []);

  const login = ({ token, user }) => {
    localStorage.setItem('token', token);
    setError('');
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  if (loading) return <p className="center">Loading your workspace…</p>;
  if (error) return <p className="center error">{error}</p>;
  return user ? <Dashboard user={user} onLogout={logout} /> : <AuthForm onLogin={login} />;
}