import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask, deleteTask } from '../redux/todosSlice';

const Task = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedDescription, setEditedDescription] = useState(task.description);
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch(toggleTask(task.id));
  };

  const handleEdit = () => {
    if (isEditing && editedDescription.trim() !== '') {
      dispatch(editTask({ id: task.id, description: editedDescription }));
    }
    setIsEditing(!isEditing);
  };

  const handleDelete = () => {
    dispatch(deleteTask(task.id));
  };

  const handleCancel = () => {
    setEditedDescription(task.description);
    setIsEditing(false);
  };

  return (
    <div className={`task ${task.isDone ? 'task-done' : ''}`}>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={handleToggle}
        className="task-checkbox"
      />
      
      {isEditing ? (
        <input
          type="text"
          value={editedDescription}
          onChange={(e) => setEditedDescription(e.target.value)}
          className="task-edit-input"
          autoFocus
        />
      ) : (
        <span className={`task-description ${task.isDone ? 'task-description-done' : ''}`}>
          {task.description}
        </span>
      )}

      <div className="task-actions">
        {isEditing ? (
          <>
            <button onClick={handleEdit} className="btn btn-save">Save</button>
            <button onClick={handleCancel} className="btn btn-cancel">Cancel</button>
          </>
        ) : (
          <>
            <button onClick={() => setIsEditing(true)} className="btn btn-edit">Edit</button>
            <button onClick={handleDelete} className="btn btn-delete">Delete</button>
          </>
        )}
      </div>
    </div>
  );
};

export default Task;
