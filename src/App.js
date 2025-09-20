import { useSelector } from 'react-redux';
import TaskColumn from './components/TaskColumn';
import FilterBar from './components/FilterBar';
import AddTaskForm from './components/AddTaskForm';

function App() {
  const tasks = useSelector(state => state.tasks.tasks);
  const filter = useSelector(state => state.tasks.filterCriteria);

  const filteredTasks = tasks.filter(task => {
    if (filter === 'All') {
      return true;
    }
    return task.category === filter;
  });

  const todoTasks = filteredTasks.filter(task => task.status === 'To Do');
  const inProgressTasks = filteredTasks.filter(task => task.status === 'In Progress');
  const doneTasks = filteredTasks.filter(task => task.status === 'Done');

  return (
    <div className="dashboard-container">
      <h1>Task Dashboard</h1>
      <AddTaskForm />
      <FilterBar />
      <div className="task-columns">
        <TaskColumn title="To Do" tasks={todoTasks} />
        <TaskColumn title="In Progress" tasks={inProgressTasks} />
        <TaskColumn title="Done" tasks={doneTasks} />
      </div>
    </div>
  );
}

export default App;