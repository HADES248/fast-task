import React, { useEffect, useState } from 'react';
import type { Task, Status, Page } from './types';
import Navbar from './components/Navbar';
import HomePage from './pages/Home';
import AddTaskPage from './pages/AddTask';
import AboutPage from './pages/About';
import { supabase } from './supabase-client';

const SEED_TASKS: Task[] = [
  {
    id: 1,
    title: 'Set up Supabase project',
    description: 'Create a new project, configure environment variables, and install the JS client.',
    priority: 'high',
    status: 'done',
    dueDate: '2025-05-10',
    createdAt: new Date('2025-05-01T10:00:00Z'),
    tags: ['supabase', 'setup'],
  },
  {
    id: 2,
    title: 'Design database schema',
    description: 'Create the tasks table with proper columns, indexes, and Row Level Security policies.',
    priority: 'high',
    status: 'in-progress',
    dueDate: '2025-05-20',
    createdAt: new Date('2025-05-02T09:00:00Z'),
    tags: ['database', 'postgres'],
  },
  {
    id: 3,
    title: 'Implement user authentication',
    description: 'Add email/password sign-up and OAuth login via Supabase Auth.',
    priority: 'medium',
    status: 'todo',
    dueDate: '2025-05-28',
    createdAt: new Date('2025-05-03T11:00:00Z'),
    tags: ['auth'],
  },
  {
    id: 4,
    title: 'Hook up CRUD operations',
    description: 'Replace local state with real Supabase queries: insert, select, update, delete.',
    priority: 'medium',
    status: 'todo',
    dueDate: '2025-06-01',
    createdAt: new Date('2025-05-04T08:00:00Z'),
    tags: ['supabase', 'crud'],
  },
  {
    id: 5,
    title: 'Add real-time subscriptions',
    description: 'Use Supabase Realtime to sync task updates across all open browser tabs.',
    priority: 'low',
    status: 'todo',
    dueDate: '2025-06-10',
    createdAt: new Date('2025-05-05T14:00:00Z'),
    tags: ['realtime'],
  },
];

const App: React.FC = () => {
  const [page, setPage] = useState<Page>('home');
  const [tasks, setTasks] = useState<Task[]>([]);

  const fetchTasks = async () => {
    const { error, data } = await supabase.from('tasks').select('*').order('created_at', { ascending: true });
    if (error) {
      console.error('Error fetching tasks:', error.message);
      return [];
    }
    setTasks(data || SEED_TASKS);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = (task: Task) => {
    setTasks(prev => [task, ...prev]);
  };

  const handleDeleteTask = async (id: number) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    await supabase.from('tasks').delete().eq('id', id);
  };

  const handleStatusChange = async (id: number, status: Status) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status } : t));
    await supabase.from('tasks').update({ status }).eq('id', id);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#050505',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    }}>
      {/* Global styles */}
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0a0a0a; }
        ::-webkit-scrollbar-thumb { background: #222; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #333; }
        input[type="date"]::-webkit-calendar-picker-indicator { filter: invert(0.5); cursor: pointer; }
        select option { background: #111; color: #e5e7eb; }
        @keyframes pop {
          0% { transform: scale(0.5); opacity: 0; }
          80% { transform: scale(1.15); }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>

      <Navbar
        currentPage={page}
        onNavigate={setPage}
        taskCount={tasks.length}
      />

      <main>
        {page === 'home' && (
          <HomePage
            tasks={tasks}
            onDelete={handleDeleteTask}
            onStatusChange={handleStatusChange}
            onNavigate={setPage}
          />
        )}
        {page === 'add' && (
          <AddTaskPage
            onAdd={handleAddTask}
            onNavigate={setPage}
          />
        )}
        {page === 'about' && (
          <AboutPage onNavigate={setPage} />
        )}
      </main>
    </div>
  );
};

export default App;