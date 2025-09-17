import React, { useState, useRef, useCallback } from 'react';
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent, useDraggable, useDroppable } from '@dnd-kit/core';
import { getCalendarDays, formatMonthYear } from '../utils/dateUtils';
import { useTasks } from '../context/TaskContext';
import { Task, CalendarDay, DragSelection } from '../types';
import { TaskBar } from './TaskBar';
import { TaskModal } from './TaskModal';
import './Calendar.css';

interface CalendarProps {
  currentDate: Date;
}

interface DayTileProps {
  day: CalendarDay;
  tasks: Task[];
  onDayClick: (day: CalendarDay) => void;
  onDayMouseDown: (day: CalendarDay) => void;
  onDayMouseEnter: (day: CalendarDay) => void;
  onDayMouseUp: () => void;
  isInSelection: boolean;
}

function DayTile({ 
  day, 
  tasks, 
  onDayClick, 
  onDayMouseDown, 
  onDayMouseEnter, 
  onDayMouseUp,
  isInSelection 
}: DayTileProps) {
  const { setNodeRef } = useDroppable({
    id: `day-${day.date.toISOString()}`,
  });

  const dayTasks = tasks.filter(task => {
    const taskStart = new Date(task.startDate);
    const taskEnd = new Date(task.endDate);
    return day.date >= taskStart && day.date <= taskEnd;
  });

  return (
    <div
      ref={setNodeRef}
      className={`day-tile ${!day.isCurrentMonth ? 'other-month' : ''} ${day.isToday ? 'today' : ''} ${isInSelection ? 'selected' : ''}`}
      onClick={() => onDayClick(day)}
      onMouseDown={() => onDayMouseDown(day)}
      onMouseEnter={() => onDayMouseEnter(day)}
      onMouseUp={onDayMouseUp}
    >
      <div className="day-number">{day.date.getDate()}</div>
      <div className="day-tasks">
        {dayTasks.map(task => (
          <TaskBar key={task.id} task={task} day={day} />
        ))}
      </div>
    </div>
  );
}

export function Calendar({ currentDate }: CalendarProps) {
  const { getFilteredTasks, updateTask } = useTasks();
  const [dragSelection, setDragSelection] = useState<DragSelection>({
    startDay: -1,
    endDay: -1,
    isActive: false,
  });
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [selectedDays, setSelectedDays] = useState<CalendarDay[]>([]);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const isDraggingRef = useRef(false);

  const calendarDays = getCalendarDays(currentDate);
  const tasks = getFilteredTasks();

  const handleDayMouseDown = useCallback((day: CalendarDay) => {
    isDraggingRef.current = true;
    const dayIndex = calendarDays.findIndex(d => d.date.getTime() === day.date.getTime());
    setDragSelection({
      startDay: dayIndex,
      endDay: dayIndex,
      isActive: true,
    });
  }, [calendarDays]);

  const handleDayMouseEnter = useCallback((day: CalendarDay) => {
    if (!isDraggingRef.current || !dragSelection.isActive) return;
    
    const dayIndex = calendarDays.findIndex(d => d.date.getTime() === day.date.getTime());
    setDragSelection(prev => ({
      ...prev,
      endDay: dayIndex,
    }));
  }, [calendarDays, dragSelection.isActive]);

  const handleDayMouseUp = useCallback(() => {
    if (!isDraggingRef.current) return;
    
    isDraggingRef.current = false;
    
    if (dragSelection.isActive) {
      const startIndex = Math.min(dragSelection.startDay, dragSelection.endDay);
      const endIndex = Math.max(dragSelection.startDay, dragSelection.endDay);
      
      const selected = calendarDays.slice(startIndex, endIndex + 1);
      setSelectedDays(selected);
      setShowTaskModal(true);
    }
    
    setDragSelection({
      startDay: -1,
      endDay: -1,
      isActive: false,
    });
  }, [dragSelection, calendarDays]);

  const handleDayClick = useCallback((day: CalendarDay) => {
    if (!isDraggingRef.current) {
      // Single day selection
      setSelectedDays([day]);
      setShowTaskModal(true);
    }
  }, []);

  const handleDragStart = (event: DragStartEvent) => {
    const taskId = event.active.id as string;
    const task = tasks.find(t => t.id === taskId);
    setActiveTask(task || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      const taskId = active.id as string;
      const dayId = over.id as string;
      
      if (dayId.startsWith('day-')) {
        const targetDate = new Date(dayId.replace('day-', ''));
        const task = tasks.find(t => t.id === taskId);
        
        if (task) {
          const duration = Math.ceil((new Date(task.endDate).getTime() - new Date(task.startDate).getTime()) / (1000 * 60 * 60 * 24));
          const newStartDate = new Date(targetDate);
          const newEndDate = new Date(targetDate);
          newEndDate.setDate(newEndDate.getDate() + duration - 1);
          
          const updatedTask = {
            ...task,
            startDate: newStartDate,
            endDate: newEndDate,
          };
          
          // Update task in context
          updateTask(updatedTask);
        }
      }
    }
    
    setActiveTask(null);
  };

  const getSelectionRange = () => {
    if (!dragSelection.isActive) return [];
    
    const startIndex = Math.min(dragSelection.startDay, dragSelection.endDay);
    const endIndex = Math.max(dragSelection.startDay, dragSelection.endDay);
    
    return calendarDays.slice(startIndex, endIndex + 1);
  };

  const selectionRange = getSelectionRange();

  return (
    <div className="calendar">
      <div className="calendar-header">
        <h2>{formatMonthYear(currentDate)}</h2>
      </div>
      
      <div className="calendar-weekdays">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="weekday">{day}</div>
        ))}
      </div>
      
      <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <div className="calendar-grid">
          {calendarDays.map((day, index) => (
            <DayTile
              key={day.date.toISOString()}
              day={day}
              tasks={tasks}
              onDayClick={handleDayClick}
              onDayMouseDown={handleDayMouseDown}
              onDayMouseEnter={handleDayMouseEnter}
              onDayMouseUp={handleDayMouseUp}
              isInSelection={selectionRange.some(d => d.date.getTime() === day.date.getTime())}
            />
          ))}
        </div>
        
        <DragOverlay>
          {activeTask ? (
            <div className="task-bar-dragging">
              {activeTask.name}
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
      
      {showTaskModal && (
        <TaskModal
          selectedDays={selectedDays}
          onClose={() => setShowTaskModal(false)}
        />
      )}
    </div>
  );
}
