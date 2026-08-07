import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, style, ...props }, ref) => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
        {label && (
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-muted)' }}>
            {label}
          </label>
        )}
        <input
          ref={ref}
          style={{
            width: '100%',
            padding: '11px 16px',
            borderRadius: 'var(--radius-md)',
            background: '#0f0f0f',
             border: error ? '1px solid #ffffff' : '1px solid var(--border-glass)',
            color: 'var(--text-main)',
            fontSize: '0.95rem',
            outline: 'none',
            transition: 'border-color var(--transition-fast)',
            fontFamily: 'var(--font-sans)',
            ...style,
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = '#ffffff';
          }}
          onBlur={(e) => {
             e.currentTarget.style.borderColor = error ? '#ffffff' : 'var(--border-glass)';
          }}
          {...props}
        />
        {error && (
           <span style={{ fontSize: '0.8rem', color: '#ffffff' }}>{error}</span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
