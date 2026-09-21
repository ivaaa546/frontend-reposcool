import React, { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Buscar proyectos, herramientas, librerías...',
}) => {
  const [term, setTerm] = useState(value);
  const [prevValue, setPrevValue] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (value !== prevValue) {
    setPrevValue(value);
    setTerm(value);
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  const handleChange = (next: string) => {
    setTerm(next);

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      onChange(next);
    }, 280);
  };

  return (
    <div className="search-shell">
      <Search size={18} className="search-shell__icon" />
      <input
        ref={inputRef}
        type="text"
        value={term}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="search-shell__input"
        style={{ paddingRight: term ? '44px' : '64px' }}
      />
      {term ? (
        <button
          type="button"
          onClick={() => {
            setTerm('');
            onChange('');
            inputRef.current?.focus();
          }}
          className="search-shell__clear"
          aria-label="Limpiar búsqueda"
        >
          <X size={14} />
        </button>
      ) : (
        <kbd
          style={{
            position: 'absolute',
            right: '14px',
            top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
            fontSize: '0.7rem',
            fontFamily: 'var(--font-mono)',
            color: 'var(--text-dim)',
            background: 'var(--bg-canvas)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-xs)',
            padding: '2px 6px',
            userSelect: 'none',
          }}
        >
          ⌘K
        </kbd>
      )}
    </div>
  );
};
