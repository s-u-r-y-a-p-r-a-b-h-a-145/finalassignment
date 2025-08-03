'use client';
import styles from './page.module.css';
import Link from 'next/link';
import { useEffect, useState } from 'react';

// Client-side layout for session-aware navigation
export default function LayoutClient({ children }) {
  const [session, setSession] = useState(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const s = localStorage.getItem('session');
      setSession(s ? JSON.parse(s) : null);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('session');
    setSession(null);
    window.location.href = '/login';
  };

  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.navContent}>
          <div className={styles.navLogo}>
            <span></span> TaskShare
          </div>
          <div className={styles.navLinks}>
            <Link href="/" className={styles.navLink}>Home</Link>
            <Link href="/about" className={styles.navLink}>About</Link>
            <Link href="/users" className={styles.navLink}>Users</Link>
            {!session && <Link href="/login" className={styles.navLink}>Login</Link>}
            {session && (
              <>
                <span style={{ color: '#60a5fa', fontWeight: 600, marginLeft: 12 }}>
                  {session.role === 'admin' ? 'Admin' : 'User'}: @{session.username}
                </span>
                <button onClick={handleLogout} className={styles.navLink} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#fff', marginLeft: 10 }}>Logout</button>
              </>
            )}
          </div>
        </div>
      </nav>
      {children}
    </>
  );
}
