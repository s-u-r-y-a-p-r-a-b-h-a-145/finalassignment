'use client';
import { useEffect, useState } from 'react';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';
import styles from './page.module.css';

const USERS = ['Alice', 'Bob', 'Charlie', 'Dana'];

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [session, setSession] = useState(null);

  // Fetch tasks from API
  useEffect(() => {
    fetch('/api/tasks')
      .then(res => res.json())
      .then(setTasks);
    // Session logic remains localStorage for now
    const s = localStorage.getItem('session');
    setSession(s ? JSON.parse(s) : null);
  }, []);

  // Add a new task
  const handleAdd = async (task) => {
    let assignedUser = task.user;
    if (session && session.role !== 'admin') {
      assignedUser = session.username ? session.username.trim() : '';
    } else if (assignedUser) {
      assignedUser = assignedUser.trim();
    }
    const newTask = {
      id: Date.now(),
      title: task.title,
      user: assignedUser,
      done: false,
    };
    await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newTask),
    });
    setTasks([...tasks, newTask]);
  };

  // Toggle completion
  const toggleDone = async (id) => {
    const updated = tasks.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task
    );
    await fetch('/api/tasks', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, update: { done: !tasks.find(t => t.id === id).done } }),
    });
    setTasks(updated);
  };

  // Delete a task
  const handleDelete = async (id) => {
    await fetch('/api/tasks', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Start editing a task
  const handleEditStart = (id) => {
    setEditingId(id);
  };

  // Save edited task
  const handleEditSave = async (id, newTitle, newUser) => {
    let assignedUser = newUser;
    if (session && session.role !== 'admin') {
      assignedUser = session.username ? session.username.trim() : '';
    } else if (assignedUser) {
      assignedUser = assignedUser.trim();
    }
    await fetch('/api/tasks', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, update: { title: newTitle, user: assignedUser } }),
    });
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, title: newTitle, user: assignedUser } : task
    ));
    setEditingId(null);
  };

  const handleEditCancel = () => {
    setEditingId(null);
  };

  // Filter tasks: admin sees all, user sees only their tasks
  let filteredTasks = tasks;
  let userMessage = null;
  let adminUserTaskSummary = null;

  if (session && session.username && session.role !== 'admin') {
    const normalizedUsername = session.username.trim().toLowerCase();
    filteredTasks = tasks.filter((task) =>
      typeof task.user === 'string' &&
      task.user.trim().toLowerCase() === normalizedUsername
    );
    userMessage = `Tasks for you, @${session.username}`;
  } else if (session && session.role === 'admin') {
    adminUserTaskSummary = (
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ color: '#6366f1', fontWeight: 600, marginBottom: 8 }}>User Task Overview</h3>
        <ul style={{ background: '#f8fafc', borderRadius: 8, padding: 16, boxShadow: '0 2px 8px rgba(99,102,241,0.07)' }}>
          {USERS.map(user => {
            const normalizedUser = user.trim().toLowerCase();
            const userTasks = tasks.filter(t =>
              typeof t.user === 'string' &&
              t.user.trim().toLowerCase() === normalizedUser
            );
            return (
              <li key={user} style={{ marginBottom: 8, color: '#3b3b5c' }}>
                <b>@{user}</b>: {userTasks.length} task{userTasks.length !== 1 ? 's' : ''}
                {userTasks.length > 0 && (
                  <ul style={{ marginLeft: 16, marginTop: 4, color: '#6366f1', fontSize: 15 }}>
                    {userTasks.map(t => (
                      <li key={t.id}>{t.title} {t.done ? '(done)' : ''}</li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  return (
    <main className={styles.container}>
      <h1 className={styles.heading}>📝 Task Sharing App</h1>

      {userMessage && (
        <div style={{
          textAlign: 'center',
          color: '#6366f1',
          fontWeight: 600,
          marginBottom: 16,
          fontSize: '1.2rem',
          letterSpacing: '0.5px'
        }}>{userMessage}</div>
      )}
      {adminUserTaskSummary}

      {/* Task creation form: admin can assign, user can only add for self */}
      <div className={styles.formContainer}>
        <TaskForm
          onAdd={handleAdd}
          users={session && session.role === 'admin' ? USERS : [session?.username]}
          isAdmin={session && session.role === 'admin'}
        />
      </div>

      {/* Task list */}
      <ul className={styles.taskList}>
        {(session && filteredTasks.length === 0) && (
          <li style={{
            textAlign: 'center',
            color: '#a1a1aa',
            padding: 24,
            background: '#23272f',
            borderRadius: 10,
            boxShadow: '0 2px 8px #18181b'
          }}>No tasks found.</li>
        )}
        {filteredTasks.map((task) => (
          <li key={task.id} className={styles.taskItem}>
            <TaskCard
              task={task}
              editing={editingId === task.id}
              users={session && session.role === 'admin' ? USERS : [session?.username]}
              onToggleDone={() => toggleDone(task.id)}
              onDelete={() => handleDelete(task.id)}
              onEditStart={() => handleEditStart(task.id)}
              onEditSave={handleEditSave}
              onEditCancel={handleEditCancel}
            />
          </li>
        ))}
      </ul>
    </main>
  );
}