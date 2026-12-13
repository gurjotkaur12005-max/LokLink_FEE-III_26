import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout, Guard } from './components/Layout';

const Home = lazy(() => import('./pages/Home'));
const Explorer = lazy(() => import('./pages/Explore'));
const Complaint = lazy(() => import('./pages/Complaint'));
const Track = lazy(() => import('./pages/Track'));
const Schemes = lazy(() => import('./pages/Schemes'));
const Auth = lazy(() => import('./pages/Auth'));
const Activity = lazy(() => import('./pages/Activity'));

function PageLoading() {
  return <div className="wrap page-loading"><div className="eyebrow">LokLink</div><h2>Loading your page…</h2></div>;
}

export default function App() {
  return (
    <AppProvider>
      <Suspense fallback={<PageLoading />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="explore" element={<Explorer />} />
            <Route path="complaint" element={<Complaint />} />
            <Route path="track" element={<Track />} />
            <Route path="track/:id" element={<Track />} />
            <Route path="schemes" element={<Schemes />} />
            <Route path="auth" element={<Auth />} />
            <Route path="activity" element={<Guard><Activity /></Guard>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </AppProvider>
  );
}
