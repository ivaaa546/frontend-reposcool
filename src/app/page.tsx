'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { SearchX, X, Layers } from 'lucide-react';
import { Navbar } from '../components/public/Navbar';
import { Footer } from '../components/public/Footer';
import { SearchBar } from '../components/public/SearchBar';
import { FilterBar } from '../components/public/FilterBar';
import { PostCard } from '../components/public/PostCard';
import { Skeleton } from '../components/ui/Skeleton';
import { api } from '../lib/api';
import { Category, Post, Tag } from '../types';
import styles from './page.module.css';

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
  const [selectedTag, setSelectedTag] = useState<string | undefined>();
  const [searchResetKey, setSearchResetKey] = useState(0);

  const activeCategory = categories.find((category) => category.slug === selectedCategory);
  const activeTag = tags.find((tag) => tag.slug === selectedTag);
  const hasFilters = Boolean(search || selectedCategory || selectedTag);

  const clearFilters = useCallback(() => {
    setSearch('');
    setSelectedCategory(undefined);
    setSelectedTag(undefined);
    setSearchResetKey((key) => key + 1);
  }, []);

  useEffect(() => {
    async function loadTaxonomies() {
      const [categoriesResponse, tagsResponse] = await Promise.all([
        api.getCategories().catch(() => ({ categories: [] })),
        api.getTags().catch(() => ({ tags: [] })),
      ]);
      setCategories(categoriesResponse.categories || []);
      setTags(tagsResponse.tags || []);
    }

    loadTaxonomies();
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadPosts() {
      setLoading(true);
      try {
        const response = await api.getPublicPosts({
          q: search || undefined,
          category: selectedCategory,
          tag: selectedTag,
        });
        if (!cancelled) setPosts(response.posts || []);
      } catch (error) {
        console.error('Error cargando publicaciones:', error);
        if (!cancelled) setPosts([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadPosts();
    return () => {
      cancelled = true;
    };
  }, [search, selectedCategory, selectedTag]);

  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.main}>
        {/* Hero Section Editorial */}
        <section className={styles.heroSection}>
          <div className={styles.heroHeader}>
            <div className={styles.heroContent}>
              <h1 className={styles.heroTitle}>
                Descubre proyectos y <br />
                <span className={styles.heroHighlight}>herramientas geniales</span>
              </h1>
              <p className={styles.heroSubtitle}>
                Una colección cuidadosamente seleccionada de repositorios, aplicaciones web y recursos para desarrolladores y creadores.
              </p>
            </div>

            <div className={styles.heroDocket}>
              <div className={styles.heroDocketItem}>
                <span className={styles.heroDocketLabel}>Archivo</span>
                <span className={`${styles.heroDocketValue} tabular-nums`}>{posts.length} piezas</span>
              </div>
              <div className={styles.heroDocketDivider} />
              <div className={styles.heroDocketItem}>
                <span className={styles.heroDocketLabel}>Categorías</span>
                <span className={`${styles.heroDocketValue} tabular-nums`}>{categories.length} temas</span>
              </div>
            </div>
          </div>

          <div className={styles.searchContainer}>
            <SearchBar
              key={searchResetKey}
              value={search}
              onChange={setSearch}
              placeholder="Buscar por proyecto, descripción, autor o tecnología..."
            />
          </div>
        </section>

        {/* Catálogo y Filtros */}
        <section className={styles.catalog}>
          <div className={styles.catalogHeader}>
            <div className={styles.catalogLabel}>
              <Layers size={15} color="var(--accent-primary)" />
              <span>Colección curada</span>
            </div>
            <span className={`${styles.resultLabel} tabular-nums`}>
              {loading ? 'Actualizando...' : `${posts.length} ${posts.length === 1 ? 'resultado disponible' : 'resultados disponibles'}`}
            </span>
          </div>

          <div className={styles.filterDock}>
            <FilterBar
              categories={categories}
              tags={tags}
              selectedCategory={selectedCategory}
              selectedTag={selectedTag}
              onSelectCategory={setSelectedCategory}
              onSelectTag={setSelectedTag}
            />
          </div>

          {hasFilters && (
            <div className={styles.activeFilters}>
              {search && (
                <span className={styles.activeFilterChip}>
                  Búsqueda: “{search}”
                </span>
              )}
              {activeCategory && (
                <span className={styles.activeFilterChip}>
                  Categoría: {activeCategory.name}
                </span>
              )}
              {activeTag && (
                <span className={styles.activeFilterChip}>
                  #{activeTag.name}
                </span>
              )}
              <button type="button" className={styles.clearButton} onClick={clearFilters}>
                <X size={13} />
                <span>Restablecer filtros</span>
              </button>
            </div>
          )}

          {/* Cuadrícula de Proyectos */}
          {loading ? (
            <div className={styles.grid}>
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div className={styles.skeletonCard} key={item}>
                  <Skeleton height="160px" borderRadius="10px" />
                  <Skeleton width="40%" height="14px" />
                  <Skeleton width="85%" height="24px" />
                  <Skeleton width="100%" height="16px" />
                  <Skeleton width="90%" height="16px" />
                </div>
              ))}
            </div>
          ) : posts.length > 0 ? (
            <div className={styles.grid}>
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-state__icon">
                <SearchX size={26} />
              </span>
              <h3 className="empty-state__title">No se encontraron proyectos</h3>
              <p className="empty-state__copy">
                No hay publicaciones que coincidan con los criterios seleccionados. Prueba con otros términos o restablece los filtros.
              </p>
              {hasFilters && (
                <button type="button" className={styles.clearButton} onClick={clearFilters} style={{ marginTop: '8px' }}>
                  Restablecer todos los filtros
                </button>
              )}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
