import { useState } from 'react';
import { api } from '../api';
import Blobs from './Blobs.jsx';

export default function AuthForm({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      onLogin(await api(`/auth/${isRegister ? 'register' : 'login'}`, { method: 'POST', body: form }));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <main className="auth">
      <Blobs />
      <form className="panel" onSubmit={submit}>
        <h1>TaskPilot</h1>
        <p>{isRegister ? 'Create your account' : 'Log in to plan your day'}</p>
        {isRegister && <input name="name" placeholder="Name" value={form.name} onChange={update} required />}
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={update} required />
        <input name="password" type="password" placeholder="Password" minLength={8} value={form.password} onChange={update} required />
        {error && <p className="error">{error}</p>}
        <button disabled={busy}>{busy ? 'Please wait…' : isRegister ? 'Register' : 'Log in'}</button>
        <button type="button" className="link" onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? 'I already have an account' : 'Create an account'}
        </button>
      </form>
    </main>
  );
}