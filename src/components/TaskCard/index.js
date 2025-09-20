import React from 'react';
import './index.css';

const statusColors = { todo:'#3498db', inprogress:'#f1c40f', done:'#2ecc71' };
const categoryColors = { UI:'#9b59b6', Dev:'#e67e22' };

const TaskCard = ({ task, onEdit, onDelete }) => (
  <div className="task-card" style={{ borderLeft: `6px solid ${statusColors[task.status]}` }}>
    <h4>{task.title}</h4>
    <div className="task-meta">
      <span className="task-category" style={{ backgroundColor: categoryColors[task.category]||'#7f8c8d' }}>{task.category||'General'}</span>
      <span className="task-status">{task.status.toUpperCase()}</span>
    </div>
    <p className="task-description">{task.description}</p>
    <div className="task-extra">
      <span>Priority: {task.priority}</span>
      <span>Comments: {task.comments}</span>
      <span>Files: {task.files}</span>
    </div>
    <div className="task-actions">
      <button className="edit-btn" onClick={()=>onEdit(task)}>Edit</button>
      <button className="delete-btn" onClick={()=>onDelete(task.id)}>Delete</button>
    </div>
  </div>
);

export default TaskCard;
