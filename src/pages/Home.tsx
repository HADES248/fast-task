import React, { useState, useMemo } from 'react';
import type { Task, Status, Priority, Page } from '../types';
import TaskCard from '../badge/TaskCard';

interface HomePageProps {
  tasks: Task[];
  onDelete: (id: number) => void;
  onStatusChange: (id: number, status: Status) => void;
  onNavigate: (page: Page) => void;
}

type FilterStatus = 'all' | Status;
type FilterPriority = 'all' | Priority;
type SortBy = 'newest' | 'oldest' | 'due' | 'priority';

const HomePage: React.FC<HomePageProps> = ({ tasks, onDelete, onStatusChange, onNavigate }) => {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [filterPriority, setFilterPriority] = useState<FilterPriority>('all');
  const [sortBy, setSortBy] = useState<SortBy>('newest');

  const stats = useMemo(() => ({
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'todo').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    done: tasks.filter(t => t.status === 'done').length,
  }), [tasks]);

  const filtered = useMemo(() => {
    let result = [...tasks];
    if (search) result = result.filter(t =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase()) ||
      t.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()))
    );
    if (filterStatus !== 'all') result = result.filter(t => t.status === filterStatus);
    if (filterPriority !== 'all') result = result.filter(t => t.priority === filterPriority);
    const priorityOrder: Record<Priority, number> = { high: 0, medium: 1, low: 2 };
    result.sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sortBy === 'oldest') return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      if (sortBy === 'due') return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      if (sortBy === 'priority') return priorityOrder[a.priority] - priorityOrder[b.priority];
      return 0;
    });
    return result;
  }, [tasks, search, filterStatus, filterPriority, sortBy]);

  const inputStyle: React.CSSProperties = {
    background: '#111', border: '1px solid #222', borderRadius: '8px',
    color: '#e5e7eb', padding: '8px 14px', fontSize: '0.875rem',
    outline: 'none', transition: 'border-color 0.2s',
  };

  const btnGroupStyle = (active: boolean): React.CSSProperties => ({
    background: active ? 'rgba(34,197,94,0.15)' : 'transparent',
    border: `1px solid ${active ? 'rgba(34,197,94,0.4)' : '#222'}`,
    color: active ? '#22c55e' : '#6b7280',
    padding: '6px 14px', borderRadius: '8px', cursor: 'pointer',
    fontSize: '0.8rem', fontWeight: active ? 600 : 400, transition: 'all 0.15s',
  });

  const completionPct = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;

  return (
    <div style={{ padding: '2rem', maxWidth: '1100px', margin: '0 auto' }}>

      {/* Hero Stats */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ color: '#f9fafb', fontSize: '1.75rem', fontWeight: 700, margin: 0 }}>
              My Tasks
            </h1>
            <p style={{ color: '#6b7280', margin: '4px 0 0 0', fontSize: '0.9rem' }}>
              {stats.done} of {stats.total} tasks completed
            </p>
          </div>
          <button
            onClick={() => onNavigate('add')}
            style={{
              background: 'linear-gradient(135deg, #22c55e, #16a34a)',
              border: 'none', borderRadius: '10px',
              color: '#000', padding: '10px 22px',
              fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(34,197,94,0.3)',
              display: 'flex', alignItems: 'center', gap: '6px',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-1px)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 6px 20px rgba(34,197,94,0.4)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 4px 15px rgba(34,197,94,0.3)'; }}
          >
            <span style={{ fontSize: '1.1rem' }}>+</span> New Task
          </button>
        </div>

        {/* Progress bar */}
        {stats.total > 0 && (
          <div style={{ marginTop: '1.25rem' }}>
            <div style={{
              background: '#1a1a1a', borderRadius: '99px', height: '6px', overflow: 'hidden',
            }}>
              <div style={{
                width: `${completionPct}%`, height: '100%',
                background: 'linear-gradient(90deg, #16a34a, #22c55e, #4ade80)',
                borderRadius: '99px',
                transition: 'width 0.5s ease',
                boxShadow: '0 0 8px rgba(34,197,94,0.5)',
              }} />
            </div>
          </div>
        )}

        {/* Stat cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginTop: '1.25rem' }}>
          {[
            { label: 'Total', value: stats.total, color: '#a78bfa', bg: 'rgba(167,139,250,0.08)' },
            { label: 'To Do', value: stats.todo, color: '#9ca3af', bg: 'rgba(156,163,175,0.08)' },
            { label: 'In Progress', value: stats.inProgress, color: '#fbbf24', bg: 'rgba(251,191,36,0.08)' },
            { label: 'Done', value: stats.done, color: '#22c55e', bg: 'rgba(34,197,94,0.08)' },
          ].map(s => (
            <div key={s.label} style={{
              background: s.bg, border: `1px solid ${s.color}22`,
              borderRadius: '10px', padding: '14px 16px',
            }}>
              <div style={{ color: s.color, fontSize: '1.6rem', fontWeight: 700 }}>{s.value}</div>
              <div style={{ color: '#6b7280', fontSize: '0.78rem', marginTop: '2px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div style={{
        background: '#0a0a0a', border: '1px solid #1a1a1a',
        borderRadius: '12px', padding: '16px',
        display: 'flex', flexWrap: 'wrap', gap: '12px',
        alignItems: 'center', marginBottom: '1.5rem',
      }}>
        {/* Search */}
        <input
          type="text"
          placeholder="🔍  Search tasks..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ ...inputStyle, flex: '1', minWidth: '180px' }}
          onFocus={e => { (e.currentTarget as HTMLInputElement).style.borderColor = '#22c55e'; }}
          onBlur={e => { (e.currentTarget as HTMLInputElement).style.borderColor = '#222'; }}
        />

        {/* Status filter */}
        <div style={{ display: 'flex', gap: '4px' }}>
          {(['all', 'todo', 'in-progress', 'done'] as FilterStatus[]).map(s => (
            <button key={s} onClick={() => setFilterStatus(s)} style={btnGroupStyle(filterStatus === s)}>
              {s === 'all' ? 'All' : s === 'in-progress' ? 'Active' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>

        {/* Priority filter */}
        <div style={{ display: 'flex', gap: '4px' }}>
          {(['all', 'high', 'medium', 'low'] as FilterPriority[]).map(p => (
            <button key={p} onClick={() => setFilterPriority(p)} style={btnGroupStyle(filterPriority === p)}>
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value as SortBy)}
          style={{ ...inputStyle, cursor: 'pointer' }}
          onFocus={e => { (e.currentTarget as HTMLSelectElement).style.borderColor = '#22c55e'; }}
          onBlur={e => { (e.currentTarget as HTMLSelectElement).style.borderColor = '#222'; }}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="due">Due Date</option>
          <option value="priority">Priority</option>
        </select>
      </div>

      {/* Task Grid */}
      {filtered.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '5rem 2rem',
          background: '#0a0a0a', border: '1px dashed #1f1f1f',
          borderRadius: '16px',
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
            {tasks.length === 0 ? '🚀' : '🔍'}
          </div>
          <h3 style={{ color: '#9ca3af', fontWeight: 600, fontSize: '1.1rem', margin: 0 }}>
            {tasks.length === 0 ? 'No tasks yet!' : 'No tasks match your filters'}
          </h3>
          <p style={{ color: '#4b5563', fontSize: '0.875rem', margin: '8px 0 0 0' }}>
            {tasks.length === 0
              ? 'Click "New Task" to get started'
              : 'Try adjusting your search or filters'}
          </p>
          {tasks.length === 0 && (
            <button
              onClick={() => onNavigate('add')}
              style={{
                marginTop: '1.5rem',
                background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                border: 'none', borderRadius: '8px', color: '#000',
                padding: '10px 24px', fontWeight: 700, cursor: 'pointer', fontSize: '0.9rem',
              }}
            >+ Create your first task</button>
          )}
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1rem',
        }}>
          {filtered.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;