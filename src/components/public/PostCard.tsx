import React, { useState } from 'react';
import Link from 'next/link';
import { Post } from '../../types';
import { ExternalLink, Share2, Globe, User, Eye, Calendar, ArrowUpRight } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';
import { ShareModal } from './ShareModal';

interface PostCardProps {
  post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  const displayImage =
    post.imageOption === 'custom' && post.imageUrl
      ? post.imageUrl
      : post.imageOption === 'generic'
      ? 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80'
      : null;

  return (
    <>
      <article className="post-card">
        {/* Imagen enmarcada */}
        {displayImage && (
          <div
            className="post-card__image-wrap"
            onClick={() => setIsDetailModalOpen(true)}
            style={{ cursor: 'pointer' }}
          >
            <div
              className="post-card__image"
              style={{ backgroundImage: `url(${displayImage})` }}
            />
          </div>
        )}

        <div className="post-card__content">
          {/* Header con Categorías e idioma */}
          <div className="post-card__header-meta">
            <div className="post-card__categories">
              {post.categories?.map((cat) => (
                <Badge key={cat.id} variant="primary">
                  {cat.name}
                </Badge>
              ))}
            </div>
            {post.language && (
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--text-dim)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                }}
              >
                {post.language}
              </span>
            )}
          </div>

          {/* Título del Proyecto */}
          <h3
            className="post-card__title"
            style={{ cursor: 'pointer' }}
            onClick={() => setIsDetailModalOpen(true)}
          >
            {post.title}
          </h3>

          {/* Descripción acotada */}
          <p className="post-card__description">
            {post.description}
          </p>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="post-card__tags">
              {post.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag.id}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    color: 'var(--text-dim)',
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-xs)',
                  }}
                >
                  #{tag.name}
                </span>
              ))}
            </div>
          )}

          {/* Metadatos inferiores */}
          <div className="post-card__meta">
            <div className="post-card__meta-item">
              <User size={13} color="var(--text-dim)" />
              <span>{post.author}</span>
            </div>
            <button
              type="button"
              onClick={() => setIsDetailModalOpen(true)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--accent-primary)',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '0.76rem',
                fontFamily: 'var(--font-mono)',
                padding: '2px 0',
              }}
            >
              <Eye size={12} />
              <span>Detalles</span>
            </button>
          </div>

          {/* Acciones principales */}
          <div className="post-card__actions">
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="post-card__primary"
            >
              <span>Abrir Proyecto</span>
              <ArrowUpRight size={14} />
            </a>

            {post.sourceUrl && (
              <a
                href={post.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="post-card__secondary"
                title="Ver fuente original (X, Reddit, etc.)"
                aria-label="Ver fuente original"
              >
                <Globe size={14} />
              </a>
            )}

            <button
              type="button"
              onClick={() => setIsShareOpen(true)}
              className="post-card__share"
              title="Compartir publicación"
              aria-label="Compartir publicación"
            >
              <Share2 size={14} />
            </button>
          </div>
        </div>
      </article>

      {/* Modal de Detalle Completo */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title={post.title}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {displayImage && (
            <div
              style={{
                width: '100%',
                height: '240px',
                backgroundImage: `url(${displayImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
              }}
            />
          )}

          {/* Categorías y Tags */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
            {post.categories?.map((cat) => (
              <Badge key={cat.id} variant="active">
                {cat.name}
              </Badge>
            ))}
            {post.tags?.map((tag) => (
              <span
                key={tag.id}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.76rem',
                  color: 'var(--text-muted)',
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  padding: '3px 9px',
                  borderRadius: 'var(--radius-xs)',
                }}
              >
                #{tag.name}
              </span>
            ))}
          </div>

          {/* Descripción Completa */}
          <div style={{ fontSize: '0.96rem', lineHeight: 1.7, color: 'var(--text-main)' }}>
            {post.description.split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => (
              <p key={index} style={{ margin: index === 0 ? 0 : '1em 0 0' }}>
                {paragraph.trim()}
              </p>
            ))}
          </div>

          {/* Metadatos detallados */}
          <div
            style={{
              display: 'flex',
              gap: '20px',
              flexWrap: 'wrap',
              fontSize: '0.82rem',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-mono)',
              paddingTop: '16px',
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <User size={14} color="var(--accent-primary)" />
              <span>Autor: <strong style={{ color: 'var(--text-main)' }}>{post.author}</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Globe size={14} color="var(--accent-primary)" />
              <span>Idioma: <strong style={{ color: 'var(--text-main)', textTransform: 'uppercase' }}>{post.language}</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Calendar size={14} color="var(--accent-primary)" />
              <span>Fecha: <strong style={{ color: 'var(--text-main)' }}>{new Date(post.createdAt).toLocaleDateString()}</strong></span>
            </div>
          </div>

          {/* Botones de acción del Modal */}
          <div style={{ display: 'flex', gap: '10px', marginTop: '6px', flexWrap: 'wrap' }}>
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="post-card__primary"
              style={{ flexGrow: 1, padding: '11px 18px' }}
            >
              <span>Ir al Proyecto</span>
              <ArrowUpRight size={16} />
            </a>

            {post.sourceUrl && (
              <a
                href={post.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="post-card__secondary"
                style={{ padding: '11px 16px', gap: '6px', display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}
              >
                <span>Fuente</span>
                <ExternalLink size={13} />
              </a>
            )}

            <button
              type="button"
              onClick={() => {
                setIsDetailModalOpen(false);
                setIsShareOpen(true);
              }}
              className="post-card__secondary"
              style={{ padding: '11px 16px' }}
              title="Compartir"
            >
              <Share2 size={16} />
            </button>
          </div>

          {/* Enlace a ficha permanente */}
          <div style={{ textAlign: 'center', marginTop: '4px' }}>
            <Link
              href={`/p/${post.slug}`}
              style={{
                color: 'var(--text-dim)',
                fontSize: '0.78rem',
                fontFamily: 'var(--font-mono)',
                textDecoration: 'underline',
                textUnderlineOffset: '3px',
              }}
            >
              Ver página dedicada del proyecto →
            </Link>
          </div>
        </div>
      </Modal>

      {/* Modal de Compartir */}
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        postTitle={post.title}
        postSlug={post.slug}
      />
    </>
  );
};
