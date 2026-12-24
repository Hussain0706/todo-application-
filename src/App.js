// ============================================================
// App.js — Main Classic To-Do List Application
// ============================================================
// Manages:
//   - Adding, deleting, toggling, and editing tasks
//   - Saving and loading tasks via localStorage
//   - Filtering tasks (All / Pending / Completed)
//   - Live task counters & completion progress
//   - Clearing all completed tasks in one click
// ============================================================

import React, { useState, useEffect } from 'react';
import Task from './Task';
import './App.css';

// Key used to store tasks inside browser localStorage
const STORAGE_KEY = 'todo-tasks';

// Helper: safely read saved tasks from localStorage on startup
function loadInitialTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    // If stored data is corrupted, start cleanly with an empty list
    return [];
  }
}

// Helper: format today's date in a classic editorial style
function getFormattedDate() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function App() {
  // ── State Management ────────────────────────────────────────

  // Current text inside the "New Task" input field
  const [inputValue, setInputValue] = useState('');

  // Array of task objects: { id, text, completed }
  // Uses a lazy initializer so localStorage is read only once on mount
  const [tasks, setTasks] = useState(loadInitialTasks);

  // Active filter tab: 'all' | 'pending' | 'completed'
  const [filter, setFilter] = useState('all');

  // ID of the task currently in edit mode (null when not editing)
  const [editId, setEditId] = useState(null);

  // Temporary text while editing a task
  const [editText, setEditText] = useState('');

  // ── Side Effects ────────────────────────────────────────────

  // Automatically save tasks to localStorage whenever tasks change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [tasks]);

  // ── Event Handlers ──────────────────────────────────────────

  // Add a new task when the form is submitted (button click or Enter key)
  const handleAddTask = (e) => {
    e.preventDefault(); // Prevent default page reload on form submit

    const trimmed = inputValue.trim();
    if (!trimmed) return; // Ignore empty or whitespace-only input

    const newTask = {
      id: Date.now(), // Unique timestamp ID
      text: trimmed,
      completed: false,
    };

    // Add new task without mutating the existing state array
    setTasks([...tasks, newTask]);
    setInputValue(''); // Clear the input field
  };

  // Toggle a task between completed and pending
  const handleToggle = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );

    // Exit edit mode if the user completes the task currently being edited
    if (editId === id) {
      setEditId(null);
      setEditText('');
    }
  };

  // Delete a single task by ID
  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));

    if (editId === id) {
      setEditId(null);
      setEditText('');
    }
  };

  // Enter edit mode for a task
  const handleEditStart = (id, currentText) => {
    setEditId(id);
    setEditText(currentText);
  };

  // Save the edited task text
  const handleEditSave = (id) => {
    const trimmed = editText.trim();
    if (!trimmed) return; // Do not save empty text

    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: trimmed } : task
      )
    );

    setEditId(null);
    setEditText('');
  };

  // Cancel editing and discard unsaved changes
  const handleEditCancel = () => {
    setEditId(null);
    setEditText('');
  };

  // Remove all completed tasks at once
  const handleClearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed));
    if (editId !== null) {
      setEditId(null);
      setEditText('');
    }
  };

  // ── Derived Values ──────────────────────────────────────────

  // Filter tasks based on the selected tab
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'pending') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true; // 'all'
  });

  const totalCount = tasks.length;
  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = totalCount - completedCount;
  const completionPercent =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  // Filter tab definitions with live counts
  const filterTabs = [
    { key: 'all', label: 'All', count: totalCount },
    { key: 'pending', label: 'Pending', count: pendingCount },
    { key: 'completed', label: 'Completed', count: completedCount },
  ];

  // Contextual empty-state copy for each filter view
  const emptyMessages = {
    all: {
      heading: 'No tasks recorded yet.',
      detail: 'Use the form above to add your first entry to the ledger.',
    },
    pending: {
      heading: 'No pending tasks remaining.',
      detail: 'All recorded items are currently marked complete.',
    },
    completed: {
      heading: 'No completed tasks yet.',
      detail: 'Select the checkmark next to any task once finished.',
    },
  };

  const currentDate = getFormattedDate();

  // ── Render ──────────────────────────────────────────────────

  return (
    <div className="site-shell">
      {/* ── Classic Full-Width Masthead Header ── */}
      <header className="site-masthead">
        <div className="masthead-inner">
          <div className="brand-group">
            {/* Simple classic crest icon */}
            <div className="brand-emblem" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
            </div>
            <div>
              <h1 className="site-title">The Daily Ledger</h1>
              <p className="site-subtitle">Classic Personal To-Do List</p>
            </div>
          </div>

          <time className="masthead-date">{currentDate}</time>
        </div>
      </header>

      {/* ── Main Centered Classic Paper Card ── */}
      <main className="main-content">
        <section className="ledger-card" aria-label="Task Register">
          {/* Card Heading */}
          <div className="ledger-heading">
            <div>
              <h2 className="section-title">Task Register</h2>
              <p className="section-note">
                Record, track, and complete your daily priorities.
              </p>
            </div>
            {totalCount > 0 && (
              <span className="progress-label">
                {completionPercent}% complete
              </span>
            )}
          </div>

          {/* ── Summary Ledger Counters ── */}
          <div className="summary-strip" aria-label="Task summary counts">
            <div className="summary-cell">
              <span className="summary-value summary-total">{totalCount}</span>
              <span className="summary-label">Total</span>
            </div>
            <div className="summary-cell">
              <span className="summary-value summary-pending">
                {pendingCount}
              </span>
              <span className="summary-label">Pending</span>
            </div>
            <div className="summary-cell">
              <span className="summary-value summary-done">
                {completedCount}
              </span>
              <span className="summary-label">Completed</span>
            </div>
          </div>

          {/* Subtle progress bar */}
          <div className="progress-track" aria-hidden="true">
            <div
              className="progress-fill"
              style={{ width: `${completionPercent}%` }}
            />
          </div>

          {/* ── Add New Task Form ── */}
          <form className="task-form" onSubmit={handleAddTask}>
            <label htmlFor="task-input" className="form-label">
              New Task
            </label>
            <div className="input-row">
              {/* Wrapper provides the animated blue / red / green light glow */}
              <div className="input-glow-wrap">
                <div className="input-glow-ring" aria-hidden="true" />
                <input
                  id="task-input"
                  type="text"
                  className="task-input"
                  placeholder="Write a task to add to your list..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  autoComplete="off"
                />
              </div>
              <button
                id="add-btn"
                type="submit"
                className="btn-primary"
              >
                Add Task
              </button>
            </div>
          </form>

          {/* ── Filter Tabs & Clear Completed Control ── */}
          <div className="toolbar">
            <div
              className="filter-tabs"
              role="tablist"
              aria-label="Filter tasks"
            >
              {filterTabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.key}
                  className={`filter-tab ${filter === tab.key ? 'active' : ''}`}
                  onClick={() => setFilter(tab.key)}
                >
                  {tab.label}
                  <span className="tab-count">{tab.count}</span>
                </button>
              ))}
            </div>

            {completedCount > 0 && (
              <button
                type="button"
                className="btn-clear"
                onClick={handleClearCompleted}
              >
                Clear Completed
              </button>
            )}
          </div>

          {/* ── Task List ── */}
          <ul className="task-list" aria-live="polite">
            {filteredTasks.length === 0 ? (
              <li className="empty-state">
                <p className="empty-heading">
                  {emptyMessages[filter].heading}
                </p>
                <p className="empty-detail">{emptyMessages[filter].detail}</p>
              </li>
            ) : (
              filteredTasks.map((task) => (
                <Task
                  key={task.id}
                  task={task}
                  onToggle={handleToggle}
                  onDelete={handleDelete}
                  onEditStart={handleEditStart}
                  onEditSave={handleEditSave}
                  onEditCancel={handleEditCancel}
                  isEditing={editId === task.id}
                  editText={editText}
                  setEditText={setEditText}
                />
              ))
            )}
          </ul>

          {/* ── Ledger Footer Bar ── */}
          <div className="ledger-footer">
            <span>
              {pendingCount === 1
                ? '1 task remaining'
                : `${pendingCount} tasks remaining`}
            </span>
            <span>Saved automatically in your browser</span>
          </div>
        </section>
      </main>

      {/* ── Classic Site Footer ── */}
      <footer className="site-footer">
        <p className="footer-brand">The Daily Ledger</p>
        <p className="footer-meta">
          Classic Edition &middot; Built with React.js
        </p>
      </footer>
    </div>
  );
}

export default App;
