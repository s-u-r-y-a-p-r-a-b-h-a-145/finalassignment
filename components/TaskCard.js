import { useState } from 'react';
import styles from '../styles/taskcard.module.css';

/**
 * TaskCard - Displays a single task, supports editing, completion, and assignment
 * @param {Object} props
 * @param {Object} props.task - Task object
 * @param {boolean} props.editing - Is this task being edited?
 * @param {string[]} props.users - List of users
 * @param {Function} props.onToggleDone - Toggle completion
 * @param {Function} props.onDelete - Delete task
 * @param {Function} props.onEditStart - Start editing
 * @param {Function} props.onEditSave - Save edit
 * @param {Function} props.onEditCancel - Cancel edit
 */
export default function TaskCard({
  task,
  editing = false,
  users = [],
  onToggleDone,
  onDelete,
  onEditStart,
  onEditSave,
  onEditCancel,
}) {
  const [editTitle, setEditTitle] = useState(task.title);
  const [editUser, setEditUser] = useState(task.user);

  // Save edit
  const handleSave = (e) => {
    e.preventDefault();
    if (!editTitle.trim()) return;
    onEditSave(task.id, editTitle.trim(), editUser);
  };

  if (editing) {
    return (
      <form className={styles.card} onSubmit={handleSave} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <input
          className={styles.input}
          value={editTitle}
          onChange={e => setEditTitle(e.target.value)}
          maxLength={80}
          required
          style={{ flex: 1 }}
        />
        <select
          className={styles.select}
          value={editUser}
          onChange={e => setEditUser(e.target.value)}
        >
          {users.map(u => (
            <option key={u} value={u}>{u}</option>
          ))}
        </select>
        <button type="submit" className={styles.button} title="Save">💾</button>
        <button type="button" className={styles.button} onClick={onEditCancel} title="Cancel">✖</button>
      </form>
    );
  }

  return (
    <div className={styles.card}>
      <span
        className={task.done ? styles.done : styles.title}
        onClick={onToggleDone}
        style={{ cursor: 'pointer', flex: 1 }}
        title={task.done ? 'Mark as pending' : 'Mark as done'}
      >
        {task.title}
      </span>
      <span className={styles.user} title="Assigned user" style={{ marginLeft: 12, color: '#6366f1', fontWeight: 500 }}>
        @{task.user}
      </span>
      <button className={styles.button} onClick={onEditStart} title="Edit" style={{ marginLeft: 10 }}>
        ✏️
      </button>
      <button className={styles.button} onClick={onDelete} title="Delete" style={{ marginLeft: 4 }}>
        🗑️
      </button>
    </div>
  );
}
