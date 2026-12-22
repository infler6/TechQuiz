'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Button } from './ui/button';
import { ThemeToggle } from './ThemeToggle';

const AuthContext = createContext(false);
export function useDemoAdmin() { return useContext(AuthContext); }

function protectedRoute(path: string) {
  return ['/admin', '/host', '/round-3/host', '/leaderboard', '/round-2/leaderboard'].some(route => path === route || path.startsWith(`${route}/`));
}

export function DemoAuth({ children }: { children: ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const loginPage = path === '/admin/login' || path === '/host/login';

  useEffect(() => {
    try { setAuthenticated(sessionStorage.getItem('techquiz-demo-admin') === 'active'); } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready && !authenticated && protectedRoute(path) && !loginPage) {
      router.replace(`/admin/login?next=${encodeURIComponent(path)}`);
    }
  }, [ready, authenticated, path, loginPage, router]);

  if (!ready) return <main className="panel">Loading demo session…</main>;
  if (loginPage) return <><div className="login-theme"><ThemeToggle /></div><main className="narrow">
    <div className="page-heading"><span className="eyebrow">ORGANIZER ACCESS</span><h1>Welcome back.</h1><p>Sign in to manage the quiz and host the final.</p></div>
    <section className="panel">
      <span className="badge">Prototype / simulated authentication</span>
      <form onSubmit={event => {
        event.preventDefault();
        if (!['admin', 'host'].includes(username.trim().toLowerCase()) || password !== 'techquiz-demo') {
          setError('The demo username or password is incorrect.');
          return;
        }
        try { sessionStorage.setItem('techquiz-demo-admin', 'active'); } catch {}
        setAuthenticated(true);
        setError('');
        setPassword('');
        const next = new URLSearchParams(window.location.search).get('next');
        const destination = next && ['/admin', '/host', '/round-3/host', '/leaderboard', '/round-2/leaderboard'].includes(next) ? next : username.trim().toLowerCase() === 'host' ? '/round-3/host' : '/admin';
        router.replace(destination);
      }}>
        <label htmlFor="admin-username">Username</label>
        <input id="admin-username" autoComplete="username" value={username} onChange={event => setUsername(event.target.value)} required />
        <label htmlFor="admin-password">Password</label>
        <input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={event => setPassword(event.target.value)} required />
        {error && <p role="alert">{error}</p>}
        <Button type="submit">Sign in</Button>
      </form>
      <p>Demo username <strong>admin</strong> or <strong>host</strong><br/>Password <strong>techquiz-demo</strong></p>
      <p>Both accounts share organizer access. This browser-only login simulates access and is unsuitable for protecting a real competition.</p>
      <a href="/">Return to participant home</a>
    </section>
  </main></>;
  if (protectedRoute(path) && !authenticated) return <main className="panel">Opening organizer login…</main>;
  return <AuthContext.Provider value={authenticated}>
    {authenticated && <div className="auth-bar"><span>Demo organizer session</span><Button variant="outline" onClick={() => {
      try { sessionStorage.removeItem('techquiz-demo-admin'); } catch {}
      setAuthenticated(false);
      router.replace('/admin/login');
    }}>Log out</Button></div>}
    {children}
  </AuthContext.Provider>;
}
