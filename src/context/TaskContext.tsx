import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Task, TaskFilters, TaskCategory } from '../types';

interface TaskState {
  tasks: Task[];
  filters: TaskFilters;
}

type TaskAction =
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'SET_FILTERS'; payload: Partial<TaskFilters> }
  | { type: 'LOAD_TASKS'; payload: Task[] };

const initialState: TaskState = {
  tasks: [],
  filters: {
    categories: ['To Do', 'In Progress', 'Review', 'Completed'],
    timeFilter: 'all',
    searchQuery: '',
  },
};

function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case 'ADD_TASK':
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id ? action.payload : task
        ),
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload),
      };
    case 'SET_FILTERS':
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };
    case 'LOAD_TASKS':
      return {
        ...state,
        tasks: action.payload,
      };
    default:
      return state;
  }
}

interface TaskContextType {
  state: TaskState;
  dispatch: React.Dispatch<TaskAction>;
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  setFilters: (filters: Partial<TaskFilters>) => void;
  getFilteredTasks: () => Task[];
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const addTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    dispatch({ type: 'ADD_TASK', payload: newTask });
  };

  const updateTask = (task: Task) => {
    dispatch({ type: 'UPDATE_TASK', payload: task });
  };

  const deleteTask = (id: string) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  };

  const setFilters = (filters: Partial<TaskFilters>) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  };

  const getFilteredTasks = (): Task[] => {
    let filtered = state.tasks;

    // Filter by categories
    if (state.filters.categories.length > 0) {
      filtered = filtered.filter(task =>
        state.filters.categories.includes(task.category)
      );
    }

    // Filter by time
    if (state.filters.timeFilter !== 'all') {
      const now = new Date();
      const days = state.filters.timeFilter === '1week' ? 7 :
                   state.filters.timeFilter === '2weeks' ? 14 : 21;
      const futureDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
      
      filtered = filtered.filter(task => {
        const taskStart = new Date(task.startDate);
        return taskStart <= futureDate;
      });
    }

    // Filter by search query
    if (state.filters.searchQuery) {
      filtered = filtered.filter(task =>
        task.name.toLowerCase().includes(state.filters.searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  return (
    <TaskContext.Provider
      value={{
        state,
        dispatch,
        addTask,
        updateTask,
        deleteTask,
        setFilters,
        getFilteredTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}
