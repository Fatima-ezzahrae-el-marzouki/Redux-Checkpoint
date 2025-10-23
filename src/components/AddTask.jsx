import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/todosSlice';

const AddTask = () => {
  const [taskDescription, setTaskDescription] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskDescription.trim() !== '') {
      dispatch(addTask(taskDescription));
      setTaskDescription('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-task-form">
      <input
        type="text"
        value={taskDescription}
        onChange={(e) => setTaskDescription(e.target.value)}
        placeholder="Enter a new task..."
        className="add-task-input"
      />
      <button type="submit" className="btn btn-add">Add Task</button>
    </form>
  );
};

export default AddTask;
