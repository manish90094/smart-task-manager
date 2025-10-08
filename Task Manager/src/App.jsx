import React, { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";

const STORAGE_KEY = "stm_tasks_v1";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    // ✅ Load tasks from localStorage only once at mount
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  });

  // ✅ Save tasks whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function addTask(task) {
    setTasks(prev => [{ ...task, id: Date.now(), completed: false }, ...prev]);
  }

  function updateTask(id, updates) {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, ...updates } : t)));
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  return (
    <div className="app">
      <header>
        <h1>Smart Task Manager</h1>
        <p>Priority + deadline highlighting | Saved in LocalStorage</p>
      </header>

      <main>
        <TaskForm onAdd={addTask} />
        <TaskList tasks={tasks} onUpdate={updateTask} onDelete={deleteTask} />
      </main>

      <footer>Built with React + Vite</footer>
    </div>
  );
}
