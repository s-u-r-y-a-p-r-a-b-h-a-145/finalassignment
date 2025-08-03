// About Page - Professional GitHub-style
export default function About() {
  return (
    <main style={{ maxWidth: 700, margin: '3rem auto', background: '#fff', borderRadius: 16, boxShadow: '0 4px 24px rgba(0,0,0,0.07)', padding: '2.5rem 2rem' }}>
      <h1 style={{ fontSize: '2rem', color: '#6366f1', marginBottom: 16 }}>About TaskShare</h1>
      <p style={{ fontSize: 18, color: '#444', lineHeight: 1.7 }}>
        <b>TaskShare</b> is a modern, local-only task sharing app built with Next.js (App Router) and React. It allows you to create, assign, edit, and manage tasks collaboratively—no login required. All data is stored in your browser for privacy and speed.
      </p>
      <ul style={{ marginTop: 24, color: '#3b3b5c', fontSize: 16 }}>
        <li>📝 Create, edit, and delete tasks</li>
        <li>👥 Assign tasks to users</li>
        <li>✅ Mark tasks as completed or pending</li>
        <li>💾 Data stored in localStorage</li>
        <li>🎨 Clean, professional UI</li>
      </ul>
      <p style={{ marginTop: 32, color: '#888' }}>
        <i>Inspired by real-world GitHub project structure and best practices.</i>
      </p>
    </main>
  );
}
