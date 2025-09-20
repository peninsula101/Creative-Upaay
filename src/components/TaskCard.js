
function TaskCard({ task }) {
  const handleDragStart = (e) => {
    e.dataTransfer.setData('taskId', task.id);
  };

  return (
    <div 
      className="task-card"
      draggable="true" 
      onDragStart={handleDragStart}
    >
      <h3>{task.name}</h3>
      <p>{task.description}</p>
    </div>
  );
}

export default TaskCard;