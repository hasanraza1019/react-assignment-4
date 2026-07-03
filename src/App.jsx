import React, { useState } from 'react';
import './App.css'; // Hum CSS alag file mein rakhenge

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const handleTask = () => {
    if (!input.trim()) return alert("Task cannot be empty!");
    if (isEditing) {
      setTasks(tasks.map(t => t.id === editId ? { ...t, text: input } : t));
      setIsEditing(false);
      setEditId(null);
    } else {
      setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
    }
    setInput('');
  };

  return (
    <div className="todo-container">
      <header>
        <h1>Task Manager</h1>
        <p>Total Tasks: {tasks.length} | Pending: {tasks.filter(t => !t.completed).length}</p>
      </header>

      <div className="input-group">
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Enter your task..." />
        <button onClick={handleTask} className={isEditing ? "btn-update" : "btn-add"}>
          {isEditing ? "Update Task" : "Add Task"}
        </button>
      </div>

      <ul className="task-list">
        {tasks.map(task => (
          <li key={task.id} className={task.completed ? "task-item completed" : "task-item"}>
            <input type="checkbox" checked={task.completed} onChange={() => setTasks(tasks.map(t => t.id === task.id ? {...t, completed: !t.completed} : t))} />
            <span className="task-text">{task.text}</span>
            <div className="actions">
              <button onClick={() => {setInput(task.text); setIsEditing(true); setEditId(task.id);}} className="btn-edit">Edit</button>
              <button onClick={() => setTasks(tasks.filter(t => t.id !== task.id))} className="btn-delete">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;