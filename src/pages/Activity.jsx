import { useApp } from '../context/AppContext';
import { useFetch } from '../hooks/useApi';
import { Count, Head, Icon, Notice, Skeleton, formatDate, formatDuration } from '../components/Common';

export default function Activity() {
  const { user } = useApp();
  const { data, loading, error, retry } = useFetch('/api/activity?email=' + encodeURIComponent(user.email));
  const last = data?.[0];
  return (
    <div className="wrap">
      <Head eyebrow="Activity tracker" title="Your account history" text={`Every sign-in and sign-out on ${user.email}, so you always know who has been in your account.`} />
      {loading && <Skeleton n={3} />}
      {error && <Notice icon="alert" title="We couldn’t load your activity" text={error} action="Try again" onAction={retry} />}
      {data && (
        <>
          <div className="stats3">
            <div className="card stat"><Icon n="user" /><b><Count to={data.length} /></b><span>Total login records</span></div>
            <div className="card stat"><Icon n="clock" /><b className="sm">{last ? formatDate(last.loginAt) : '–'}</b><span>Last login</span></div>
            <div className="card stat"><Icon n="shield" /><b className="sm">{data.filter((s) => !s.logoutAt).length ? 'Active now' : 'Signed out'}</b><span>Current status</span></div>
          </div>
          <h2 className="sec sm">Session history</h2>
          <div className="panel scroll"><table className="tbl"><thead><tr><th>#</th><th>Signed in</th><th>Signed out</th><th>Duration</th><th>Status</th></tr></thead>
            <tbody>{data.map((s, i) => <tr key={s.id} style={{ animationDelay: Math.min(i, 10) * 60 + 'ms' }}><td>{data.length - i}</td><td>{formatDate(s.loginAt)}</td><td>{s.logoutAt ? formatDate(s.logoutAt) : '–'}</td><td>{formatDuration(s.loginAt, s.logoutAt)}</td><td><span className={'badge ' + (s.logoutAt ? 's4' : 's1')}>{s.logoutAt ? 'Ended' : 'Active'}</span></td></tr>)}</tbody></table></div>
        </>
      )}
    </div>
  );
}
