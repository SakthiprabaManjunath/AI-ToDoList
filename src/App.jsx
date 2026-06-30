import { useState } from "react";
import "./App.css";

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      text: task,
      done: false,
      createdAt: new Date().toLocaleTimeString(),
    };

    setTasks([newTask, ...tasks]);
    setTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  };

  const clearAll = () => setTasks([]);

  return (
    <div className="app">
      <div className="backgroundGlow"></div>

      <div className="dashboard">
        <header className="header">
          <h1>⚡ AI Productivity Dashboard</h1>
          <p>Plan smarter. Execute faster.</p>
        </header>

        <div className="inputCard">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Type a task like 'Build React App'"
          />
          <button onClick={addTask}>Add Task</button>
        </div>

        <div className="stats">
          <div className="card">
            <h3>{tasks.length}</h3>
            <p>Total Tasks</p>
          </div>
          <div className="card">
            <h3>{tasks.filter(t => t.done).length}</h3>
            <p>Completed</p>
          </div>
          <div className="card danger" onClick={clearAll}>
            <h3>Clear</h3>
            <p>Reset Board</p>
          </div>
        </div>

        <div className="taskBoard">
          {tasks.length === 0 ? (
            <div className="empty">
              🚀 No tasks yet. Add something powerful.
            </div>
          ) : (
            tasks.map((t) => (
              <div
                key={t.id}
                className={`taskCard ${t.done ? "done" : ""}`}
                onClick={() => toggleTask(t.id)}
              >
                <div className="taskText">{t.text}</div>
                <div className="taskTime">{t.createdAt}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}