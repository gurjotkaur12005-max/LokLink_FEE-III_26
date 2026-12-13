import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LOCS } from '../data/siteData';
import { useApp } from '../context/AppContext';
import { useForm } from '../hooks/useApi';
import { api } from '../services/api';
import { Field, Head, Icon } from '../components/Common';

const CATS = [['Damaged roads', 'pin'], ['Garbage accumulation', 'alert'], ['Water supply', 'shield'], ['Streetlight', 'clock'], ['Other civic issue', 'mark']];
export default function Complaint() {
  const { user, notify } = useApp();
  const f = useForm({ category: '', locality: user?.locality ?? '', address: '', title: '', description: '', name: user?.name ?? '', phone: user?.phone ?? '' }, (v) => {
    const e = {};
    if (!v.category) e.category = 'Choose the type of issue';
    if (v.locality.trim().length < 2) e.locality = 'Enter your locality';
    if (v.address.trim().length < 5) e.address = 'Add a street or landmark';
    if (v.title.trim().length < 5) e.title = 'Give the issue a short title';
    if (v.description.trim().length < 20) e.description = 'Describe the issue in at least 20 characters';
    if (v.name.trim().length < 2) e.name = 'Enter your name';
    if (!/^[6-9]\d{9}$/.test(v.phone)) e.phone = 'Enter a valid 10-digit mobile number';
    return e;
  });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);
  const [fail, setFail] = useState('');
  const submit = async (e) => {
    e.preventDefault(); f.touchAll();
    if (!f.valid) return;
    setBusy(true); setFail('');
    try { setDone(await api('/api/complaints', { method: 'POST', body: { ...f.values, email: user?.email ?? '' } })); notify('Complaint submitted'); }
    catch (x) { setFail(x.message); } finally { setBusy(false); }
  };
  const copy = async () => { try { await navigator.clipboard.writeText(done.id); notify('Tracking ID copied'); } catch { notify('Select the ID to copy it'); } };
  if (done) return (
    <div className="wrap narrow"><div className="panel success">
      <div className="tick"><Icon n="check" /></div><h2>Complaint received</h2><p>Keep this Tracking ID safe. You can use it any time to follow progress.</p>
      <div className="tid" onClick={copy} title="Copy">{done.id}</div>
      <div className="cta"><Link className="btn pri" to={'/track/' + done.id}>Track this complaint <Icon n="arrow" /></Link><button className="btn" onClick={copy}>Copy ID</button><button className="btn" onClick={() => { setDone(null); f.setValues((v) => ({ ...v, category: '', title: '', description: '', address: '' })); }}>File another</button></div>
    </div></div>
  );
  return (
    <div className="wrap narrow">
      <Head eyebrow="File a complaint" title="Report an issue" text="Tell us what is wrong and where. You will get a unique Tracking ID the moment you submit." />
      <form className="panel form" onSubmit={submit} noValidate>
        <div className={'field' + (f.error('category') ? ' bad' : '')}><span>What is the problem?</span>
          <div className="pills">{CATS.map(([c, ic]) => <button type="button" key={c} className={'pill' + (f.values.category === c ? ' on' : '')} onClick={() => f.setValues((v) => ({ ...v, category: c }))}><Icon n={ic} />{c}</button>)}</div>{f.error('category') && <em>{f.error('category')}</em>}</div>
        <div className="cols">
          <Field label="Locality" error={f.error('locality')}><input className="inp" list="locs" placeholder="e.g. Kothrud, Pune" {...f.bind('locality')} /></Field>
          <Field label="Street or landmark" error={f.error('address')}><input className="inp" placeholder="Near the temple on 5th Cross" {...f.bind('address')} /></Field>
        </div>
        <datalist id="locs">{LOCS.flatMap((l) => l.tags.map((t) => <option key={l.id + t} value={`${t}, ${l.name}`} />))}</datalist>
        <Field label="Issue title" error={f.error('title')}><input className="inp" placeholder="A short summary" {...f.bind('title')} /></Field>
        <Field label="Details" error={f.error('description')}><textarea className="inp" rows="4" placeholder="What happened, since when, and how it affects people" {...f.bind('description')} /></Field>
        <div className="cols">
          <Field label="Your name" error={f.error('name')}><input className="inp" autoComplete="name" {...f.bind('name')} /></Field>
          <Field label="Mobile number" error={f.error('phone')}><input className="inp" inputMode="numeric" maxLength="10" autoComplete="tel" {...f.bind('phone')} /></Field>
        </div>
        {fail && <p className="err-box">{fail}</p>}
        <button className="btn pri wide" disabled={busy}>{busy ? 'Submitting…' : 'Submit complaint'}</button>
      </form>
    </div>
  );
}
