// Admin & User Login Page
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const USERS = [
  { username: 'admin', password: 'admin123', role: 'admin' },
  { username: 'Alice', password: 'alice123', role: 'user' },
  { username: 'Bob', password: 'bob123', role: 'user' },
  { username: 'Charlie', password: 'charlie123', role: 'user' },
  { username: 'Dana', password: 'dana123', role: 'user' },
];

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    const found = USERS.find(u => u.username === username && u.password === password);
    if (!found) {
      setError('Invalid credentials');
      return;
    }
    // Save session to localStorage
    localStorage.setItem('session', JSON.stringify({ username: found.username, role: found.role }));
    // Redirect to home
    router.push('/');
  };

  return (
    <main style={{ maxWidth: 400, margin: '4rem auto', background: '#fff', borderRadius: 14, boxShadow: '0 4px 24px rgba(0,0,0,0.07)', padding: '2.5rem 2rem' }}>
      <h1 style={{ fontSize: '2rem', color: '#6366f1', marginBottom: 24, textAlign: 'center' }}>Login</h1>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          style={{ padding: '12px 14px', borderRadius: 8, border: '1.5px solid #a5b4fc', fontSize: 17 }}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{ padding: '12px 14px', borderRadius: 8, border: '1.5px solid #a5b4fc', fontSize: 17 }}
          required
        />
        {error && <div style={{ color: '#dc2626', fontWeight: 500, marginBottom: 8 }}>{error}</div>}
        <button type="submit" style={{ background: 'linear-gradient(90deg, #6366f1 0%, #60a5fa 100%)', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 600, fontSize: 17, cursor: 'pointer' }}>Login</button>
      </form>
      <div style={{ marginTop: 24, color: '#888', fontSize: 15, textAlign: 'center' }}>
        <div>Demo Admin: <b>admin / admin123</b></div>
        <div>Demo User: <b>Alice / alice123</b></div>
      </div>
    </main>
  );
}
