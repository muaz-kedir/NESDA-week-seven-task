import { useState } from 'react';

function TaskForm({ onAddTask }) {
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
    
    onAddTask(newTask);
    
    // Reset form
    setTitle('');
    setDate('');
  };

  return (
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
  );
}

export default TaskForm;
