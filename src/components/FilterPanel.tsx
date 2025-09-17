import React from 'react';
import { useTasks } from '../context/TaskContext';
import { TaskCategory } from '../types';
import './FilterPanel.css';

export function FilterPanel() {
  const { state, setFilters } = useTasks();
  const { filters } = state;

  const categories: TaskCategory[] = ['To Do', 'In Progress', 'Review', 'Completed'];

  const handleCategoryChange = (category: TaskCategory, checked: boolean) => {
    const newCategories = checked
      ? [...filters.categories, category]
      : filters.categories.filter(c => c !== category);
    
    setFilters({ categories: newCategories });
  };

  const handleTimeFilterChange = (timeFilter: 'all' | '1week' | '2weeks' | '3weeks') => {
    setFilters({ timeFilter });
  };

  const handleSearchChange = (searchQuery: string) => {
    setFilters({ searchQuery });
  };

  return (
    <div className="filter-panel">
      <div className="filter-section">
        <h3>Search Tasks</h3>
        <input
          type="text"
          placeholder="Search by task name..."
          value={filters.searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="filter-section">
        <h3>Filter by Category</h3>
        <div className="category-filters">
          {categories.map(category => (
            <label key={category} className="checkbox-label">
              <input
                type="checkbox"
                checked={filters.categories.includes(category)}
                onChange={(e) => handleCategoryChange(category, e.target.checked)}
              />
              <span className="checkbox-custom"></span>
              <span className="category-name">{category}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h3>Filter by Time</h3>
        <div className="time-filters">
          <label className="radio-label">
            <input
              type="radio"
              name="timeFilter"
              value="all"
              checked={filters.timeFilter === 'all'}
              onChange={(e) => handleTimeFilterChange(e.target.value as any)}
            />
            <span className="radio-custom"></span>
            <span>All Tasks</span>
          </label>
          
          <label className="radio-label">
            <input
              type="radio"
              name="timeFilter"
              value="1week"
              checked={filters.timeFilter === '1week'}
              onChange={(e) => handleTimeFilterChange(e.target.value as any)}
            />
            <span className="radio-custom"></span>
            <span>Within 1 Week</span>
          </label>
          
          <label className="radio-label">
            <input
              type="radio"
              name="timeFilter"
              value="2weeks"
              checked={filters.timeFilter === '2weeks'}
              onChange={(e) => handleTimeFilterChange(e.target.value as any)}
            />
            <span className="radio-custom"></span>
            <span>Within 2 Weeks</span>
          </label>
          
          <label className="radio-label">
            <input
              type="radio"
              name="timeFilter"
              value="3weeks"
              checked={filters.timeFilter === '3weeks'}
              onChange={(e) => handleTimeFilterChange(e.target.value as any)}
            />
            <span className="radio-custom"></span>
            <span>Within 3 Weeks</span>
          </label>
        </div>
      </div>
    </div>
  );
}
