import { useMemo, useState } from 'react';
import { EMERGENCY } from '../data/siteData';
import { useDebounce, useFetch } from '../hooks/useApi';
import { Count, Head, Icon, Notice, Skeleton, formatSearch } from '../components/Common';

function Meter({ pct, color }) { return <div className="meter"><i style={{ '--w': pct + '%', background: color }} /></div>; }
function Detail({ l }) {
  const [cat, col] = l.aqi <= 50 ? ['Good', '#86e8c8'] : l.aqi <= 100 ? ['Satisfactory', '#c9ec76'] : l.aqi <= 200 ? ['Moderate', '#ffc15e'] : ['Poor', '#ff8f6b'];
  return (
    <div className="panel detail">
      <div className="d-head"><div><span className="eyebrow">{l.state}</span><h2>{l.name}</h2></div><div className="tagrow">{l.tags.map((t) => <span key={t}>{t}</span>)}</div></div>
      <div className="metrics">
        <div className="m"><span>Population</span><b><Count to={l.pop} /></b></div>
        <div className="m"><span>Area</span><b><Count to={l.area} /> km²</b></div>
        <div className="m"><span>Water supply</span><b className="sm">{l.water}</b></div>
        <div className="m"><span>Electricity</span><b className="sm">{l.power}</b></div>
        <div className="m"><span>Cleanliness</span><b>{l.clean.toFixed(1)}<small> / 10</small></b><Meter pct={l.clean * 10} color="var(--mint)" /></div>
        <div className="m"><span>Air quality · {cat}</span><b>AQI {l.aqi}</b><Meter pct={Math.min(100, l.aqi / 3)} color={col} /></div>
        <div className="m"><span>Safety</span><b className="sm">{l.safety}</b><Meter pct={l.safety === 'High' ? 85 : 60} color="var(--sun)" /></div>
      </div>
      <div className="two">
        <div><h3>Local representatives</h3><ul className="rows">{l.reps.map(([r, o]) => <li key={r}><b>{r}</b><span>{o}</span></li>)}</ul></div>
        <div><h3>Emergency contacts</h3><div className="sos-grid">{EMERGENCY.map(([n, c]) => <a key={n} href={'tel:' + c}><Icon n="phone" /><span>{n}</span><b>{c}</b></a>)}</div></div>
      </div>
    </div>
  );
}
export default function Explorer() {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(null);
  const dq = useDebounce(q);
  const { data, loading, error, retry } = useFetch('/api/localities?q=' + encodeURIComponent(dq));
  const cur = useMemo(() => data?.find((l) => l.id === sel) ?? data?.[0], [data, sel]);
  return (
    <div className="wrap">
      <Head eyebrow="Locality Explorer" title="Know your neighbourhood" text="Search a village, city, ward or locality to see how it is doing, who represents it and who to call." />
      <div className="search"><Icon n="search" /><input className="inp" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by city, state or locality, for example Kothrud" aria-label="Search localities" />{q !== dq && <span className="spin" />}</div>
      {loading && <Skeleton n={3} />}
      {error && <Notice icon="alert" title="We couldn’t load localities" text={error} action="Try again" onAction={retry} />}
      {!loading && !error && data.length === 0 && <Notice title="No locality found" text={`Nothing matches “${dq}”. Check the spelling or try a nearby city or ward.`} action="Clear search" onAction={() => setQ('')} />}
      {!loading && !error && data.length > 0 && (
        <>
          <div className="chips">{data.map((l) => <button key={l.id} className={'chip' + (cur?.id === l.id ? ' on' : '')} onClick={() => setSel(l.id)}>{l.name}<small>{l.state}</small></button>)}</div>
          <Detail key={cur.id} l={cur} />
        </>
      )}
    </div>
  );
}
