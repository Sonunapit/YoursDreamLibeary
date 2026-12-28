import { Suspense, useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import dayjs from 'dayjs';
import { toggle } from '../app/store.js';
import { nav, site } from '../data/site.js';

export default function Layout({ user, dash, logout }) {
  const dark = useSelector((s) => s.theme.dark);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); localStorage.setItem('theme', dark ? 'dark' : 'light'); }, [dark]);
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);
  const links = nav.map(([to, label]) => <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'font-bold text-fuchsia-700 dark:text-fuchsia-300' : '')}>{label}</NavLink>);
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-white/20 bg-white/80 backdrop-blur dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 p-4">
          <Link to="/" className="text-lg font-extrabold">{site.name}</Link>
          <nav aria-label="Main" className="hidden gap-4 text-sm lg:flex">{links}</nav>
          <div className="flex items-center gap-4 text-xl">
            {user ? <><Link to={dash} className="text-sm font-semibold">Dashboard</Link><button onClick={logout} className="text-sm">Logout</button></>
              : <Link to="/login" className="text-sm font-semibold">Login</Link>}
            <button onClick={() => dispatch(toggle())} aria-label="Toggle dark mode">{dark ? <FiSun /> : <FiMoon />}</button>
            <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <FiX /> : <FiMenu />}</button>
          </div>
        </div>
        {open && <nav aria-label="Mobile" className="flex flex-col gap-3 p-4 lg:hidden">{links}</nav>}
      </header>
      <main><Suspense fallback={<div className="m-8 h-40 animate-pulse rounded-2xl bg-slate-300 dark:bg-slate-800" />}><Outlet /></Suspense></main>
      <footer className="mt-10 bg-slate-900 p-8 text-center text-sm text-slate-300">
        <p className="space-x-4">{[['/facilities', 'Facilities'], ['/contact', 'Contact'], ['/privacy', 'Privacy Policy'], ['/terms', 'Terms']].map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}</p>
        <p className="mt-3">© {dayjs().year()} {site.name}. Designed with ❤️</p>
      </footer>
    </>
  );
}
