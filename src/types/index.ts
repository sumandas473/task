export interface Task {
  id: string;
  name: string;
  category: TaskCategory;
  startDate: Date;
  endDate: Date;
  createdAt: Date;
}

export type TaskCategory = 'To Do' | 'In Progress' | 'Review' | 'Completed';

export interface TaskFilters {
  categories: TaskCategory[];
  timeFilter: 'all' | '1week' | '2weeks' | '3weeks';
  searchQuery: string;
}

export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
}

export interface DragSelection {
  startDay: number;
  endDay: number;
  isActive: boolean;
}
