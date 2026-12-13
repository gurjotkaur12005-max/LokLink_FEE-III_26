import { AFTER_MIN, LOCS, SCHEMES, STAGES } from '../data/siteData.js';

const PREFIX = 'll:';
const pause = (ms = 360) => new Promise((resolve) => setTimeout(resolve, ms));

export const store = {
  get(key, fallback) {
    try {
      const saved = localStorage.getItem(PREFIX + key);
      return saved ? JSON.parse(saved) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      // Storage may be disabled in the browser. The page can still be viewed.
    }
  },
};

const makePasswordHash = async (value) => {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((part) => part.toString(16).padStart(2, '0')).join('');
};

const withProgress = (complaint) => {
  const minutes = (Date.now() - complaint.createdAt) / 60000;
  const stage = AFTER_MIN.reduce((current, threshold, index) => (minutes >= threshold ? index : current), 0);
  const history = AFTER_MIN.slice(0, stage + 1).map((minute, index) => ({
    status: STAGES[index],
    at: complaint.createdAt + minute * 60000,
  }));
  return { ...complaint, stage, history };
};

function error(message) {
  throw new Error(message);
}

async function demoRequest(path, method, body) {
  const url = new URL(path, window.location.origin);
  const parts = url.pathname.replace(/^\/api\/?/, '').split('/').filter(Boolean);
  const [resource, id] = parts;
  const query = (url.searchParams.get('q') || '').toLowerCase().trim();

  if (resource === 'stats') {
    const complaints = store.get('complaints', []).map(withProgress);
    return {
      localities: LOCS.length,
      schemes: SCHEMES.length,
      complaints: complaints.length,
      resolved: complaints.filter((item) => item.stage === 4).length,
    };
  }

  if (resource === 'localities') {
    return LOCS.filter((item) => [item.name, item.state, ...item.tags].join(' ').toLowerCase().includes(query));
  }

  if (resource === 'schemes') {
    return SCHEMES.filter((item) => [item.name, item.ministry, item.benefit, item.category].join(' ').toLowerCase().includes(query));
  }

  if (resource === 'complaints') {
    const all = store.get('complaints', []);
    if (method === 'POST') {
      const complaint = {
        ...body,
        id: `LL-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
        createdAt: Date.now(),
      };
      store.set('complaints', [complaint, ...all]);
      return withProgress(complaint);
    }
    if (id) {
      const complaint = all.find((item) => item.id === id.toUpperCase());
      return complaint ? withProgress(complaint) : error('No complaint matches this Tracking ID.');
    }
    const email = url.searchParams.get('email');
    return all.filter((item) => item.email && item.email === email).map(withProgress);
  }

  if (resource === 'auth') {
    const users = store.get('users', []);
    const sessions = store.get('sessions', []);

    if (id === 'logout') {
      store.set('sessions', sessions.map((session) => (
        session.id === body.sessionId ? { ...session, logoutAt: Date.now() } : session
      )));
      return { ok: true };
    }

    const email = body.email.trim().toLowerCase();
    let user = users.find((item) => item.email === email);
    const passwordHash = await makePasswordHash(body.password);

    if (id === 'register') {
      if (user) return error('An account with this email already exists. Please sign in.');
      user = {
        name: body.name.trim(),
        email,
        phone: body.phone,
        locality: body.locality.trim(),
        hash: passwordHash,
      };
      store.set('users', [...users, user]);
    } else if (!user || user.hash !== passwordHash) {
      return error('Incorrect email or password.');
    }

    const session = { id: Math.random().toString(36).slice(2), email, loginAt: Date.now(), logoutAt: null };
    store.set('sessions', [session, ...sessions]);
    const { hash, ...safeUser } = user;
    return { user: safeUser, sessionId: session.id };
  }

  if (resource === 'activity') {
    const email = url.searchParams.get('email');
    return store.get('sessions', []).filter((session) => session.email === email);
  }

  return error('Resource not found.');
}

// UI components use the same endpoint paths as a normal REST backend.
export async function api(path, options = {}) {
  const { method = 'GET', body } = options;
  const configuredBase = import.meta.env?.VITE_API_URL?.trim();

  if (configuredBase) {
    const response = await fetch(`${configuredBase.replace(/\/$/, '')}${path}`, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = await response.json().catch(() => null);
    if (!response.ok) throw new Error(data?.message || 'Something went wrong. Please try again.');
    return data;
  }

  await pause(320 + Math.random() * 180);
  return demoRequest(path, method.toUpperCase(), body);
}
