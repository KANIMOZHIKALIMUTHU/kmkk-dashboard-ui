import { createSlice } from '@reduxjs/toolkit';
import { loadState, saveState } from '../utils/localStorage';
import sampleTasks from '../data/tasks';

const persistedTasks = loadState('tasks');
const initialState = persistedTasks && persistedTasks.length ? persistedTasks : sampleTasks;

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action) => { state.push(action.payload); saveState('tasks', state); },
    updateTask: (state, action) => { const index = state.findIndex(t => t.id === action.payload.id); if(index!==-1) state[index]=action.payload; saveState('tasks', state); },
    deleteTask: (state, action) => { const newState = state.filter(t => t.id !== action.payload); saveState('tasks', newState); return newState; },
    moveTask: (state, action) => {
      const { taskId, toColumn, destinationIndex } = action.payload;
      const taskIndex = state.findIndex(t => t.id === taskId);
      if (taskIndex === -1) return;
      const task = state[taskIndex];
      task.status = toColumn;
      state.splice(taskIndex,1);
      const tasksInDest = state.filter(t => t.status===toColumn);
      const before = state.findIndex(t => t.id===tasksInDest[destinationIndex]?.id);
      if(before===-1) state.push(task);
      else state.splice(before,0,task);
      saveState('tasks', state);
    },
  },
});

export const { addTask, updateTask, deleteTask, moveTask } = tasksSlice.actions;
export default tasksSlice.reducer;
