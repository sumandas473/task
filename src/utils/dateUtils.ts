import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameMonth, isToday, isSameDay } from 'date-fns';
import { CalendarDay } from '../types';

export const formatDate = (date: Date): string => {
  return format(date, 'MMM d, yyyy');
};

export const formatMonthYear = (date: Date): string => {
  return format(date, 'MMMM yyyy');
};

export const getCalendarDays = (date: Date): CalendarDay[] => {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);

  const days: CalendarDay[] = [];
  let currentDate = calendarStart;

  while (currentDate <= calendarEnd) {
    days.push({
      date: new Date(currentDate),
      isCurrentMonth: isSameMonth(currentDate, date),
      isToday: isToday(currentDate),
    });
    currentDate = addDays(currentDate, 1);
  }

  return days;
};

export const getDaysInRange = (startDate: Date, endDate: Date): Date[] => {
  const days: Date[] = [];
  let currentDate = new Date(startDate);

  while (currentDate <= endDate) {
    days.push(new Date(currentDate));
    currentDate = addDays(currentDate, 1);
  }

  return days;
};

export const isDateInRange = (date: Date, startDate: Date, endDate: Date): boolean => {
  return date >= startDate && date <= endDate;
};

export const getTaskPosition = (taskStart: Date, taskEnd: Date, dayDate: Date): { left: number; width: number } | null => {
  const weekStart = startOfWeek(dayDate);
  const dayOfWeek = dayDate.getDay();
  
  if (taskStart > dayDate || taskEnd < dayDate) {
    return null;
  }

  const taskStartOfWeek = startOfWeek(taskStart);
  const taskEndOfWeek = startOfWeek(taskEnd);
  
  const startDayOfWeek = taskStart.getDay();
  const endDayOfWeek = taskEnd.getDay();
  
  const left = (startDayOfWeek / 7) * 100;
  const width = ((endDayOfWeek - startDayOfWeek + 1) / 7) * 100;
  
  return { left, width };
};
