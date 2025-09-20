import { createSlice } from '@reduxjs/toolkit';
import { loadState, saveState } from '../utils/localStorage';

const initialState = loadState('filters') || { category: 'All', status: 'All' };

const filtersSlice = createSlice({
  name:'filters',
  initialState,
  reducers: {
    setFilter: (state, action) => { Object.assign(state, action.payload); saveState('filters', state); }
  }
});

export const { setFilter } = filtersSlice.actions;
export default filtersSlice.reducer;
