import React, { useState } from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import { useSelector, useDispatch } from 'react-redux';
import TaskColumn from './components/TaskColumn';
import AddTaskModal from './components/AddTaskModal';
import FilterPanel from './components/FilterPanel';
import ShowSelectedItems from './components/ShowSelectedItems';
import { addTask, updateTask, deleteTask, moveTask } from './redux/tasksSlice';
import './App.css';

function App() {
  const tasks = useSelector(state => state.tasks);
  const filters = useSelector(state => state.filters);
  const dispatch = useDispatch();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);

  // Drag & Drop Handler
  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;

    const taskId = tasks.filter(t => t.status === source.droppableId)[source.index].id;

    dispatch(moveTask({
      taskId,
      toColumn: destination.droppableId,
      destinationIndex: destination.index
    }));
  };

  // Add / Edit Task Handler
  const handleSubmitModal = (data) => {
    if (editTask) {
      dispatch(updateTask({ ...editTask, ...data }));
      setEditTask(null);
    } else {
      dispatch(addTask({ id: Date.now().toString(), ...data }));
    }
    setIsModalOpen(false);
  };

  // Edit Task
  const handleEditTask = (task) => setEditTask(task);

  // Delete Task
  const handleDeleteTask = (taskId) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      dispatch(deleteTask(taskId));
    }
  };

  // Filtered tasks per column
  const getFilteredTasks = (columnId) => {
    return tasks.filter(task =>
      task.status === columnId &&
      (filters.category === 'All' || task.category === filters.category) &&
      (filters.status === 'All' || task.status === filters.status)
    );
  };

  return (
    <div className="App">
      <h1>Creative Upaay Dashboard</h1>

      {/* Filter Panel */}
      <FilterPanel />

      {/* Floating Add Button */}
      <button className="floating-add-btn" onClick={() => setIsModalOpen(true)}>+ Add Task</button>

      {/* Task Board */}
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="task-board">
          {['todo', 'inprogress', 'done'].map(col => (
            <TaskColumn
              key={col}
              columnId={col}
              tasks={getFilteredTasks(col)}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
            />
          ))}
        </div>
      </DragDropContext>

      {/* Show Selected Items */}
      <ShowSelectedItems />

      {/* Add / Edit Modal */}
      <AddTaskModal
        isOpen={isModalOpen || !!editTask}
        onClose={() => { setIsModalOpen(false); setEditTask(null); }}
        onSubmit={handleSubmitModal}
        initialData={editTask}
      />
    </div>
  );
}

export default App;
