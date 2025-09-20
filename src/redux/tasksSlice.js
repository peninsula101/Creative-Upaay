import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tasks: [
    { id: '1', name: 'Design Figma UI', description: 'Replicate the Figma design for the dashboard.', status: 'To Do', category: 'Design' },
    { id: '2', name: 'Set up Redux store', description: 'Configure the Redux store and a task slice.', status: 'In Progress', category: 'Development' },
    { id: '3', name: 'Add task persistence', description: 'Implement local storage to save state.', status: 'Done', category: 'Development' },
    { id: '4', name: 'Create filter UI', description: 'Add controls to filter tasks.', status: 'To Do', category: 'UI/UX' },
  ],
  filterCriteria: 'All',
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.tasks.push(action.payload);
    },
    moveTask: (state, action) => {
      const { taskId, newStatus } = action.payload;
      const task = state.tasks.find(t => t.id === taskId);
      if (task) {
        task.status = newStatus;
      }
    },
    setFilter: (state, action) => {
      state.filterCriteria = action.payload;
    },
  },
});

export const { addTask, moveTask, setFilter } = tasksSlice.actions;

export default tasksSlice.reducer;