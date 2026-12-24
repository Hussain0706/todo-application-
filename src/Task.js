// ============================================================
// Task.js — Individual Task Row Component
// ============================================================
// Renders a single classic ledger row with:
//   - Complete toggle button (✔)
//   - Task text (with line-through & muted gray when completed)
//   - Inline edit mode (Save / Cancel)
//   - Delete button (✖)
// ============================================================

import React from 'react';

function Task({
  task, // { id, text, completed }
  onToggle, // fn(id) — toggle completed state
  onDelete, // fn(id) — remove task
  onEditStart, // fn(id, text) — begin inline editing
  onEditSave, // fn(id) — commit edited text
  onEditCancel, // fn() — discard edits
  isEditing, // boolean — whether this row is in edit mode
  editText, // string — controlled input value during edit
  setEditText, // fn(value) — update edit input value
}) {
  // Keyboard shortcuts while editing: Enter saves, Escape cancels
  const handleEditKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onEditSave(task.id);
    }
    if (e.key === 'Escape') {
      onEditCancel();
    }
  };

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      {/* ── Complete Toggle Button (✔) ── */}
      <button
        type="button"
        className={`btn-icon btn-complete ${task.completed ? 'done' : ''}`}
        onClick={() => onToggle(task.id)}
        aria-label={
          task.completed
            ? `Mark "${task.text}" as pending`
            : `Mark "${task.text}" as completed`
        }
        aria-pressed={task.completed}
        title={task.completed ? 'Mark as pending' : 'Mark as completed'}
      >
        <span aria-hidden="true">&#10004;&#65038;</span>
      </button>

      {/* ── Task Text OR Inline Edit Input ── */}
      {isEditing ? (
        <input
          className="edit-input"
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleEditKeyDown}
          aria-label="Edit task text"
          autoFocus
        />
      ) : (
        <span className={`task-text ${task.completed ? 'strikethrough' : ''}`}>
          {task.text}
        </span>
      )}

      {/* ── Row Action Buttons ── */}
      <div className="task-actions">
        {isEditing ? (
          <>
            <button
              type="button"
              className="btn-text btn-save"
              onClick={() => onEditSave(task.id)}
              title="Save changes"
            >
              Save
            </button>
            <button
              type="button"
              className="btn-text btn-cancel"
              onClick={onEditCancel}
              title="Cancel editing"
            >
              Cancel
            </button>
          </>
        ) : (
          !task.completed && (
            <button
              type="button"
              className="btn-text btn-edit"
              onClick={() => onEditStart(task.id, task.text)}
              aria-label={`Edit "${task.text}"`}
              title="Edit task"
            >
              Edit
            </button>
          )
        )}

        {/* Delete Button (✖) */}
        <button
          type="button"
          className="btn-icon btn-delete"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete "${task.text}"`}
          title="Delete task"
        >
          <span aria-hidden="true">&#10006;&#65038;</span>
        </button>
      </div>
    </li>
  );
}

export default Task;
