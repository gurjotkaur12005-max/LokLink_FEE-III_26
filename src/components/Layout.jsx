import { useEffect, useState } from 'react';
import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { Icon, Logo } from './Common';

const LINKS = [['/', 'Home'], ['/explore', 'Explore'], ['/complaint', 'Report'], ['/track', 'Track'], ['/schemes', 'Schemes']];

export function Layout() {
  const { user, sessionId, dispatch, notify } = useApp();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0 });
  }, [pathname]);

  useEffect(() => {
    const updateHeader = () => setSolid(window.scrollY > 14);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => window.removeEventListener('scroll', updateHeader);
  }, []);

  const signOut = async () => {
    await api('/api/auth/logout', { method: 'POST', body: { sessionId } }).catch(() => {});
    dispatch({ type: 'auth', user: null, sessionId: null });
    notify('You have been signed out');
    navigate('/');
  };

  return (
    <>
      <div className="bg" aria-hidden="true"><i className="blob b1" /><i className="blob b2" /><i className="blob b3" /></div>
      <header className={`top${solid ? ' solid' : ''}`}>
        <div className="wrap nav">
          <Link to="/" className="brand"><Logo /><b>Lok<span>Link</span></b></Link>
          <nav className={`links${menuOpen ? ' open' : ''}`}>
            {LINKS.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
            {user && <NavLink to="/activity">Activity</NavLink>}
            <div className="mob-cta">{user ? <button className="btn" onClick={signOut}>Sign out</button> : <Link className="btn pri" to="/auth">Sign in</Link>}</div>
          </nav>
          <div className="who">
            {user ? <><span className="avatar" title={user.name}>{user.name[0].toUpperCase()}</span><button className="btn sm" onClick={signOut}>Sign out</button></> : <Link className="btn pri sm" to="/auth">Sign in</Link>}
          </div>
          <button className={`burger${menuOpen ? ' on' : ''}`} aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><i /><i /></button>
        </div>
      </header>
      <main className="page" key={pathname.split('/')[1]}><Outlet /></main>
      <footer className="foot">
        <div className="wrap">
          <div><Link to="/" className="brand"><Logo /><b>Lok<span>Link</span></b></Link><p>Your locality, your voice. One place to report, explore and claim what is yours.</p></div>
          <div className="sos"><span>In an emergency call</span><b>112</b></div>
          <small>© 2026 LokLink. All rights reserved.</small>
        </div>
      </footer>
    </>
  );
}

export function Guard({ children }) {
  const { user } = useApp();
  return user ? children : <Navigate to="/auth" replace />;
}
