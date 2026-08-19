'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Calendar, ExternalLink, Globe, Share2, User } from 'lucide-react';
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

  const displayImage = post?.imageOption === 'custom' && post.imageUrl
    ? post.imageUrl
    : post?.imageOption === 'generic'
      ? 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80'
      : null;

  return (
    <div className="screen-shell">
      <Navbar />
      <main className="screen-main">
        <Link href="/" className="back-link"><ArrowLeft size={15} /> Volver a la colección</Link>
        {loading ? (
          <div className="detail-card">
            <Skeleton height="340px" borderRadius="0" />
            <div className="detail-card__body"><Skeleton height="60px" width="70%" /><Skeleton height="120px" style={{ marginTop: '24px' }} /></div>
          </div>
        ) : post ? (
          <article className="detail-card">
            {displayImage && <div className="detail-card__image" style={{ backgroundImage: `url(${displayImage})` }} />}
            <div className="detail-card__body">
              <div className="post-card__categories">
                {post.categories?.map((category) => <Badge key={category.id} variant="primary">{category.name}</Badge>)}
                {post.tags?.map((tag) => <Badge key={tag.id} variant="secondary">#{tag.name}</Badge>)}
              </div>
              <h1 className="detail-card__title">{post.title}</h1>
              <div className="detail-card__meta">
                <span><User size={14} /> {post.author}</span>
                <span><Globe size={14} /> {post.language.toUpperCase()}</span>
                <span><Calendar size={14} /> {new Date(post.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="detail-card__description">
                {post.description.split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => (
                  <p key={index} style={{ margin: index === 0 ? 0 : '1em 0 0' }}>
                    {paragraph.trim()}
                  </p>
                ))}
              </div>
              <div className="detail-card__actions">
                <a href={post.url} target="_blank" rel="noopener noreferrer"><Button size="lg"><span>Visitar proyecto</span><ExternalLink size={17} /></Button></a>
                <Button size="lg" variant="secondary" onClick={() => setIsShareOpen(true)}><Share2 size={17} /><span>Compartir</span></Button>
              </div>
            </div>
          </article>
        ) : (
          <div className="empty-state"><h1 className="empty-state__title">Publicación no encontrada</h1><p className="empty-state__copy">La publicación no existe o fue archivada.</p><Link href="/"><Button>Volver a explorar</Button></Link></div>
        )}
      </main>
      {post && <ShareModal isOpen={isShareOpen} onClose={() => setIsShareOpen(false)} postTitle={post.title} postSlug={post.slug} />}
      <Footer />
    </div>
  );
}
