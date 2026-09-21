'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Calendar, Globe, Share2, User, ArrowUpRight } from 'lucide-react';
import { Navbar } from '../../../components/public/Navbar';
import { Footer } from '../../../components/public/Footer';
import { ShareModal } from '../../../components/public/ShareModal';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Skeleton } from '../../../components/ui/Skeleton';
import { api } from '../../../lib/api';
import { Post } from '../../../types';

export default function PostDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [isShareOpen, setIsShareOpen] = useState(false);

  useEffect(() => {
    async function loadPost() {
      if (!slug) return;
      try {
        const response = await api.getPublicPostBySlug(slug);
        setPost(response.post);
      } catch (error) {
        console.error('Error cargando publicación:', error);
        setPost(null);
      } finally {
        setLoading(false);
      }
    }
    loadPost();
  }, [slug]);

  const displayImage =
    post?.imageOption === 'custom' && post.imageUrl
      ? post.imageUrl
      : post?.imageOption === 'generic'
      ? 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80'
      : null;

  return (
    <div className="screen-shell">
      <Navbar />

      <main className="screen-main">
        <Link href="/" className="back-link">
          <ArrowLeft size={15} />
          <span>Volver al catálogo</span>
        </Link>

        {loading ? (
          <div className="detail-card">
            <Skeleton height="360px" borderRadius="0" />
            <div className="detail-card__body">
              <Skeleton height="24px" width="30%" />
              <Skeleton height="54px" width="75%" style={{ marginTop: '16px' }} />
              <Skeleton height="40px" width="100%" style={{ marginTop: '20px' }} />
              <Skeleton height="140px" style={{ marginTop: '28px' }} />
            </div>
          </div>
        ) : post ? (
          <article className="detail-card">
            {displayImage && (
              <div
                className="detail-card__image-frame"
                style={{ backgroundImage: `url(${displayImage})` }}
              />
            )}

            <div className="detail-card__body">
              {/* Categorías y Etiquetas */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                {post.categories?.map((category) => (
                  <Badge key={category.id} variant="active">
                    {category.name}
                  </Badge>
                ))}
                {post.tags?.map((tag) => (
                  <span
                    key={tag.id}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      color: 'var(--text-dim)',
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

              <h1 className="detail-card__title">{post.title}</h1>

              {/* Docket de Metadatos */}
              <div className="detail-card__meta">
                <span>
                  <User size={14} color="var(--accent-primary)" />
                  Autor: <strong>{post.author}</strong>
                </span>
                <span>
                  <Globe size={14} color="var(--accent-primary)" />
                  Idioma: <strong style={{ textTransform: 'uppercase' }}>{post.language}</strong>
                </span>
                <span>
                  <Calendar size={14} color="var(--accent-primary)" />
                  Fecha de registro: <strong>{new Date(post.createdAt).toLocaleDateString()}</strong>
                </span>
              </div>

              {/* Descripción */}
              <div className="detail-card__description">
                {post.description.split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => (
                  <p key={index} style={{ margin: index === 0 ? 0 : '1.2em 0 0' }}>
                    {paragraph.trim()}
                  </p>
                ))}
              </div>

              {/* Acciones */}
              <div className="detail-card__actions">
                <a href={post.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                  <Button size="lg">
                    <span>Visitar proyecto oficial</span>
                    <ArrowUpRight size={17} />
                  </Button>
                </a>

                {post.sourceUrl && (
                  <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                    <Button size="lg" variant="secondary">
                      <Globe size={16} />
                      <span>Ver fuente de descubrimiento</span>
                    </Button>
                  </a>
                )}

                <Button size="lg" variant="outline" onClick={() => setIsShareOpen(true)}>
                  <Share2 size={16} />
                  <span>Compartir</span>
                </Button>
              </div>
            </div>
          </article>
        ) : (
          <div className="empty-state">
            <h1 className="empty-state__title">Proyecto no encontrado</h1>
            <p className="empty-state__copy">
              La publicación solicitada no existe, ha sido archivada o el enlace es incorrecto.
            </p>
            <Link href="/" style={{ textDecoration: 'none', marginTop: '12px' }}>
              <Button>Volver a explorar</Button>
            </Link>
          </div>
        )}
      </main>

      {post && (
        <ShareModal
          isOpen={isShareOpen}
          onClose={() => setIsShareOpen(false)}
          postTitle={post.title}
          postSlug={post.slug}
        />
      )}

      <Footer />
    </div>
  );
}
