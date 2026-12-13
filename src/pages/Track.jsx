import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { STAGES } from '../data/siteData';
import { useApp } from '../context/AppContext';
import { useFetch } from '../hooks/useApi';
import { Head, Icon, Notice, Skeleton, formatDate } from '../components/Common';

function Stepper({ c }) {
  return (
    <ol className="stepper" style={{ '--p': c.stage / (STAGES.length - 1) }}>
      {STAGES.map((s, i) => (
        <li key={s} className={i < c.stage ? 'done' : i === c.stage ? 'now' : ''} style={{ animationDelay: i * 140 + 'ms' }}>
          <i>{i <= c.stage ? <Icon n="check" /> : i + 1}</i><b>{s}</b><small>{c.history[i] ? formatDate(c.history[i].at) : 'Pending'}</small>
        </li>
      ))}
    </ol>
  );
}
export default function Track() {
  const { id } = useParams();
  const nav = useNavigate();
  const { user } = useApp();
  const [q, setQ] = useState(id ?? '');
  useEffect(() => setQ(id ?? ''), [id]);
  const one = useFetch(id ? '/api/complaints/' + encodeURIComponent(id) : null);
  const mine = useFetch(user ? '/api/complaints?email=' + encodeURIComponent(user.email) : null);
  const go = (e) => { e.preventDefault(); if (q.trim()) nav('/track/' + q.trim().toUpperCase()); };
  const c = one.data;
  return (
    <div className="wrap narrow">
      <Head eyebrow="Track complaint" title="Follow your report" text="Enter the Tracking ID you received when you filed the complaint." />
      <form className="search" onSubmit={go}><Icon n="search" /><input className="inp" value={q} onChange={(e) => setQ(e.target.value)} placeholder="LL-2026-XXXXXX" aria-label="Tracking ID" /><button className="btn pri sm">Track</button></form>
      {one.loading && <Skeleton n={2} />}
      {one.error && <Notice icon="alert" title="No complaint found" text={one.error} action="Try again" onAction={one.retry} />}
      {c && (
        <div className="panel detail">
          <div className="d-head"><div><span className="eyebrow">{c.category}</span><h2>{c.title}</h2></div><span className={'badge s' + c.stage}>{STAGES[c.stage]}</span></div>
          <Stepper c={c} />
          <ul className="rows"><li><b>Tracking ID</b><span>{c.id}</span></li><li><b>Location</b><span>{c.address}, {c.locality}</span></li><li><b>Filed on</b><span>{formatDate(c.createdAt)}</span></li><li><b>Details</b><span>{c.description}</span></li></ul>
        </div>
      )}
      {user && (
        <section className="mine"><h2 className="sec sm">Your complaints</h2>
          {mine.loading && <Skeleton n={2} />}
          {mine.error && <Notice icon="alert" title="Couldn’t load your complaints" text={mine.error} action="Try again" onAction={mine.retry} />}
          {mine.data?.length === 0 && <Notice icon="mark" title="No complaints yet" text="Complaints you file while signed in will appear here." action="Report an issue" onAction={() => nav('/complaint')} />}
          <div className="list">{mine.data?.map((x) => <Link key={x.id} to={'/track/' + x.id} className="row card"><div><b>{x.title}</b><small>{x.id} · {formatDate(x.createdAt)}</small></div><span className={'badge s' + x.stage}>{STAGES[x.stage]}</span></Link>)}</div>
        </section>
      )}
    </div>
  );
}
