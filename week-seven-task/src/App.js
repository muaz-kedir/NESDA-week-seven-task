import { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation: Check if title is blank
    if (!title.trim()) {
      setError('Task title cannot be blank!');
      return;
    }

    // Validation: Check if date is blank
    if (!date) {
      setError('Task date cannot be blank!');
      return;
    }

    // Clear error and add task
    setError('');
    const newTask = {
      id: Date.now(),
      title: title.trim(),
      date: date
    };
    
    setTasks([...tasks, newTask]);
    
    // Reset form
    setTitle('');
    setDate('');
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Task Manager</h1>
        
        <form onSubmit={handleSubmit} className="task-form">
          <h2>Add New Task</h2>
          
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label htmlFor="title">Task Title:</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="date">Task Date:</label>
            <input
              type="date"
              id="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="form-input"
            />
          </div>

          <button type="submit" className="submit-btn">
            Add Task
          </button>
        </form>

        <div className="tasks-list">
          <h2>Tasks ({tasks.length})</h2>
          {tasks.length === 0 ? (
            <p className="no-tasks">No tasks yet. Add one above!</p>
          ) : (
            <ul>
              {tasks.map(task => (
                <li key={task.id} className="task-item">
                  <div className="task-info">
                    <h3>{task.title}</h3>
                    <p className="task-date">{new Date(task.date).toLocaleDateString()}</p>
                  </div>
                  <button 
                    onClick={() => handleDeleteTask(task.id)}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
