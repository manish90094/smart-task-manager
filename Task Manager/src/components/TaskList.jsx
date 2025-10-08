import React, { useState } from 'react';

function isUrgent(deadline) {
  if (!deadline) return false;
  const d = new Date(deadline);
  const now = new Date();
  const diff = (d - now) / (1000 * 60 * 60 * 24);
  return diff >= 0 && diff <= 2;
}

export default function TaskList({ tasks, onUpdate, onDelete }) {
  const [filter, setFilter] = useState('all');

  const filtered = tasks.filter(task => {
    if (filter === 'all') return true;
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    if (filter === 'high') return task.priority === 'high';
    return true;
  });

  return (
    <div className="task-list">
      <div className="controls">
        <label>Filter: </label>
        <select value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
          <option value="high">High Priority</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="empty">No tasks</p>
      ) : (
        <ul>
          {filtered.map(task => {
            const urgent = isUrgent(task.deadline);
            return (
              <li key={task.id} className={`task ${task.completed ? 'done' : ''}`}>
                <div className="left">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onUpdate(task.id, { completed: !task.completed })}
                  />
                  <div className="meta">
                    <div className="title">{task.title}</div>
                    <div className="info">Priority: {task.priority} {task.deadline && `• Due: ${task.deadline}`}</div>
                  </div>
                </div>
                <div className="actions">
                  {urgent && <span className="urgent">URGENT</span>}
                  <button onClick={() => onDelete(task.id)}>Delete</button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
