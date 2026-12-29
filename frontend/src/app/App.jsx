import { lazy, useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { me, logout as logoutApi } from '../features/auth/api.js';
import { Route, Routes } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import DeveloperCredit from '../components/site/DeveloperCredit.jsx';

const Home = lazy(() => import('../pages/Home.jsx'));
const page = (name) => lazy(() => import('../pages/sections.jsx').then((m) => ({ default: m[name] })));
const routes = Object.entries({ about: 'About', facilities: 'Facilities', gallery: 'Gallery', plans: 'Plans', admission: 'Admission',
  testimonials: 'Testimonials', faq: 'Faq', contact: 'Contact', location: 'Location', privacy: 'Privacy', terms: 'Terms', '*': 'NotFound' })
  .map(([path, name]) => [path, page(name)]);

const Seats = lazy(() => import('../features/library/HomePage.jsx'));
const Auth = lazy(() => import('../features/auth/AuthPage.jsx'));
const Student = lazy(() => import('../features/dashboard/StudentDashboard.jsx'));
const Admin = lazy(() => import('../features/dashboard/AdminDashboard.jsx'));
const Settings = lazy(() => import('../features/seats/SettingsPage.jsx'));

const AppArea = ({ children }) => <div className="app-area mx-auto max-w-5xl space-y-8 p-4">{children}</div>;

export default function App() {
  const [user, setUser] = useState(undefined);
  const go = useNavigate();
  useEffect(() => { me().then((d) => setUser(d.user)).catch(() => setUser(null)); }, []);
  const logout = async () => { await logoutApi(); setUser(null); go('/'); };
  const dash = user?.role === 'admin' ? '/admin' : '/student';
  // session check hone tak protected page redirect nahi karte
  const only = (role, el) => (user === undefined ? <p className="p-6">Loading…</p>
    : user?.role === role ? <AppArea>{el}</AppArea> : <Navigate to="/login" />);
    return (
    <>
      <Routes>
        <Route element={<Layout user={user} dash={dash} logout={logout} />}>
          <Route path="seats" element={<AppArea><Seats user={user} /></AppArea>} />
          <Route path="login" element={user ? <Navigate to={dash} /> : <AppArea><Auth onLogin={setUser} /></AppArea>} />
          <Route path="student" element={only('student', <Student />)} />
          <Route path="admin" element={only('admin', <Admin />)} />
          <Route path="admin/settings" element={only('admin', <Settings />)} />
          <Route index element={<Home />} />
          {routes.map(([path, Page]) => <Route key={path} path={path} element={<Page />} />)}
        </Route>
      </Routes>
      <DeveloperCredit />
    </>
  );
}
