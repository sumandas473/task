# Month View Task Planner

A simplified project management tool with drag & drop functionality, task scheduling, and filtering capabilities. Built with React, TypeScript, and @dnd-kit for a modern, responsive calendar interface.

## Features

### ✅ Core Functionality
- **Task Creation**: Drag across consecutive days to create tasks
- **Task Editing**: Drag & drop to move tasks, stretch edges to resize
- **Task Categories**: To Do, In Progress, Review, Completed
- **Filtering**: Filter by category and time-based criteria
- **Live Search**: Real-time search by task name
- **Clean UI**: Modern, responsive design

### 🎯 Task Management
- Create tasks by selecting multiple consecutive days
- Move tasks by dragging to different days
- Resize tasks by dragging the left/right edges
- Categorize tasks with color-coded bars
- Filter tasks by category and time range
- Search tasks by name in real-time

### 🎨 User Interface
- Clean, minimalist calendar month view
- Color-coded task bars by category
- Responsive design for mobile and desktop
- Smooth drag & drop interactions
- Visual feedback during interactions

## Tech Stack

- **React 18** with TypeScript
- **@dnd-kit** for drag & drop functionality
- **date-fns** for date utilities
- **CSS3** for styling and animations
- **Context API** for state management

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   cd month-view-task-planner
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

## Usage

### Creating Tasks
1. Click and drag across multiple consecutive days in the calendar
2. Release to open the task creation modal
3. Enter a task name and select a category
4. Click "Create Task" to add the task

### Managing Tasks
- **Move**: Drag a task bar to a different day
- **Resize**: Drag the left or right edge of a task bar
- **Filter**: Use the sidebar to filter by category or time
- **Search**: Type in the search box to find tasks by name

### Categories
- **To Do** (Orange): New tasks to be completed
- **In Progress** (Blue): Tasks currently being worked on
- **Review** (Purple): Tasks ready for review
- **Completed** (Green): Finished tasks

## Project Structure

```
src/
├── components/          # React components
│   ├── Calendar.tsx     # Main calendar component
│   ├── TaskBar.tsx      # Individual task display
│   ├── TaskModal.tsx    # Task creation/editing modal
│   └── FilterPanel.tsx  # Filtering and search panel
├── context/             # React Context for state management
│   └── TaskContext.tsx  # Task state and actions
├── types/               # TypeScript type definitions
│   └── index.ts         # Task and filter types
├── utils/               # Utility functions
│   └── dateUtils.ts     # Date manipulation helpers
└── App.tsx              # Main application component
```

## Key Features Implementation

### Drag & Drop
- Uses @dnd-kit for robust drag & drop functionality
- Supports both task movement and edge resizing
- Provides visual feedback during interactions

### State Management
- React Context API for global state
- Local state for UI interactions
- Optimized re-renders with useCallback and useMemo

### Date Handling
- date-fns for reliable date operations
- Proper timezone handling
- Calendar grid generation

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interactions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created as a technical assignment demonstration.
