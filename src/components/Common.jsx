import { useEffect, useRef, useState } from 'react';

const iconPaths = {
  pin: <><path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
  alert: <><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5M12 16h.01" /></>,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 5 5" /></>,
  scheme: <path d="m3 10 9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18" />,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  shield: <path d="m12 3 8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />,
  mark: <path d="M6 3h12v18l-6-4-6 4z" />,
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
};

export function Icon({ name, n = name, filled = false }) {
  const iconName = n;
  return (
    <svg className="ic" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconPaths[iconName] || null}
    </svg>
  );
}

export function Logo() {
  return (
    <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
      <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffc15e" /><stop offset="1" stopColor="#ff8f6b" /></linearGradient></defs>
      <circle cx="14.5" cy="20" r="9.5" fill="none" stroke="url(#loklink-mark)" strokeWidth="4" />
      <circle cx="25.5" cy="20" r="9.5" fill="none" stroke="#86e8c8" strokeWidth="4" opacity=".92" />
    </svg>
  );
}

export function Reveal({ children, delay = 0, className = '' }) {
  const element = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = element.current;
    if (!node) return undefined;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <div ref={element} className={`reveal${visible ? ' in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function Tilt({ children, className = '' }) {
  const element = useRef(null);

  const move = (event) => {
    const node = element.current;
    if (!node) return;
    const bounds = node.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    node.style.setProperty('--rx', `${(0.5 - y) * 9}deg`);
    node.style.setProperty('--ry', `${(x - 0.5) * 11}deg`);
    node.style.setProperty('--mx', `${x * 100}%`);
    node.style.setProperty('--my', `${y * 100}%`);
  };

  const reset = () => {
    element.current?.style.setProperty('--rx', '0deg');
    element.current?.style.setProperty('--ry', '0deg');
  };

  return <div ref={element} className={`tilt ${className}`} onMouseMove={move} onMouseLeave={reset}>{children}</div>;
}

export function Count({ to, decimals = 0, dec = decimals }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let frame;
    let start;
    const animate = (time) => {
      start ??= time;
      const progress = Math.min(1, (time - start) / 1300);
      setValue(to * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [to]);
  return <>{value.toLocaleString('en-IN', { maximumFractionDigits: dec, minimumFractionDigits: dec })}</>;
}

export function Skeleton({ count = 3, n = count }) {
  return <div className="skels">{Array.from({ length: n }, (_, index) => <div key={index} className="skel" style={{ animationDelay: `${index * 120}ms` }} />)}</div>;
}

export function Notice({ icon = 'search', title, text, action, onAction }) {
  return (
    <div className="notice panel">
      <div className="ibox"><Icon name={icon} /></div>
      <h3>{title}</h3><p>{text}</p>
      {action && <button className="btn" onClick={onAction}>{action}</button>}
    </div>
  );
}

export function Field({ label, error, children }) {
  return <label className={`field${error ? ' bad' : ''}`}><span>{label}</span>{children}{error && <em>{error}</em>}</label>;
}

export function Head({ eyebrow, title, text }) {
  return <header className="head"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p className="lead">{text}</p></header>;
}

export const formatDate = (time) => new Date(time).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
export const formatDuration = (start, end) => {
  const minutes = Math.max(0, Math.round(((end ?? Date.now()) - start) / 60000));
  return minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} h ${minutes % 60} min`;
};
export const formatSearch = (query, ...fields) => !query || fields.join(' ').toLowerCase().includes(query);
