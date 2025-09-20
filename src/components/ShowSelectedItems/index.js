import React from 'react';
import { useSelector } from 'react-redux';
import './index.css';

const ShowSelectedItems = () => {
  const tasks = useSelector(state => state.tasks);
  const filters = useSelector(state => state.filters);

  const filteredTasks = tasks.filter(task =>
    (filters.category === 'All' || task.category === filters.category) &&
    (filters.status === 'All' || task.status === filters.status)
  );

  if (filteredTasks.length === 0) return null;

  return (
    <div className="selected-items">
      <h4>Filtered Tasks:</h4>
      <ul>
        {filteredTasks.map(task => (
          <li key={task.id}>{task.title} ({task.status})</li>
        ))}
      </ul>
    </div>
  );
};

export default ShowSelectedItems;
