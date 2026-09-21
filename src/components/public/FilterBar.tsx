import React from 'react';
import { Category, Tag } from '../../types';

interface FilterBarProps {
  categories: Category[];
  tags: Tag[];
  selectedCategory?: string;
  selectedTag?: string;
  onSelectCategory: (slug?: string) => void;
  onSelectTag: (slug?: string) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  categories,
  tags,
  selectedCategory,
  selectedTag,
  onSelectCategory,
  onSelectTag,
}) => {
  return (
    <div className="filter-shell">
      <div className="filter-shell__section">
        <div className="filter-shell__row">
          <button
            type="button"
            className={`specimen-pill ${!selectedCategory ? 'active' : ''}`}
            onClick={() => onSelectCategory(undefined)}
          >
            <span>Todos los proyectos</span>
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`specimen-pill ${selectedCategory === cat.slug ? 'active' : ''}`}
              onClick={() => onSelectCategory(selectedCategory === cat.slug ? undefined : cat.slug)}
            >
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {tags.length > 0 && (
        <div className="filter-shell__section" style={{ marginTop: '2px' }}>
          <div className="filter-shell__row">
            {tags.map((tag) => (
              <button
                key={tag.id}
                type="button"
                className={`specimen-pill ${selectedTag === tag.slug ? 'active' : ''}`}
                style={{
                  padding: '4px 10px',
                  fontSize: '0.78rem',
                  fontFamily: 'var(--font-mono)',
                  borderRadius: 'var(--radius-xs)',
                }}
                onClick={() => onSelectTag(selectedTag === tag.slug ? undefined : tag.slug)}
              >
                #{tag.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
