import { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { useFetch } from '../hooks/useApi';
import { Head, Icon, Notice, Reveal, Skeleton, Tilt, formatSearch } from '../components/Common';

export default function Schemes() {
  const { saved, dispatch, notify } = useApp();
  const { data, loading, error, retry } = useFetch('/api/schemes');
  const [q, setQ] = useState('');
  const [tab, setTab] = useState('all');
  const [openId, setOpenId] = useState(null);
  const shown = useMemo(() => (data ?? []).filter((s) => (tab === 'all' || saved.includes(s.id)) && formatSearch(q.toLowerCase().trim(), s.name, s.ministry, s.benefit, s.category)), [data, q, tab, saved]);
  const toggle = (s) => { dispatch({ type: 'save', id: s.id }); notify(saved.includes(s.id) ? 'Removed from saved' : 'Scheme saved'); };
  return (
    <div className="wrap">
      <Head eyebrow="Government schemes" title="Discover benefits" text="Search by scheme name, ministry or benefit, read the details and save what matters to you." />
      <div className="search"><Icon n="search" /><input className="inp" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try “health”, “Finance” or “pension”" aria-label="Search schemes" /></div>
      <div className="tabs"><button className={tab === 'all' ? 'on' : ''} onClick={() => setTab('all')}>All schemes</button><button className={tab === 'saved' ? 'on' : ''} onClick={() => setTab('saved')}>Saved <b>{saved.length}</b></button></div>
      {loading && <Skeleton n={4} />}
      {error && <Notice icon="alert" title="We couldn’t load schemes" text={error} action="Try again" onAction={retry} />}
      {!loading && !error && shown.length === 0 && <Notice icon={tab === 'saved' ? 'mark' : 'search'} title={tab === 'saved' ? 'Nothing saved yet' : 'No schemes found'} text={tab === 'saved' ? 'Tap the bookmark on any scheme to keep it here.' : 'Try a different word, such as a ministry or a benefit.'} action={tab === 'saved' ? 'Browse schemes' : 'Clear search'} onAction={() => { setTab('all'); setQ(''); }} />}
      <div className="grid3">
        {shown.map((s, i) => (
          <Reveal key={s.id} delay={(i % 3) * 80}><Tilt className="full"><article className="card scheme">
            <div className="s-top"><span className="tag">{s.category}</span><button className={'save' + (saved.includes(s.id) ? ' on' : '')} onClick={() => toggle(s)} aria-label="Save scheme" aria-pressed={saved.includes(s.id)}><Icon n="mark" filled={saved.includes(s.id)} /></button></div>
            <h3>{s.name}</h3><small>{s.ministry}</small><p>{s.benefit}</p>
            {openId === s.id && <div className="more"><p><b>Who can apply</b>{s.eligibility}</p><p><b>How to apply</b>{s.apply}</p></div>}
            <button className="link" onClick={() => setOpenId(openId === s.id ? null : s.id)}>{openId === s.id ? 'Hide details' : 'View details'} <Icon n="arrow" /></button>
          </article></Tilt></Reveal>
        ))}
      </div>
    </div>
  );
}
