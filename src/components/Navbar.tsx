import React from 'react';
import type { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  taskCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, taskCount }) => {
  const navItems: { label: string; page: Page }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Add Task', page: 'add' },
    { label: 'About', page: 'about' },
  ];

  return (
    <nav style={{
      background: '#0a0a0a',
      borderBottom: '1px solid #1a1a1a',
      padding: '0 2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: '64px',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backdropFilter: 'blur(10px)',
    }}>
      {/* Logo */}
      <div
        onClick={() => onNavigate('home')}
        style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
      >
        <div style={{
          width: '32px', height: '32px',
          background: 'linear-gradient(135deg, #22c55e, #16a34a)',
          borderRadius: '8px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '16px', fontWeight: 'bold', color: '#000',
        }}>✓</div>
        <span style={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.3px' }}>
          Fast<span style={{ color: '#22c55e' }}>Task</span>
        </span>
      </div>

      {/* Nav Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
        {navItems.map(({ label, page }) => (
          <button
            key={page}
            onClick={() => onNavigate(page)}
            style={{
              background: currentPage === page ? 'rgba(34,197,94,0.12)' : 'transparent',
              border: currentPage === page ? '1px solid rgba(34,197,94,0.3)' : '1px solid transparent',
              color: currentPage === page ? '#22c55e' : '#9ca3af',
              padding: '6px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '0.875rem',
              fontWeight: currentPage === page ? 600 : 400,
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => {
              if (currentPage !== page) {
                (e.currentTarget as HTMLButtonElement).style.color = '#fff';
                (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.05)';
              }
            }}
            onMouseLeave={e => {
              if (currentPage !== page) {
                (e.currentTarget as HTMLButtonElement).style.color = '#9ca3af';
                (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
              }
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Task Badge */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{
          background: 'rgba(34,197,94,0.1)',
          border: '1px solid rgba(34,197,94,0.2)',
          borderRadius: '20px',
          padding: '4px 12px',
          display: 'flex', alignItems: 'center', gap: '6px',
        }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e' }} />
          <span style={{ color: '#22c55e', fontSize: '0.8rem', fontWeight: 600 }}>
            {taskCount} task{taskCount !== 1 ? 's' : ''}
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;