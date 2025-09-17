import React, { useState } from 'react';
import { CalendarDay, TaskCategory } from '../types';
import { useTasks } from '../context/TaskContext';
import { formatDate } from '../utils/dateUtils';
import './TaskModal.css';

interface TaskModalProps {
  selectedDays: CalendarDay[];
  onClose: () => void;
}

export function TaskModal({ selectedDays, onClose }: TaskModalProps) {
  const { addTask } = useTasks();
  const [taskName, setTaskName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TaskCategory>('To Do');

  const categories: TaskCategory[] = ['To Do', 'In Progress', 'Review', 'Completed'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!taskName.trim()) return;

    const startDate = selectedDays[0].date;
    const endDate = selectedDays[selectedDays.length - 1].date;

    addTask({
      name: taskName.trim(),
      category: selectedCategory,
      startDate,
      endDate,
    });

    setTaskName('');
    setSelectedCategory('To Do');
    onClose();
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const getDateRangeText = () => {
    if (selectedDays.length === 1) {
      return formatDate(selectedDays[0].date);
    }
    return `${formatDate(selectedDays[0].date)} - ${formatDate(selectedDays[selectedDays.length - 1].date)}`;
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content">
        <div className="modal-header">
          <h3>Create New Task</h3>
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="taskName">Task Name</label>
            <input
              id="taskName"
              type="text"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              placeholder="Enter task name..."
              autoFocus
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as TaskCategory)}
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label>Date Range</label>
            <div className="date-range-display">
              {getDateRangeText()}
            </div>
          </div>
          
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="cancel-button">
              Cancel
            </button>
            <button type="submit" className="submit-button">
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
