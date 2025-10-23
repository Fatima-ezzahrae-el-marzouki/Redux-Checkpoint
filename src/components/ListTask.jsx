import { useState } from 'react';
import { useSelector } from 'react-redux';
import Task from './Task';

const ListTask = () => {
  const [filter, setFilter] = useState('all'); // 'all', 'done', 'notDone'
  const tasks = useSelector((state) => state.todos.tasks);

  const getFilteredTasks = () => {
    switch (filter) {
      case 'done':
        return tasks.filter(task => task.isDone);
      case 'notDone':
        return tasks.filter(task => !task.isDone);
      default:
        return tasks;
    }
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div className="list-task">
      <div className="filter-buttons">
        <button
          onClick={() => setFilter('all')}
          className={`btn btn-filter ${filter === 'all' ? 'active' : ''}`}
        >
          All
        </button>
        <button
          onClick={() => setFilter('done')}
          className={`btn btn-filter ${filter === 'done' ? 'active' : ''}`}
        >
          Done
        </button>
        <button
          onClick={() => setFilter('notDone')}
          className={`btn btn-filter ${filter === 'notDone' ? 'active' : ''}`}
        >
          Not Done
        </button>
      </div>

      <div className="tasks-container">
        {filteredTasks.length === 0 ? (
          <p className="no-tasks">No tasks to display</p>
        ) : (
          filteredTasks.map(task => (
            <Task key={task.id} task={task} />
          ))
        )}
      </div>
    </div>
  );
};

export default ListTask;
