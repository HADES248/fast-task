import React, { useState } from 'react';
import type { Task, Priority, Status } from '../types';

interface TaskCardProps {
  task: Task;
  onDelete: (id: number) => void;
  onStatusChange: (id: number, status: Status) => void;
}

const priorityConfig: Record<Priority, { color: string; bg: string; label: string }> = {
  low:    { color: '#60a5fa', bg: 'rgba(96,165,250,0.1)',  label: 'Low' },
  medium: { color: '#fbbf24', bg: 'rgba(251,191,36,0.1)',  label: 'Medium' },
  high:   { color: '#f87171', bg: 'rgba(248,113,113,0.1)', label: 'High' },
};

const statusConfig: Record<Status, { color: string; bg: string; label: string }> = {
  'todo':        { color: '#9ca3af', bg: 'rgba(156,163,175,0.1)', label: 'To Do' },
  'in-progress': { color: '#fbbf24', bg: 'rgba(251,191,36,0.1)',  label: 'In Progress' },
  'done':        { color: '#22c55e', bg: 'rgba(34,197,94,0.1)',   label: 'Done' },
};

const TaskCard: React.FC<TaskCardProps> = ({ task, onDelete, onStatusChange }) => {
  const [hovered, setHovered] = useState(false);
  const pri = priorityConfig[task.priority];
  const sta = statusConfig[task.status];

  const nextStatus: Record<Status, Status> = {
    'todo': 'in-progress',
    'in-progress': 'done',
    'done': 'todo',
  };

  const formatDate = (d: string) => new Date(d).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });

  const isOverdue = task.status !== 'done' && new Date(task.dueDate) < new Date();

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? '#141414' : '#0f0f0f',
        border: `1px solid ${hovered ? '#2a2a2a' : '#1a1a1a'}`,
        borderRadius: '12px',
        padding: '20px',
        transition: 'all 0.2s ease',
        transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow: hovered ? '0 8px 30px rgba(0,0,0,0.4)' : 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Priority stripe */}
      <div style={{
        position: 'absolute', top: 0, left: 0,
        width: '3px', height: '100%',
        background: pri.color, borderRadius: '12px 0 0 12px',
      }} />

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', paddingLeft: '8px' }}>
        <div style={{ flex: 1 }}>
          <h3 style={{
            color: task.status === 'done' ? '#6b7280' : '#f3f4f6',
            fontSize: '1rem', fontWeight: 600, margin: 0,
            textDecoration: task.status === 'done' ? 'line-through' : 'none',
            lineHeight: 1.4,
          }}>{task.title}</h3>
          {task.description && (
            <p style={{ color: '#6b7280', fontSize: '0.825rem', margin: '4px 0 0 0', lineHeight: 1.5 }}>
              {task.description}
            </p>
          )}
        </div>
        <button
          onClick={() => onDelete(task.id)}
          style={{
            background: 'transparent', border: 'none',
            color: '#4b5563', cursor: 'pointer', fontSize: '1rem',
            padding: '2px 6px', borderRadius: '6px',
            transition: 'all 0.15s',
            flexShrink: 0, marginLeft: '8px',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#f87171'; (e.currentTarget as HTMLButtonElement).style.background = 'rgba(248,113,113,0.1)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#4b5563'; (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
          title="Delete task"
        >✕</button>
      </div>

      {/* Tags */}
      {task.tags.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', paddingLeft: '8px' }}>
          {task.tags.map(tag => (
            <span key={tag} style={{
              background: 'rgba(34,197,94,0.08)', color: '#4ade80',
              border: '1px solid rgba(34,197,94,0.15)',
              borderRadius: '20px', padding: '2px 10px', fontSize: '0.72rem', fontWeight: 500,
            }}>#{tag}</span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        paddingLeft: '8px', paddingTop: '4px',
        borderTop: '1px solid #1a1a1a',
      }}>
        {/* Badges */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <span style={{
            background: pri.bg, color: pri.color,
            border: `1px solid ${pri.color}33`,
            borderRadius: '20px', padding: '2px 10px', fontSize: '0.72rem', fontWeight: 500,
          }}>{pri.label}</span>
          <span style={{
            background: sta.bg, color: sta.color,
            border: `1px solid ${sta.color}33`,
            borderRadius: '20px', padding: '2px 10px', fontSize: '0.72rem', fontWeight: 500,
          }}>{sta.label}</span>
        </div>

        {/* Due date + Advance button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {task.dueDate && (
            <span style={{ fontSize: '0.72rem', color: isOverdue ? '#f87171' : '#6b7280' }}>
              {isOverdue ? '⚠ ' : '📅 '}{formatDate(task.dueDate)}
            </span>
          )}
          <button
            onClick={() => onStatusChange(task.id, nextStatus[task.status])}
            style={{
              background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.25)',
              color: '#22c55e', borderRadius: '6px', padding: '3px 10px',
              fontSize: '0.72rem', fontWeight: 600, cursor: 'pointer',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(34,197,94,0.2)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(34,197,94,0.1)'; }}
          >
            {task.status === 'done' ? '↩ Reset' : task.status === 'todo' ? '▶ Start' : '✓ Done'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;