import { useState, useEffect } from 'react';
import styles from '../styles/taskform.module.css';

/**
 * TaskForm - Add a new task (admin can assign, user can add for self)
 * @param {Object} props
 * @param {Function} props.onAdd - Callback to add task
 * @param {string[]} props.users - List of users (admin: all, user: self)
 * @param {boolean} props.isAdmin - Is current user admin
 */
export default function TaskForm({ onAdd, users, isAdmin }) {
  const [title, setTitle] = useState('');
  const [user, setUser] = useState(users[0] || '');
  const [error, setError] = useState('');

  useEffect(() => {
    setUser(users[0] || '');
  }, [users]);

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title: title.trim(), user });
    setTitle('');
    setUser(users[0] || '');
    setError('');
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className={styles.input}
        required
        maxLength={80}
        aria-label="Task title"
      />
      {isAdmin ? (
        <select
          className={styles.select}
          value={user}
          onChange={e => setUser(e.target.value)}
          aria-label="Assign to user"
        >
          {users.map(u => (
            <option key={u} value={u}>{u}</option>
          ))}
        </select>
      ) : (
        <input
          type="text"
          value={user}
          readOnly
          className={styles.input}
          style={{ background: '#f3f4f6', color: '#6366f1', fontWeight: 500, marginLeft: 8, width: 120 }}
          aria-label="Assigned user"
        />
      )}
      <button type="submit" className={styles.button}>
        Add Task
      </button>
      {error && (
        <span style={{ color: '#dc2626', fontWeight: 500, marginLeft: 12 }}>{error}</span>
      )}
    </form>
  );
}