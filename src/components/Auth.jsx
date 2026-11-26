import { useState } from 'react';

export default function Auth({ mode, users, setUsers, onAuth }) {
  const signup = mode === 'signup';
  const [form, setForm] = useState({ name: '', email: '', pw: '' });
  const [error, setError] = useState('');
  const set = k => e => setForm({ ...form, [k]: e.target.value });

  const submit = e => {
    e.preventDefault();
    const email = form.email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid email address.');
    if (form.pw.length < 6) return setError('Use a password with at least 6 characters.');
    if (signup) {
      if (!form.name.trim()) return setError('Enter your name.');
      if (users[email]) return setError('That email already has an account. Log in instead.');
      setUsers({ ...users, [email]: { name: form.name.trim(), pw: form.pw } });
    } else if (!users[email] || users[email].pw !== form.pw) {
      return setError('Email or password is incorrect.');
    }
    onAuth(email);
  };

  return (
    <form className="auth" onSubmit={submit} noValidate>
      <h2>{signup ? 'Create your account' : 'Log in'}</h2>
      {signup && <div className="field"><label htmlFor="n">Name</label><input id="n" value={form.name} onChange={set('name')} autoComplete="name" /></div>}
      <div className="field"><label htmlFor="e">Email</label><input id="e" type="email" value={form.email} onChange={set('email')} autoComplete="email" /></div>
      <div className="field"><label htmlFor="p">Password</label><input id="p" type="password" value={form.pw} onChange={set('pw')} autoComplete={signup ? 'new-password' : 'current-password'} /></div>
      <div className="err" role="alert">{error}</div>
      <button className="btn" style={{ width: '100%' }}>{signup ? 'Create account' : 'Log in'}</button>
      <p className="meta">{signup ? <>Have an account? <a href="#/login">Log in</a></> : <>New here? <a href="#/signup">Create an account</a></>}</p>
      <p className="meta">Demo only: accounts are stored in your browser, not on a server.</p>
    </form>
  );
}
