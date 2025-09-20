import { useDispatch } from 'react-redux';
import { setFilter } from '../redux/tasksSlice';

function FilterBar() {
  const dispatch = useDispatch();

  const handleFilterChange = (e) => {
    dispatch(setFilter(e.target.value));
  };

  return (
    <div className="filter-bar">
      <label htmlFor="category-filter">Filter by Category:</label>
      <select id="category-filter" onChange={handleFilterChange}>
        <option value="All">All</option>
        <option value="Design">Design</option>
        <option value="Development">Development</option>
        <option value="UI/UX">UI/UX</option>
      </select>
    </div>
  );
}

export default FilterBar;