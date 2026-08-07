import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'active' | 'archived';
  onClick?: () => void;
  isActive?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'secondary',
  onClick,
  isActive = false,
}) => {
  const styles: Record<string, React.CSSProperties> = {
    primary: {
      background: 'rgba(255, 255, 255, 0.08)',
      color: '#e7e9ea',
      border: '1px solid rgba(255, 255, 255, 0.18)',
    },
    secondary: {
      background: isActive ? '#ffffff' : 'transparent',
      color: isActive ? '#000000' : 'var(--text-muted)',
      border: isActive ? '1px solid #ffffff' : '1px solid var(--border-glass)',
    },
    active: {
      background: 'var(--status-active-bg)',
      color: 'var(--status-active-text)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
    },
    archived: {
      background: 'var(--status-archived-bg)',
      color: 'var(--status-archived-text)',
      border: '1px solid rgba(113, 118, 123, 0.3)',
    },
  };

  return (
    <span
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '3px 10px',
        borderRadius: 'var(--radius-full)',
        fontSize: '0.78rem',
        fontWeight: 500,
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all var(--transition-fast)',
        userSelect: 'none',
        ...styles[variant],
      }}
    >
      {children}
    </span>
  );
};
