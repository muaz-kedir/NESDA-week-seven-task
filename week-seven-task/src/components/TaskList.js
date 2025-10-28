import TaskItem from './TaskItem';

function TaskList({ tasks, onDeleteTask }) {
  return (
    <div className="tasks-list">
      <h2>Tasks ({tasks.length})</h2>
      {tasks.length === 0 ? (
        <p className="no-tasks">No tasks yet. Add one above!</p>
      ) : (
        <ul>
          {tasks.map(task => (
            <TaskItem 
              key={task.id} 
              task={task} 
              onDelete={onDeleteTask}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;
