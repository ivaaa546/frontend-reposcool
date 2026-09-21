import React from 'react';
import Link from 'next/link';
import { Post } from '../../types';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Edit2, Archive, ArchiveRestore, Trash2, ArrowUpRight } from 'lucide-react';

interface PostTableProps {
  posts: Post[];
  onToggleArchive: (id: string) => void;
  onDelete: (id: string) => void;
}

export const PostTable: React.FC<PostTableProps> = ({ posts, onToggleArchive, onDelete }) => {
  if (posts.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '56px 16px', color: 'var(--text-muted)' }}>
        No hay publicaciones registradas en el catálogo.
      </div>
    );
  }

  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
        <thead>
          <tr
            style={{
              borderBottom: '1px solid var(--border-subtle)',
              color: 'var(--text-dim)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              background: 'var(--bg-elevated)',
            }}
          >
            <th style={{ padding: '12px 18px', fontWeight: 600 }}>Título</th>
            <th style={{ padding: '12px 18px', fontWeight: 600 }}>Autor</th>
            <th style={{ padding: '12px 18px', fontWeight: 600 }}>Categorías</th>
            <th style={{ padding: '12px 18px', fontWeight: 600 }}>Estado</th>
            <th style={{ padding: '12px 18px', fontWeight: 600 }}>Fecha</th>
            <th style={{ padding: '12px 18px', fontWeight: 600, textAlign: 'right' }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr
              key={post.id}
              style={{
                borderBottom: '1px solid var(--border-subtle)',
                transition: 'background var(--transition-fast)',
              }}
            >
              <td style={{ padding: '14px 18px', fontWeight: 600 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <Link
                    href={`/p/${post.slug}`}
                    target="_blank"
                    style={{
                      color: 'var(--text-main)',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    <span>{post.title}</span>
                    <ArrowUpRight size={13} color="var(--text-dim)" />
                  </Link>
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                    /{post.slug}
                  </span>
                </div>
              </td>

              <td style={{ padding: '14px 18px', color: 'var(--text-muted)', fontSize: '0.84rem' }}>
                {post.author}
              </td>

              <td style={{ padding: '14px 18px' }}>
                <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                  {post.categories?.map((cat) => (
                    <Badge key={cat.id} variant="primary">
                      {cat.name}
                    </Badge>
                  ))}
                </div>
              </td>

              <td style={{ padding: '14px 18px' }}>
                <Badge variant={post.status === 'active' ? 'active' : 'archived'}>
                  {post.status === 'active' ? 'Activo' : 'Archivado'}
                </Badge>
              </td>

              <td style={{ padding: '14px 18px', color: 'var(--text-dim)', fontSize: '0.78rem', fontFamily: 'var(--font-mono)' }}>
                {new Date(post.createdAt).toLocaleDateString()}
              </td>

              <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                <div style={{ display: 'inline-flex', gap: '6px', alignItems: 'center' }}>
                  <Link href={`/admin/posts/${post.id}/edit`}>
                    <Button variant="secondary" size="sm" title="Editar">
                      <Edit2 size={13} />
                    </Button>
                  </Link>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onToggleArchive(post.id)}
                    title={post.status === 'active' ? 'Archivar' : 'Desarchivar'}
                  >
                    {post.status === 'active' ? <Archive size={13} /> : <ArchiveRestore size={13} />}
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
                    <Trash2 size={13} />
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
