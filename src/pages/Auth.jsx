import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useForm } from '../hooks/useApi';
import { api } from '../services/api';
import { Field, Head } from '../components/Common';

const strength = (p) => [p.length >= 8, /[A-Z]/.test(p), /\d/.test(p), /[^A-Za-z0-9]/.test(p)].filter(Boolean).length;
export default function Auth() {
  const { user, dispatch, notify } = useApp();
  const nav = useNavigate();
  const [mode, setMode] = useState('login');
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState('');
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
  const login = useForm({ email: '', password: '' }, (v) => ({ ...(!emailOk(v.email) && { email: 'Enter a valid email address' }), ...(!v.password && { password: 'Enter your password' }) }));
  const reg = useForm({ name: '', email: '', phone: '', locality: '', password: '', confirm: '' }, (v) => {
    const e = {};
    if (v.name.trim().length < 2) e.name = 'Enter your full name';
    if (!emailOk(v.email)) e.email = 'Enter a valid email address';
    if (!/^[6-9]\d{9}$/.test(v.phone)) e.phone = 'Enter a valid 10-digit mobile number';
    if (v.locality.trim().length < 2) e.locality = 'Enter your home locality';
    if (strength(v.password) < 3) e.password = 'Use 8+ characters with a capital letter, number or symbol';
    if (v.confirm !== v.password) e.confirm = 'Passwords do not match';
    return e;
  });
  const f = mode === 'login' ? login : reg;
  useEffect(() => { if (user) nav('/activity', { replace: true }); }, [user]);
  const submit = async (e) => {
    e.preventDefault(); f.touchAll();
    if (!f.valid) return;
    setBusy(true); setFail('');
    try { const { user: u, sessionId } = await api('/api/auth/' + (mode === 'login' ? 'login' : 'register'), { method: 'POST', body: f.values }); dispatch({ type: 'auth', user: u, sessionId }); notify(`Welcome, ${u.name.split(' ')[0]}`); }
    catch (x) { setFail(x.message); setBusy(false); }
  };
  const sc = strength(reg.values.password);
  return (
    <div className="wrap narrow">
      <Head eyebrow="Your LokLink ID" title={mode === 'login' ? 'Welcome back' : 'Create your account'} text={mode === 'login' ? 'Sign in to see your complaints, saved schemes and activity.' : 'A few details are all it takes to get your personal LokLink account.'} />
      <div className="tabs"><button className={mode === 'login' ? 'on' : ''} onClick={() => { setMode('login'); setFail(''); }}>Sign in</button><button className={mode === 'register' ? 'on' : ''} onClick={() => { setMode('register'); setFail(''); }}>Register</button></div>
      <form className="panel form" onSubmit={submit} noValidate key={mode}>
        {mode === 'register' && <Field label="Full name" error={reg.error('name')}><input className="inp" autoComplete="name" {...reg.bind('name')} /></Field>}
        <Field label="Email" error={f.error('email')}><input className="inp" type="email" autoComplete="email" {...f.bind('email')} /></Field>
        {mode === 'register' && <div className="cols"><Field label="Mobile number" error={reg.error('phone')}><input className="inp" inputMode="numeric" maxLength="10" {...reg.bind('phone')} /></Field><Field label="Home locality" error={reg.error('locality')}><input className="inp" placeholder="e.g. Baner, Pune" {...reg.bind('locality')} /></Field></div>}
        <Field label="Password" error={f.error('password')}><input className="inp" type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} {...f.bind('password')} /></Field>
        {mode === 'register' && <><div className="str">{[1, 2, 3, 4].map((n) => <i key={n} className={n <= sc ? 'on s' + sc : ''} />)}</div><Field label="Confirm password" error={reg.error('confirm')}><input className="inp" type="password" autoComplete="new-password" {...reg.bind('confirm')} /></Field></>}
        {fail && <p className="err-box">{fail}</p>}
        <button className="btn pri wide" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}</button>
      </form>
    </div>
  );
}
