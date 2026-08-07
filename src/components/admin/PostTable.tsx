import React from 'react';
import Link from 'next/link';
import { Post } from '../../types';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Edit2, Archive, ArchiveRestore, Trash2 } from 'lucide-react';

interface PostTableProps {
  posts: Post[];
  onToggleArchive: (id: string) => void;
  onDelete: (id: string) => void;
}

export const PostTable: React.FC<PostTableProps> = ({ posts, onToggleArchive, onDelete }) => {
  if (posts.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '48px 16px', color: 'var(--text-muted)' }}>
        No hay publicaciones registradas.
      </div>
    );
  }

  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-muted)' }}>
            <th style={{ padding: '12px 16px' }}>Título</th>
            <th style={{ padding: '12px 16px' }}>Autor</th>
            <th style={{ padding: '12px 16px' }}>Categorías</th>
            <th style={{ padding: '12px 16px' }}>Estado</th>
            <th style={{ padding: '12px 16px' }}>Fecha</th>
            <th style={{ padding: '12px 16px', textAlign: 'right' }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr
              key={post.id}
              style={{
                borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
                transition: 'background var(--transition-fast)',
              }}
            >
              <td style={{ padding: '14px 16px', fontWeight: 600 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <Link href={`/p/${post.slug}`} target="_blank" style={{ color: 'var(--text-main)', textDecoration: 'none' }}>
                    {post.title}
                  </Link>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>/{post.slug}</span>
                </div>
              </td>

              <td style={{ padding: '14px 16px', color: 'var(--text-muted)' }}>{post.author}</td>

              <td style={{ padding: '14px 16px' }}>
                <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                  {post.categories?.map((cat) => (
                    <Badge key={cat.id} variant="primary">{cat.name}</Badge>
                  ))}
                </div>
              </td>

              <td style={{ padding: '14px 16px' }}>
                <Badge variant={post.status === 'active' ? 'active' : 'archived'}>
                  {post.status === 'active' ? 'Activo' : 'Archivado'}
                </Badge>
              </td>

              <td style={{ padding: '14px 16px', color: 'var(--text-dim)', fontSize: '0.82rem' }}>
                {new Date(post.createdAt).toLocaleDateString()}
              </td>

              <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                <div style={{ display: 'inline-flex', gap: '6px', alignItems: 'center' }}>
                  <Link href={`/admin/posts/${post.id}/edit`}>
                    <Button variant="secondary" size="sm" title="Editar">
                      <Edit2 size={14} />
                    </Button>
                  </Link>

                  <Button
                    variant="glass"
                    size="sm"
                    onClick={() => onToggleArchive(post.id)}
                    title={post.status === 'active' ? 'Archivar' : 'Desarchivar'}
                  >
                    {post.status === 'active' ? <Archive size={14} /> : <ArchiveRestore size={14} />}
                  </Button>

                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => {
                      if (confirm(`¿Eliminar definitivamente "${post.title}"?`)) {
                        onDelete(post.id);
                      }
                    }}
                    title="Eliminar"
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
