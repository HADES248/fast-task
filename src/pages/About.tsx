import React from 'react';
import type { Page } from '../types';

interface AboutPageProps {
  onNavigate: (page: Page) => void;
}

const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const techStack = [
    { name: 'React',       icon: '⚛️',  desc: 'UI component library',         color: '#60a5fa' },
    { name: 'TypeScript',  icon: '🔷',  desc: 'Type-safe JavaScript',          color: '#60a5fa' },
    { name: 'Supabase',    icon: '⚡',  desc: 'Backend as a Service (BaaS)',   color: '#22c55e' },
    { name: 'PostgreSQL',  icon: '🐘',  desc: 'Relational database (via Supabase)', color: '#60a5fa' },
  ];

  const features = [
    { icon: '✓',  title: 'Real-time Sync',     desc: 'Supabase Realtime enables live task updates across all sessions' },
    { icon: '🔐', title: 'Auth',                desc: 'User authentication via Supabase Auth (email, OAuth)' },
    { icon: '🗄️', title: 'Database',            desc: 'Tasks stored in a Postgres table with RLS policies' },
    { icon: '🚀', title: 'Instant API',         desc: 'Auto-generated REST & GraphQL API from your schema' },
    { icon: '📦', title: 'Storage',             desc: 'File attachments via Supabase Storage buckets' },
    { icon: '🔔', title: 'Edge Functions',      desc: 'Serverless functions for notifications or webhooks' },
  ];

  const learningGoals = [
    'Set up a Supabase project and configure environment variables',
    'Connect a React/TypeScript frontend to Supabase via the JS client',
    'Design a Postgres schema with Row Level Security (RLS)',
    'Perform CRUD operations using the Supabase client library',
    'Implement user authentication with protected routes',
    'Subscribe to real-time database changes using Supabase Realtime',
    'Deploy a full-stack app using Supabase + Vercel/Netlify',
  ];

  const cardStyle: React.CSSProperties = {
    background: '#0a0a0a',
    border: '1px solid #1a1a1a',
    borderRadius: '12px',
    padding: '20px',
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '860px', margin: '0 auto' }}>
      {/* Back button */}
      <button
        onClick={() => onNavigate('home')}
        style={{
          background: 'transparent', border: 'none', color: '#6b7280',
          cursor: 'pointer', fontSize: '0.85rem', padding: '0',
          display: 'flex', alignItems: 'center', gap: '6px',
          marginBottom: '1.5rem', transition: 'color 0.15s',
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#22c55e'; }}
        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#6b7280'; }}
      >← Back to tasks</button>

      {/* Hero */}
      <div style={{
        ...cardStyle,
        background: 'linear-gradient(135deg, rgba(34,197,94,0.06), rgba(22,163,74,0.03))',
        border: '1px solid rgba(34,197,94,0.15)',
        marginBottom: '1.5rem',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* BG glow */}
        <div style={{
          position: 'absolute', top: '-60px', right: '-60px',
          width: '200px', height: '200px',
          background: 'radial-gradient(circle, rgba(34,197,94,0.12), transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none',
        }} />
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', position: 'relative' }}>
          <div style={{
            width: '56px', height: '56px', flexShrink: 0,
            background: 'linear-gradient(135deg, #22c55e, #16a34a)',
            borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.75rem', fontWeight: 'bold', color: '#000',
          }}>✓</div>
          <div>
            <h1 style={{ color: '#f9fafb', fontSize: '1.75rem', fontWeight: 800, margin: 0, letterSpacing: '-0.5px' }}>
              About <span style={{ color: '#22c55e' }}>FastTask</span>
            </h1>
            <p style={{ color: '#9ca3af', margin: '6px 0 0 0', fontSize: '1rem', lineHeight: 1.6 }}>
              A task management application built as a hands-on learning project
            </p>
          </div>
        </div>
      </div>

      {/* Why section */}
      <div style={{ ...cardStyle, marginBottom: '1.5rem' }}>
        <h2 style={{ color: '#f3f4f6', fontSize: '1.1rem', fontWeight: 700, margin: '0 0 12px 0' }}>
          🎯 Why was this built?
        </h2>
        <div style={{
          background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.15)',
          borderRadius: '10px', padding: '16px 20px', marginBottom: '16px',
        }}>
          <p style={{ color: '#d1fae5', fontSize: '1.1rem', fontWeight: 600, margin: 0, lineHeight: 1.6 }}>
            💡 <em>"To learn Supabase"</em>
          </p>
        </div>
        <p style={{ color: '#9ca3af', fontSize: '0.9rem', lineHeight: 1.75, margin: 0 }}>
          FastTask was created as a practical learning exercise to explore{' '}
          <span style={{ color: '#22c55e', fontWeight: 600 }}>Supabase</span> — an open-source Firebase
          alternative that provides a powerful backend stack on top of PostgreSQL. Rather than building
          yet another todo app with local state, the goal was to wire up a real backend:
          authentication, a live database, and real-time subscriptions — all through Supabase's elegant developer APIs.
        </p>
      </div>

      {/* Tech Stack */}
      <div style={{ ...cardStyle, marginBottom: '1.5rem' }}>
        <h2 style={{ color: '#f3f4f6', fontSize: '1.1rem', fontWeight: 700, margin: '0 0 14px 0' }}>
          🛠 Tech Stack
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '10px' }}>
          {techStack.map(tech => (
            <div key={tech.name} style={{
              background: '#111', border: '1px solid #1f1f1f',
              borderRadius: '10px', padding: '14px 16px',
              display: 'flex', alignItems: 'center', gap: '12px',
              transition: 'border-color 0.2s',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = `${tech.color}44`; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = '#1f1f1f'; }}
            >
              <span style={{ fontSize: '1.5rem' }}>{tech.icon}</span>
              <div>
                <div style={{ color: '#f3f4f6', fontWeight: 700, fontSize: '0.9rem' }}>{tech.name}</div>
                <div style={{ color: '#6b7280', fontSize: '0.75rem', marginTop: '2px' }}>{tech.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Planned Supabase Features */}
      <div style={{ ...cardStyle, marginBottom: '1.5rem' }}>
        <h2 style={{ color: '#f3f4f6', fontSize: '1.1rem', fontWeight: 700, margin: '0 0 14px 0' }}>
          ⚡ Supabase Features to Explore
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '10px' }}>
          {features.map(f => (
            <div key={f.title} style={{
              background: '#111', border: '1px solid #1f1f1f',
              borderRadius: '10px', padding: '14px 16px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <span style={{ fontSize: '1.1rem' }}>{f.icon}</span>
                <span style={{ color: '#22c55e', fontWeight: 700, fontSize: '0.875rem' }}>{f.title}</span>
              </div>
              <p style={{ color: '#6b7280', fontSize: '0.8rem', margin: 0, lineHeight: 1.5 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Learning Goals */}
      <div style={{ ...cardStyle, marginBottom: '1.5rem' }}>
        <h2 style={{ color: '#f3f4f6', fontSize: '1.1rem', fontWeight: 700, margin: '0 0 14px 0' }}>
          📚 Learning Goals
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {learningGoals.map((goal, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
              <div style={{
                width: '22px', height: '22px', flexShrink: 0,
                background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.25)',
                borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#22c55e', fontSize: '0.7rem', fontWeight: 700, marginTop: '1px',
              }}>{i + 1}</div>
              <span style={{ color: '#9ca3af', fontSize: '0.875rem', lineHeight: 1.6 }}>{goal}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Supabase CTA */}
      <div style={{
        ...cardStyle,
        border: '1px solid rgba(34,197,94,0.2)',
        background: 'linear-gradient(135deg, rgba(34,197,94,0.05), transparent)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '1rem',
      }}>
        <div>
          <div style={{ color: '#f3f4f6', fontWeight: 700, fontSize: '1rem' }}>
            Ready to wire it up?
          </div>
          <div style={{ color: '#6b7280', fontSize: '0.85rem', marginTop: '4px' }}>
            Visit Supabase docs and start your first project for free
          </div>
        </div>
        <a
          href="https://supabase.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: 'linear-gradient(135deg, #22c55e, #16a34a)',
            borderRadius: '10px', padding: '10px 20px',
            color: '#000', fontWeight: 700, fontSize: '0.875rem',
            textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px',
            boxShadow: '0 4px 15px rgba(34,197,94,0.25)',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 6px 20px rgba(34,197,94,0.4)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 4px 15px rgba(34,197,94,0.25)'; }}
        >
          ⚡ supabase.com ↗
        </a>
      </div>

      {/* Footer */}
      <div style={{ textAlign: 'center', marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid #111' }}>
        <p style={{ color: '#374151', fontSize: '0.78rem', margin: 0 }}>
          Built with 💚 to learn Supabase • FastTask © {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
};

export default AboutPage;