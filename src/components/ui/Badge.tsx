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
      background: 'var(--bg-elevated)',
      color: 'var(--text-main)',
      border: '1px solid var(--border-subtle)',
    },
    secondary: {
      background: isActive ? 'var(--accent-primary)' : 'var(--bg-surface)',
      color: isActive ? 'var(--accent-fg)' : 'var(--text-muted)',
      border: isActive ? '1px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
      fontWeight: isActive ? 700 : 500,
    },
    active: {
      background: 'var(--status-active-bg)',
      color: 'var(--status-active-text)',
      border: '1px solid rgba(245, 158, 11, 0.3)',
      fontWeight: 600,
    },
    archived: {
      background: 'var(--status-archived-bg)',
      color: 'var(--status-archived-text)',
      border: '1px solid var(--border-subtle)',
    },
  };

  return (
    <span
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '3px 9px',
        borderRadius: 'var(--radius-xs)',
        fontSize: '0.75rem',
        fontFamily: 'var(--font-mono)',
        letterSpacing: '0.02em',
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
