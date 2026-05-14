import React, { useState } from 'react';
import type { Task, Priority, Status, Page } from '../types';
import { supabase } from '../supabase-client';

interface AddTaskPageProps {
  onAdd: (task: Task) => void;
  onNavigate: (page: Page) => void;
}

const AddTaskPage: React.FC<AddTaskPageProps> = ({ onAdd, onNavigate }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('low');
  const [status, setStatus] = useState<Status>('todo');
  const [dueDate, setDueDate] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!title.trim()) e.title = 'Title is required';
    if (!dueDate) e.dueDate = 'Due date is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleAddTag = () => {
    const cleaned = tagInput.trim().toLowerCase().replace(/\s+/g, '-');
    if (cleaned && !tags.includes(cleaned) && tags.length < 5) {
      setTags(prev => [...prev, cleaned]);
      setTagInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    const newTask: Task = {
      id: 1 + Math.floor(Math.random() * 1000000),
      title: title.trim(),
      description: description.trim(),
      priority,
      status,
      dueDate,
      createdAt: new Date(),
      tags,
    };
    onAdd(newTask);
    setSubmitted(true);
    // Insert into Supabase
    const { error } = await supabase.from('tasks').insert({
      id: newTask.id,
      title: newTask.title,
      description: newTask.description,
      priority: newTask.priority,
      status: newTask.status,
      due_date: newTask.dueDate,
      created_at: newTask.createdAt,
      tags: newTask.tags,
    })
    if (error) {
      console.error('Error inserting task:', error.message);
    }
    setTimeout(() => {
      onNavigate('home');
    }, 1500);
  };

  const inputStyle = (hasError?: boolean): React.CSSProperties => ({
    background: '#111',
    border: `1px solid ${hasError ? '#f87171' : '#222'}`,
    borderRadius: '10px',
    color: '#e5e7eb',
    padding: '12px 16px',
    fontSize: '0.9rem',
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s',
    fontFamily: 'inherit',
  });

  const labelStyle: React.CSSProperties = {
    color: '#9ca3af',
    fontSize: '0.82rem',
    fontWeight: 600,
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    marginBottom: '6px',
    display: 'block',
  };

  const priorityColors: Record<Priority, { bg: string; border: string; color: string }> = {
    low: { bg: 'rgba(96,165,250,0.12)', border: 'rgba(96,165,250,0.4)', color: '#60a5fa' },
    medium: { bg: 'rgba(251,191,36,0.12)', border: 'rgba(251,191,36,0.4)', color: '#fbbf24' },
    high: { bg: 'rgba(248,113,113,0.12)', border: 'rgba(248,113,113,0.4)', color: '#f87171' },
  };

  const statusOptions: { value: Status; label: string; emoji: string }[] = [
    { value: 'todo', label: 'To Do', emoji: '📋' },
    { value: 'in-progress', label: 'In Progress', emoji: '⚡' },
    { value: 'done', label: 'Done', emoji: '✅' },
  ];

  if (submitted) {
    return (
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        minHeight: '70vh', gap: '1rem',
      }}>
        <div style={{
          width: '72px', height: '72px',
          background: 'rgba(34,197,94,0.15)', border: '2px solid #22c55e',
          borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '2rem',
          animation: 'pop 0.3s ease',
        }}>✓</div>
        <h2 style={{ color: '#22c55e', fontWeight: 700, fontSize: '1.3rem', margin: 0 }}>Task Created!</h2>
        <p style={{ color: '#6b7280', margin: 0, fontSize: '0.9rem' }}>Redirecting to home...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '680px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <button
          onClick={() => onNavigate('home')}
          style={{
            background: 'transparent', border: 'none', color: '#6b7280',
            cursor: 'pointer', fontSize: '0.85rem', padding: '0',
            display: 'flex', alignItems: 'center', gap: '6px',
            marginBottom: '1rem', transition: 'color 0.15s',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#22c55e'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#6b7280'; }}
        >← Back to tasks</button>
        <h1 style={{ color: '#f9fafb', fontSize: '1.75rem', fontWeight: 700, margin: 0 }}>Add New Task</h1>
        <p style={{ color: '#6b7280', margin: '4px 0 0 0', fontSize: '0.9rem' }}>
          Fill in the details below to create a new task
        </p>
      </div>

      {/* Form Card */}
      <div style={{
        background: '#0a0a0a', border: '1px solid #1a1a1a',
        borderRadius: '16px', padding: '2rem',
        display: 'flex', flexDirection: 'column', gap: '1.5rem',
      }}>
        {/* Title */}
        <div>
          <label style={labelStyle}>Task Title *</label>
          <input
            type="text"
            placeholder="What needs to be done?"
            value={title}
            onChange={e => { setTitle(e.target.value); if (errors.title) setErrors(prev => ({ ...prev, title: '' })); }}
            style={inputStyle(!!errors.title)}
            onFocus={e => { if (!errors.title) (e.currentTarget as HTMLInputElement).style.borderColor = '#22c55e'; }}
            onBlur={e => { if (!errors.title) (e.currentTarget as HTMLInputElement).style.borderColor = '#222'; }}
          />
          {errors.title && <span style={{ color: '#f87171', fontSize: '0.78rem', marginTop: '4px', display: 'block' }}>{errors.title}</span>}
        </div>

        {/* Description */}
        <div>
          <label style={labelStyle}>Description</label>
          <textarea
            placeholder="Add more details about this task..."
            value={description}
            onChange={e => setDescription(e.target.value)}
            rows={3}
            style={{ ...inputStyle(), resize: 'vertical', minHeight: '80px' }}
            onFocus={e => { (e.currentTarget as HTMLTextAreaElement).style.borderColor = '#22c55e'; }}
            onBlur={e => { (e.currentTarget as HTMLTextAreaElement).style.borderColor = '#222'; }}
          />
        </div>

        {/* Priority */}
        <div>
          <label style={labelStyle}>Priority</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            {(['low', 'medium', 'high'] as Priority[]).map(p => {
              const c = priorityColors[p];
              const isSelected = priority === p;
              return (
                <button
                  key={p}
                  onClick={() => setPriority(p)}
                  style={{
                    flex: 1, padding: '12px',
                    background: isSelected ? c.bg : 'transparent',
                    border: `1px solid ${isSelected ? c.border : '#222'}`,
                    borderRadius: '10px', cursor: 'pointer',
                    color: isSelected ? c.color : '#6b7280',
                    fontWeight: isSelected ? 700 : 400,
                    fontSize: '0.875rem', transition: 'all 0.2s',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                  }}
                >
                  <span>{p === 'high' ? '🔴' : p === 'medium' ? '🟡' : '🔵'}</span>
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Status */}
        <div>
          <label style={labelStyle}>Initial Status</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            {statusOptions.map(({ value, label, emoji }) => (
              <button
                key={value}
                onClick={() => setStatus(value)}
                style={{
                  flex: 1, padding: '12px',
                  background: status === value ? 'rgba(34,197,94,0.1)' : 'transparent',
                  border: `1px solid ${status === value ? 'rgba(34,197,94,0.4)' : '#222'}`,
                  borderRadius: '10px', cursor: 'pointer',
                  color: status === value ? '#22c55e' : '#6b7280',
                  fontWeight: status === value ? 700 : 400,
                  fontSize: '0.8rem', transition: 'all 0.2s',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                }}
              >
                <span>{emoji}</span>{label}
              </button>
            ))}
          </div>
        </div>

        {/* Due Date */}
        <div>
          <label style={labelStyle}>Due Date *</label>
          <input
            type="date"
            value={dueDate}
            onChange={e => { setDueDate(e.target.value); if (errors.dueDate) setErrors(prev => ({ ...prev, dueDate: '' })); }}
            style={{ ...inputStyle(!!errors.dueDate), colorScheme: 'dark' }}
            onFocus={e => { if (!errors.dueDate) (e.currentTarget as HTMLInputElement).style.borderColor = '#22c55e'; }}
            onBlur={e => { if (!errors.dueDate) (e.currentTarget as HTMLInputElement).style.borderColor = '#222'; }}
          />
          {errors.dueDate && <span style={{ color: '#f87171', fontSize: '0.78rem', marginTop: '4px', display: 'block' }}>{errors.dueDate}</span>}
        </div>

        {/* Tags */}
        <div>
          <label style={labelStyle}>Tags <span style={{ color: '#4b5563', fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>(max 5)</span></label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              placeholder="Type a tag and press Enter"
              value={tagInput}
              onChange={e => setTagInput(e.target.value)}
              onKeyDown={handleKeyDown}
              style={{ ...inputStyle(), flex: 1 }}
              onFocus={e => { (e.currentTarget as HTMLInputElement).style.borderColor = '#22c55e'; }}
              onBlur={e => { (e.currentTarget as HTMLInputElement).style.borderColor = '#222'; }}
              disabled={tags.length >= 5}
            />
            <button
              onClick={handleAddTag}
              disabled={tags.length >= 5 || !tagInput.trim()}
              style={{
                background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)',
                color: '#22c55e', borderRadius: '10px', padding: '0 16px',
                cursor: tags.length >= 5 || !tagInput.trim() ? 'not-allowed' : 'pointer',
                fontWeight: 600, fontSize: '0.9rem', transition: 'all 0.15s',
                opacity: tags.length >= 5 || !tagInput.trim() ? 0.5 : 1,
              }}
            >Add</button>
          </div>
          {tags.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '10px' }}>
              {tags.map(tag => (
                <span
                  key={tag}
                  style={{
                    background: 'rgba(34,197,94,0.08)', color: '#4ade80',
                    border: '1px solid rgba(34,197,94,0.2)',
                    borderRadius: '20px', padding: '3px 12px', fontSize: '0.8rem',
                    display: 'flex', alignItems: 'center', gap: '6px',
                  }}
                >
                  #{tag}
                  <button
                    onClick={() => setTags(prev => prev.filter(t => t !== tag))}
                    style={{
                      background: 'none', border: 'none', color: '#4ade80',
                      cursor: 'pointer', fontSize: '0.75rem', padding: '0',
                      opacity: 0.7, lineHeight: 1,
                    }}
                  >✕</button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          style={{
            background: 'linear-gradient(135deg, #22c55e, #16a34a)',
            border: 'none', borderRadius: '10px',
            color: '#000', padding: '14px',
            fontWeight: 700, fontSize: '1rem', cursor: 'pointer',
            boxShadow: '0 4px 15px rgba(34,197,94,0.25)',
            transition: 'all 0.2s', marginTop: '0.5rem',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-1px)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 6px 20px rgba(34,197,94,0.4)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 4px 15px rgba(34,197,94,0.25)'; }}
        >
          Create Task →
        </button>
      </div>
    </div>
  );
};

export default AddTaskPage;