import React, { useState } from 'react';
import Link from 'next/link';
import { Post } from '../../types';
import { ExternalLink, Share2, Globe, User, Eye, Calendar } from 'lucide-react';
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
        {/* Imagen */}
        {displayImage && (
          <div
            className="post-card__image"
            style={{ backgroundImage: `url(${displayImage})`, cursor: 'pointer' }}
            onClick={() => setIsDetailModalOpen(true)}
          />
        )}

        <div className="post-card__content">
          {/* Categorías */}
          <div className="post-card__categories">
            {post.categories?.map((cat) => (
              <Badge key={cat.id} variant="primary">
                {cat.name}
              </Badge>
            ))}
          </div>

          {/* Título */}
          <h3
            className="post-card__title"
            style={{ cursor: 'pointer' }}
            onClick={() => setIsDetailModalOpen(true)}
          >
            {post.title}
          </h3>

          {/* Descripción acotada */}
          <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <p className="post-card__description" style={{ color: '#d7d7d7', whiteSpace: 'pre-line' }}>
              {post.description}
            </p>

            <button
              type="button"
              onClick={() => setIsDetailModalOpen(true)}
              style={{
                alignSelf: 'flex-start',
                background: 'none',
                border: 'none',
                color: '#ffffff',
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: 'pointer',
                padding: '2px 0',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                opacity: 0.9,
                transition: 'opacity var(--transition-fast)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = '1'; }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = '0.9'; }}
            >
              <Eye size={13} color="#ffffff" />
              <span>Ver más información</span>
            </button>
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="post-card__tags" style={{ marginTop: '4px' }}>
              {post.tags.slice(0, 4).map((tag) => (
                <span key={tag.id} className="x-pill" style={{ padding: '4px 10px', fontSize: '0.76rem', color: '#bdbdbd', borderColor: 'rgba(255,255,255,0.16)', background: 'rgba(255,255,255,0.05)' }}>
                  #{tag.name}
                </span>
              ))}
            </div>
          )}

          {/* Metadatos */}
          <div className="post-card__meta">
            <div className="post-card__meta-item">
              <User size={13} />
              <span>{post.author}</span>
            </div>
            <div className="post-card__meta-item">
              <Globe size={13} />
              <span style={{ textTransform: 'uppercase' }}>{post.language}</span>
            </div>
          </div>

          {/* Acciones */}
          <div className="post-card__actions">
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="post-card__primary"
            >
              <span>Abrir Proyecto</span>
              <ExternalLink size={13} />
            </a>

            {post.sourceUrl && (
              <a
                href={post.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="post-card__share"
                style={{ textDecoration: 'none', color: '#a0a0a0', fontSize: '0.78rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                title="Ver fuente original (X, Reddit, etc.)"
              >
                <span>Fuente</span>
                <ExternalLink size={12} />
              </a>
            )}

            <button
              type="button"
              onClick={() => setIsShareOpen(true)}
              className="post-card__share"
              title="Compartir"
            >
              <Share2 size={15} />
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
                height: '220px',
                backgroundImage: `url(${displayImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                borderRadius: 'var(--radius-md)',
                border: '1px solid #2f3336',
              }}
            />
          )}

          {/* Categorías y Tags */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
            {post.categories?.map((cat) => (
              <Badge key={cat.id} variant="primary">
                {cat.name}
              </Badge>
            ))}
            {post.tags?.map((tag) => (
              <span
                key={tag.id}
                className="x-pill"
                style={{
                  padding: '4px 10px',
                  fontSize: '0.78rem',
                  color: '#e7e9ea',
                  borderColor: 'rgba(255,255,255,0.2)',
                  background: 'rgba(255,255,255,0.06)',
                }}
              >
                #{tag.name}
              </span>
            ))}
          </div>

          {/* Descripción Completa */}
          <div style={{ fontSize: '0.98rem', lineHeight: 1.7, color: '#e7e9ea' }}>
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
              gap: '16px',
              flexWrap: 'wrap',
              fontSize: '0.85rem',
              color: 'var(--text-muted)',
              paddingTop: '16px',
              borderTop: '1px solid #2f3336',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <User size={15} />
              <span>Autor: <strong style={{ color: '#ffffff' }}>{post.author}</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Globe size={15} />
              <span>Idioma: <strong style={{ color: '#ffffff', textTransform: 'uppercase' }}>{post.language}</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Calendar size={15} />
              <span>Fecha: <strong style={{ color: '#ffffff' }}>{new Date(post.createdAt).toLocaleDateString()}</strong></span>
            </div>
          </div>

          {/* Botones de acción */}
          <div style={{ display: 'flex', gap: '12px', marginTop: '8px', flexWrap: 'wrap' }}>
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                flexGrow: 1,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '12px 20px',
                borderRadius: 'var(--radius-full)',
                background: '#ffffff',
                color: '#000000',
                fontWeight: 800,
                fontSize: '0.92rem',
                textDecoration: 'none',
              }}
            >
              <span>Ir al Proyecto</span>
              <ExternalLink size={16} />
            </a>

            {post.sourceUrl && (
              <a
                href={post.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  padding: '12px 18px',
                  borderRadius: 'var(--radius-full)',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid #2f3336',
                  color: '#e7e9ea',
                  fontWeight: 600,
                  fontSize: '0.88rem',
                  textDecoration: 'none',
                }}
              >
                <span>Ver Fuente (X/Reddit)</span>
                <ExternalLink size={14} />
              </a>
            )}

            <button
              type="button"
              onClick={() => {
                setIsDetailModalOpen(false);
                setIsShareOpen(true);
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '12px 18px',
                borderRadius: 'var(--radius-full)',
                background: 'transparent',
                border: '1px solid #2f3336',
                color: '#e7e9ea',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.9rem',
              }}
            >
              <Share2 size={16} />
            </button>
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
