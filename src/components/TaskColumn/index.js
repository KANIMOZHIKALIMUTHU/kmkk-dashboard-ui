import React from 'react';
import { Droppable, Draggable } from '@hello-pangea/dnd';
import TaskCard from '../TaskCard';
import './index.css';

const TaskColumn = ({ columnId, tasks, onEdit, onDelete }) => (
  <Droppable droppableId={columnId}>
    {(provided) => (
      <div className="task-column" ref={provided.innerRef} {...provided.droppableProps}>
        <h3>{columnId.toUpperCase()}</h3>
        {tasks.map((task,index)=>(
          <Draggable key={task.id} draggableId={task.id} index={index}>
            {(provided,snapshot)=>(
              <div ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps} className={snapshot.isDragging?'dragging':''}>
                <TaskCard task={task} onEdit={onEdit} onDelete={onDelete}/>
              </div>
            )}
          </Draggable>
        ))}
        {provided.placeholder}
      </div>
    )}
  </Droppable>
);

export default TaskColumn;
