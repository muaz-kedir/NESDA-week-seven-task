function TaskItem({ task, onDelete }) {
  return (
    <li className="task-item">
      <div className="task-info">
        <h3>{task.title}</h3>
        <p className="task-date">{new Date(task.date).toLocaleDateString()}</p>
      </div>
      <button 
        onClick={() => onDelete(task.id)}
        className="delete-btn"
      >
        Delete
      </button>
    </li>
  );
}

export default TaskItem;
