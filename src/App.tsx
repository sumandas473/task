import React, { useState } from 'react';
import { TaskProvider } from './context/TaskContext';
import { Calendar } from './components/Calendar';
import { FilterPanel } from './components/FilterPanel';
import './App.css';

function App() {
  const [currentDate, setCurrentDate] = useState(new Date());

  return (
    <TaskProvider>
      <div className="app">
        <header className="app-header">
          <h1>Month View Task Planner</h1>
          <p>A simplified project management tool for creative productivity</p>
        </header>
        
        <main className="app-main">
          <div className="app-sidebar">
            <FilterPanel />
          </div>
          
          <div className="app-content">
            <Calendar currentDate={currentDate} />
          </div>
        </main>
      </div>
    </TaskProvider>
  );
}

export default App;
