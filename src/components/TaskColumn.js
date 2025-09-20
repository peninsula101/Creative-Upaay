import { useDispatch } from 'react-redux';
import { moveTask } from '../redux/tasksSlice';
import TaskCard from './TaskCard';

function TaskColumn({ title, tasks }) {
  const dispatch = useDispatch();

  const handleDrop = (e) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    dispatch(moveTask({ taskId, newStatus: title }));
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div 
      className="task-column" 
      onDrop={handleDrop} 
      onDragOver={handleDragOver}
    >
      <h2>{title}</h2>
      {tasks.map(task => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}

export default TaskColumn;