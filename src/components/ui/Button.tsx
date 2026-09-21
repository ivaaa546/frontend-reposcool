import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'glass' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled,
  style,
  className,
  ...props
}) => {
  const baseStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    borderRadius: 'var(--radius-sm)',
    fontWeight: 600,
    cursor: disabled || isLoading ? 'not-allowed' : 'pointer',
    opacity: disabled || isLoading ? 0.55 : 1,
    transition: 'all var(--transition-fast)',
    border: '1px solid transparent',
    outline: 'none',
    fontFamily: 'var(--font-sans)',
    letterSpacing: '-0.01em',
    whiteSpace: 'nowrap' as const,
    userSelect: 'none',
  };

  const sizes = {
    sm: { padding: '6px 12px', fontSize: '0.82rem', borderRadius: 'var(--radius-xs)' },
    md: { padding: '9px 18px', fontSize: '0.88rem', borderRadius: 'var(--radius-sm)' },
    lg: { padding: '12px 24px', fontSize: '0.96rem', borderRadius: 'var(--radius-md)' },
  };

  const variants: Record<string, React.CSSProperties> = {
    primary: {
      background: 'var(--accent-primary)',
      color: 'var(--accent-fg)',
      borderColor: 'transparent',
      boxShadow: '0 2px 8px rgba(245, 158, 11, 0.25)',
      fontWeight: 700,
    },
    secondary: {
      background: 'var(--bg-surface)',
      color: 'var(--text-main)',
      borderColor: 'var(--border-subtle)',
    },
    outline: {
      background: 'transparent',
      color: 'var(--text-main)',
      borderColor: 'var(--border-medium)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-muted)',
      borderColor: 'transparent',
    },
    glass: {
      background: 'var(--bg-surface)',
      color: 'var(--text-main)',
      borderColor: 'var(--border-subtle)',
    },
    danger: {
      background: 'rgba(239, 68, 68, 0.12)',
      color: '#ef4444',
      borderColor: 'rgba(239, 68, 68, 0.28)',
    },
  };

  return (
    <button
      className={className}
      style={{
        ...baseStyle,
        ...sizes[size],
        ...variants[variant],
        ...style,
      }}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <Loader2 size={16} className="animate-spin" />}
      {children}
    </button>
  );
};
