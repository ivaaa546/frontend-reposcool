import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'glass' | 'danger';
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
  ...props
}) => {
  const baseStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    borderRadius: 'var(--radius-full)',
    fontWeight: 700,
    cursor: disabled || isLoading ? 'not-allowed' : 'pointer',
    opacity: disabled || isLoading ? 0.5 : 1,
    transition: 'all var(--transition-fast)',
    border: 'none',
    outline: 'none',
    fontFamily: 'var(--font-sans)',
    letterSpacing: '-0.01em',
    whiteSpace: 'nowrap' as const,
  };

  const sizes = {
    sm: { padding: '6px 14px', fontSize: '0.82rem' },
    md: { padding: '10px 20px', fontSize: '0.9rem' },
    lg: { padding: '13px 26px', fontSize: '1rem' },
  };

  const variants: Record<string, React.CSSProperties> = {
    primary: {
      background: 'var(--accent-primary)',
      color: '#000000',
    },
    secondary: {
      background: 'transparent',
      color: 'var(--text-main)',
      border: '1px solid var(--border-glass)',
    },
    glass: {
      background: 'rgba(255, 255, 255, 0.06)',
      color: 'var(--text-main)',
      border: '1px solid var(--border-glass)',
    },
    danger: {
      background: 'rgba(255, 255, 255, 0.06)',
      color: '#ffffff',
      border: '1px solid rgba(255, 255, 255, 0.2)',
    },
  };

  return (
    <button
      style={{
        ...baseStyle,
        ...sizes[size],
        ...variants[variant],
        ...style,
      }}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span style={{ opacity: 0.7 }}>Procesando...</span>
      ) : (
        children
      )}
    </button>
  );
};
