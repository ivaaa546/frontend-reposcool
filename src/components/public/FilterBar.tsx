import React from 'react';
import { Category, Tag } from '../../types';
import { Badge } from '../ui/Badge';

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
        <span className="filter-shell__label">Categorías</span>
        <div className="filter-shell__row">
          <Badge isActive={!selectedCategory} onClick={() => onSelectCategory(undefined)}>
            Todas
          </Badge>
          {categories.map((cat) => (
            <Badge
              key={cat.id}
              isActive={selectedCategory === cat.slug}
              onClick={() => onSelectCategory(selectedCategory === cat.slug ? undefined : cat.slug)}
            >
              {cat.name}
            </Badge>
          ))}
        </div>
      </div>

      {tags.length > 0 && (
        <div className="filter-shell__section">
          <span className="filter-shell__label">Etiquetas</span>
          <div className="filter-shell__row">
            {tags.map((tag) => (
              <Badge
                key={tag.id}
                variant="primary"
                isActive={selectedTag === tag.slug}
                onClick={() => onSelectTag(selectedTag === tag.slug ? undefined : tag.slug)}
              >
                #{tag.name}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
