// Users Page - Professional GitHub-style
const USERS = ['Alice', 'Bob', 'Charlie', 'Dana'];

export default function Users() {
  return (
    <main style={{ maxWidth: 600, margin: '3rem auto', background: '#fff', borderRadius: 16, boxShadow: '0 4px 24px rgba(0,0,0,0.07)', padding: '2.5rem 2rem' }}>
      <h1 style={{ fontSize: '2rem', color: '#6366f1', marginBottom: 16 }}>Users</h1>
      <ul style={{ fontSize: 18, color: '#444', lineHeight: 2 }}>
        {USERS.map(user => (
          <li key={user} style={{ padding: '8px 0', borderBottom: '1px solid #e0e7ff' }}>
            <span style={{ color: '#60a5fa', fontWeight: 600 }}>@{user}</span>
          </li>
        ))}
      </ul>
      <p style={{ marginTop: 32, color: '#888' }}>
        <i>Users are local and for demo only. No authentication required.</i>
      </p>
    </main>
  );
}
