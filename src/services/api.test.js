import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { webcrypto } from 'node:crypto';
import { api } from './api';

function makeStorage() {
  const values = new Map();
  return {
    getItem: (key) => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: (key) => values.delete(key),
    clear: () => values.clear(),
  };
}

describe('LokLink demo API', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', makeStorage());
    vi.stubGlobal('window', { location: { origin: 'http://localhost:5173' } });
    vi.stubGlobal('crypto', webcrypto);
  });

  afterEach(() => vi.unstubAllGlobals());

  it('returns the locality list for a search request', async () => {
    const result = await api('/api/localities?q=pune');
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Pune');
  });

  it('creates a complaint and retrieves it using its Tracking ID', async () => {
    const created = await api('/api/complaints', {
      method: 'POST',
      body: {
        category: 'Damaged roads',
        locality: 'Patiala',
        address: 'Main market road',
        title: 'Road surface is damaged',
        description: 'The road surface has been damaged for several days.',
        name: 'Demo Resident',
        phone: '9876543210',
        email: 'resident@example.com',
      },
    });

    const found = await api(`/api/complaints/${created.id}`);
    expect(found.id).toBe(created.id);
    expect(found.title).toBe('Road surface is damaged');
    expect(found.stage).toBe(0);
  });

  it('registers an account and records the login session', async () => {
    const account = await api('/api/auth/register', {
      method: 'POST',
      body: {
        name: 'Demo Resident',
        email: 'resident@example.com',
        phone: '9876543210',
        locality: 'Patiala',
        password: 'LokLink@123',
      },
    });

    expect(account.user.email).toBe('resident@example.com');
    const sessions = await api('/api/activity?email=resident%40example.com');
    expect(sessions).toHaveLength(1);
    expect(sessions[0].id).toBe(account.sessionId);
  });
});
