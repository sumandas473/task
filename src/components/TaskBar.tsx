import React, { useState, useRef } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { Task, CalendarDay } from '../types';
import { useTasks } from '../context/TaskContext';
import { formatDate } from '../utils/dateUtils';
import './TaskBar.css';

interface TaskBarProps {
  task: Task;
  day: CalendarDay;
}

export function TaskBar({ task, day }: TaskBarProps) {
  const { updateTask } = useTasks();
  const [isResizing, setIsResizing] = useState<'start' | 'end' | null>(null);
  const [resizeStartPos, setResizeStartPos] = useState(0);
  const [resizeStartDate, setResizeStartDate] = useState<Date | null>(null);
  const taskRef = useRef<HTMLDivElement>(null);

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;

  const getTaskBarStyle = () => {
    const taskStart = new Date(task.startDate);
    const taskEnd = new Date(task.endDate);
    const dayStart = new Date(day.date);
    dayStart.setHours(0, 0, 0, 0);
    
    const dayEnd = new Date(day.date);
    dayEnd.setHours(23, 59, 59, 999);

    // Check if this day is within the task range
    if (dayStart < taskStart || dayStart > taskEnd) {
      return { display: 'none' };
    }

    // Calculate position and width for multi-day tasks
    const startOfWeek = new Date(dayStart);
    startOfWeek.setDate(startOfWeek.getDate() - dayStart.getDay());
    
    const taskStartOfWeek = new Date(taskStart);
    taskStartOfWeek.setDate(taskStartOfWeek.getDate() - taskStart.getDay());
    
    const daysFromWeekStart = Math.floor((dayStart.getTime() - startOfWeek.getTime()) / (1000 * 60 * 60 * 24));
    const taskStartFromWeekStart = Math.floor((taskStart.getTime() - startOfWeek.getTime()) / (1000 * 60 * 60 * 24));
    
    const left = Math.max(0, (taskStartFromWeekStart - daysFromWeekStart) * (100 / 7));
    const taskDuration = Math.ceil((taskEnd.getTime() - taskStart.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    const width = Math.min(100, taskDuration * (100 / 7));

    return {
      left: `${left}%`,
      width: `${width}%`,
    };
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'To Do':
        return '#ff9800';
      case 'In Progress':
        return '#2196f3';
      case 'Review':
        return '#9c27b0';
      case 'Completed':
        return '#4caf50';
      default:
        return '#666';
    }
  };

  const handleMouseDown = (e: React.MouseEvent, resizeType: 'start' | 'end') => {
    e.stopPropagation();
    setIsResizing(resizeType);
    setResizeStartPos(e.clientX);
    setResizeStartDate(new Date(task[resizeType === 'start' ? 'startDate' : 'endDate']));
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isResizing || !resizeStartDate) return;

    const deltaX = e.clientX - resizeStartPos;
    const deltaDays = Math.round(deltaX / 100); // Approximate pixels per day
    
    if (isResizing === 'start') {
      const newStartDate = new Date(resizeStartDate);
      newStartDate.setDate(newStartDate.getDate() + deltaDays);
      
      if (newStartDate <= new Date(task.endDate)) {
        const updatedTask = {
          ...task,
          startDate: newStartDate,
        };
        updateTask(updatedTask);
      }
    } else {
      const newEndDate = new Date(resizeStartDate);
      newEndDate.setDate(newEndDate.getDate() + deltaDays);
      
      if (newEndDate >= new Date(task.startDate)) {
        const updatedTask = {
          ...task,
          endDate: newEndDate,
        };
        updateTask(updatedTask);
      }
    }
  };

  const handleMouseUp = () => {
    setIsResizing(null);
    setResizeStartPos(0);
    setResizeStartDate(null);
  };

  React.useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isResizing, resizeStartPos, resizeStartDate]);

  const taskBarStyle = getTaskBarStyle();
  const categoryColor = getCategoryColor(task.category);

  return (
    <div
      ref={setNodeRef}
      className={`task-bar ${isDragging ? 'dragging' : ''}`}
      style={{
        ...style,
        ...taskBarStyle,
        backgroundColor: categoryColor,
      }}
      {...listeners}
      {...attributes}
    >
      <div className="task-content">
        <span className="task-name">{task.name}</span>
        <span className="task-dates">
          {formatDate(new Date(task.startDate))} - {formatDate(new Date(task.endDate))}
        </span>
      </div>
      
      <div
        className="resize-handle resize-start"
        onMouseDown={(e) => handleMouseDown(e, 'start')}
      />
      <div
        className="resize-handle resize-end"
        onMouseDown={(e) => handleMouseDown(e, 'end')}
      />
    </div>
  );
}
