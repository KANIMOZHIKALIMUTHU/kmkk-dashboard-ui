import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setFilter } from '../../redux/filtersSlice';
import './index.css';

const FilterPanel = () => {
  const filters = useSelector(state => state.filters);
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(setFilter({ [name]: value }));
  };

  return (
    <div className="filter-panel">
      <label>
        Category:
        <select name="category" value={filters.category} onChange={handleChange}>
          <option value="All">All</option>
          <option value="UI">UI</option>
          <option value="Dev">Dev</option>
        </select>
      </label>
      <label>
        Status:
        <select name="status" value={filters.status} onChange={handleChange}>
          <option value="All">All</option>
          <option value="todo">To Do</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </label>
    </div>
  );
};

export default FilterPanel;
