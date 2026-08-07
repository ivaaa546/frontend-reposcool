'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '../../lib/api';
import { Post } from '../../types';
import { PostTable } from '../../components/admin/PostTable';
import { Button } from '../../components/ui/Button';
import { SearchBar } from '../../components/public/SearchBar';
import { Skeleton } from '../../components/ui/Skeleton';
import { PlusCircle, RefreshCw } from 'lucide-react';

export default function AdminDashboard() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function loadPosts() {
      setLoading(true);
      try {
        const res = await api.getAdminPosts({ q: search || undefined });
        if (!cancelled) setPosts(res.posts || []);
      } catch (error) {
        const message = error instanceof Error ? error.message : '';
        if (!message.includes('Acceso no autorizado') && !message.includes('401')) {
          console.error('Error al cargar publicaciones en admin:', error);
        }
        if (!cancelled) setPosts([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadPosts();
    return () => {
      cancelled = true;
    };
  }, [search, refreshKey]);

  const handleToggleArchive = async (id: string) => {
    try {
      const res = await api.toggleArchivePost(id);
      setPosts((prev) => prev.map((p) => (p.id === id ? res.post : p)));
    } catch (err) {
      console.error('Error al cambiar estado:', err);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.deletePost(id);
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error('Error al eliminar publicación:', err);
    }
  };

  return (
    <div className="admin-content">
      <div className="admin-heading">
        <div>
          <span className="sectionIndex">ADMIN / PUBLICACIONES</span>
          <h1>Gestión de publicaciones</h1>
          <p>
            Administra los enlaces, edita información y controla el estado (activo/archivado).
          </p>
        </div>

        <Link href="/admin/posts/new">
          <Button variant="primary" size="md">
            <PlusCircle size={18} />
            <span>Nueva Publicación</span>
          </Button>
        </Link>
      </div>

      {/* Filtro y Búsqueda */}
      <div className="admin-toolbar">
        <div className="admin-toolbar__search">
          <SearchBar value={search} onChange={setSearch} placeholder="Filtrar por título, autor o contenido..." />
        </div>
        <Button variant="secondary" onClick={() => setRefreshKey((key) => key + 1)} title="Recargar">
          <RefreshCw size={16} />
        </Button>
      </div>

      {/* Tabla */}
      <div className="admin-table-panel">
        {loading ? (
          <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Skeleton height="40px" />
            <Skeleton height="40px" />
            <Skeleton height="40px" />
          </div>
        ) : (
          <PostTable posts={posts} onToggleArchive={handleToggleArchive} onDelete={handleDelete} />
        )}
      </div>
    </div>
  );
}
