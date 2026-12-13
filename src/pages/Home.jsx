import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useApi';
import { Count, Icon, Reveal, Tilt } from '../components/Common';

const QUICK = [
  ['/track', 'search', 'Track a complaint', 'Follow your report step by step with its Tracking ID.'],
  ['/explore', 'pin', 'Explore your locality', 'Population, water, air quality, safety and more.'],
  ['/complaint', 'alert', 'Report an issue', 'Roads, garbage, water supply and streetlights.'],
  ['/schemes', 'scheme', 'Discover schemes', 'Find government benefits that fit your life.'],
];
const TAGS = ['Damaged roads', 'Garbage collection', 'Water supply', 'Streetlights', 'Air quality', 'Local representatives', 'Emergency contacts', 'Government schemes'];
export default function Home() {
  const { data } = useFetch('/api/stats');
  const stats = [['Localities covered', data?.localities], ['Schemes listed', data?.schemes], ['Complaints filed', data?.complaints], ['Complaints resolved', data?.resolved]];
  return (
    <>
      <section className="wrap hero">
        <div>
          <span className="eyebrow pop">Citizen services, simplified</span>
          <h1 className="hero-t">{'Your Locality, Your Voice'.split(' ').map((w, i) => <span key={i} style={{ animationDelay: 150 + i * 130 + 'ms' }}>{w}&nbsp;</span>)}</h1>
          <p className="lead fade" style={{ animationDelay: '700ms' }}>LokLink brings your neighbourhood into one place. Report civic problems, follow them until they are fixed, learn about your locality and find the government schemes made for you.</p>
          <div className="cta fade" style={{ animationDelay: '850ms' }}>
            <Link className="btn pri" to="/complaint">Report an issue <Icon n="arrow" /></Link>
            <Link className="btn" to="/explore">Explore your locality</Link>
          </div>
        </div>
        <div className="orbit" aria-hidden="true">
          <svg viewBox="0 0 400 400">
            {[60, 105, 150, 195].map((r, i) => <circle key={r} cx="200" cy="200" r={r} className="ring" style={{ animationDelay: i * 0.6 + 's' }} />)}
            <g className="float"><circle cx="200" cy="200" r="34" fill="url(#lg)" /><path d="M200 218s-12-9.5-12-18a12 12 0 0124 0c0 8.5-12 18-12 18z" fill="#3a2a22" /><circle cx="200" cy="200" r="4.5" fill="#ffc15e" /></g>
            <g className="float d2"><circle cx="92" cy="130" r="14" fill="#86e8c8" /><circle cx="92" cy="130" r="5" fill="#2f4b5c" /></g>
            <g className="float d3"><circle cx="318" cy="168" r="12" fill="#ff8f6b" /><circle cx="318" cy="168" r="4.5" fill="#2f4b5c" /></g>
            <g className="float d4"><circle cx="262" cy="316" r="15" fill="#ffc15e" /><circle cx="262" cy="316" r="5" fill="#2f4b5c" /></g>
          </svg>
        </div>
      </section>
      <section className="wrap grid4">
        {QUICK.map(([to, ic, t, d], i) => (
          <Reveal key={to} delay={i * 90}><Tilt><Link to={to} className="card qk"><div className="ibox"><Icon n={ic} /></div><h3>{t}</h3><p>{d}</p><span className="go">Open <Icon n="arrow" /></span></Link></Tilt></Reveal>
        ))}
      </section>
      <div className="marq" aria-hidden="true"><div>{[...TAGS, ...TAGS].map((t, i) => <span key={i}>{t}</span>)}</div></div>
      <section className="wrap stats">
        {stats.map(([l, v], i) => <Reveal key={l} delay={i * 80} className="stat"><b>{v == null ? '–' : <Count to={v} />}</b><span>{l}</span></Reveal>)}
      </section>
      <section className="wrap">
        <Reveal><h2 className="sec">From problem to resolution in three steps</h2></Reveal>
        <div className="steps">
          {[['Report', 'Describe the issue, pin the locality and receive a unique Tracking ID.'], ['Follow', 'Watch your complaint move from received to resolved in real time.'], ['Benefit', 'Explore your locality and save government schemes for later.']].map(([t, d], i) => (
            <Reveal key={t} delay={i * 120} className="card step"><em>0{i + 1}</em><h3>{t}</h3><p>{d}</p></Reveal>
          ))}
        </div>
      </section>
      <section className="wrap">
        <Reveal className="band"><div><h2>Create your LokLink ID</h2><p>Keep every complaint, saved scheme and session in one personal account.</p></div><Link className="btn pri" to="/auth">Get started <Icon n="arrow" /></Link></Reveal>
      </section>
    </>
  );
}
