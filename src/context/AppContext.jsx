import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { store } from '../services/api';

const AppContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case 'auth':
      return { ...state, user: action.user, sessionId: action.sessionId };
    case 'save':
      return {
        ...state,
        saved: state.saved.includes(action.id)
          ? state.saved.filter((id) => id !== action.id)
          : [...state.saved, action.id],
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, () => ({
    ...store.get('session', { user: null, sessionId: null }),
    saved: store.get('saved', []),
  }));
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);

  useEffect(() => store.set('saved', state.saved), [state.saved]);
  useEffect(() => {
    store.set('session', { user: state.user, sessionId: state.sessionId });
  }, [state.user, state.sessionId]);

  const notify = useCallback((message) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2600);
  }, []);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const value = useMemo(() => ({ ...state, dispatch, notify }), [state, notify]);

  return (
    <AppContext.Provider value={value}>
      {children}
      <div className={`toast${toast ? ' show' : ''}`} role="status" aria-live="polite">{toast}</div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside AppProvider');
  return context;
}
