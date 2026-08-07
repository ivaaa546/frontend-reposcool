'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { api } from '../../../../../lib/api';
import { Category, Tag, ImageOption, PostStatus, Post } from '../../../../../types';
import { Button } from '../../../../../components/ui/Button';
import { Input } from '../../../../../components/ui/Input';
import { Skeleton } from '../../../../../components/ui/Skeleton';
import { ArrowLeft, Save } from 'lucide-react';

export default function EditPostPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('');
  const [author, setAuthor] = useState('');
  const [language, setLanguage] = useState('es');
  const [imageOption, setImageOption] = useState<ImageOption>('none');
  const [imageUrl, setImageUrl] = useState('');
  const [status, setStatus] = useState<PostStatus>('active');

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      if (!id) return;
      setLoading(true);
      try {
        const [catRes, tagRes, postRes] = await Promise.all([
          api.getCategories().catch(() => ({ categories: [] })),
          api.getTags().catch(() => ({ tags: [] })),
          api.getAdminPosts(),
        ]);

        setCategories(catRes.categories || []);
        setTags(tagRes.tags || []);

        const targetPost = postRes.posts.find((p) => p.id === id);
        if (targetPost) {
          setTitle(targetPost.title);
          setDescription(targetPost.description);
          setUrl(targetPost.url);
          setAuthor(targetPost.author);
          setLanguage(targetPost.language || 'es');
          setImageOption(targetPost.imageOption || 'none');
          setImageUrl(targetPost.imageUrl || '');
          setStatus(targetPost.status);
          setSelectedCategories(targetPost.categories?.map((c) => c.id) || []);
          setSelectedTags(targetPost.tags?.map((t) => t.id) || []);
        } else {
          setError('Publicación no encontrada');
        }
      } catch (err) {
        console.error('Error cargando datos de edición:', err);
        setError('Error al cargar la publicación');
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (selectedCategories.length === 0) {
      setError('Debes seleccionar al menos una categoría.');
      return;
    }

    setSaving(true);
    try {
      await api.updatePost(id, {
        title,
        description,
        url,
        author,
        language,
        imageOption,
        imageUrl: imageOption === 'custom' ? imageUrl : null,
        status,
        categoryIds: selectedCategories,
        tagIds: selectedTags,
      });
      router.push('/admin');
    } catch (err: any) {
      console.error('Error actualizando publicación:', err);
      setError(err.message || 'Error al actualizar la publicación.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Skeleton height="32px" width="200px" />
        <Skeleton height="400px" borderRadius="var(--radius-lg)" />
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '24px' }}>
        <Link
          href="/admin"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            color: 'var(--text-muted)',
            fontSize: '0.85rem',
            marginBottom: '12px',
          }}
        >
          <ArrowLeft size={16} />
          Volver a publicaciones
        </Link>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Editar Publicación</h1>
      </div>

      {error && (
        <div
          style={{
            padding: '12px 16px',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            color: '#f87171',
            marginBottom: '20px',
            fontSize: '0.9rem',
          }}
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="glass-panel" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <Input
          label="Título del Proyecto *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-muted)' }}>
            Descripción corta *
          </label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '10px 14px',
              borderRadius: 'var(--radius-md)',
               background: '#0a0a0a',
              border: '1px solid var(--border-glass)',
              color: 'var(--text-main)',
              fontSize: '0.95rem',
              outline: 'none',
              fontFamily: 'var(--font-sans)',
            }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Input
            label="URL del Proyecto *"
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
          />

          <Input
            label="Autor u Origen *"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
              Idioma *
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                 background: '#0a0a0a',
                border: '1px solid var(--border-glass)',
                color: 'var(--text-main)',
                fontSize: '0.95rem',
                outline: 'none',
              }}
            >
              <option value="es">Español (es)</option>
              <option value="en">Inglés (en)</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
              Estado *
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as PostStatus)}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                 background: '#0a0a0a',
                border: '1px solid var(--border-glass)',
                color: 'var(--text-main)',
                fontSize: '0.95rem',
                outline: 'none',
              }}
            >
              <option value="active">Activo (Público)</option>
              <option value="archived">Archivado (Oculto)</option>
            </select>
          </div>
        </div>

        {/* Opción de Imagen */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-muted)' }}>
            Opción de Imagen
          </label>
          <div style={{ display: 'flex', gap: '20px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', cursor: 'pointer' }}>
              <input
                type="radio"
                name="imageOption"
                value="none"
                checked={imageOption === 'none'}
                onChange={() => setImageOption('none')}
              />
              Sin imagen
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', cursor: 'pointer' }}>
              <input
                type="radio"
                name="imageOption"
                value="generic"
                checked={imageOption === 'generic'}
                onChange={() => setImageOption('generic')}
              />
              Imagen Genérica
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', cursor: 'pointer' }}>
              <input
                type="radio"
                name="imageOption"
                value="custom"
                checked={imageOption === 'custom'}
                onChange={() => setImageOption('custom')}
              />
              Imagen Personalizada (URL)
            </label>
          </div>

          {imageOption === 'custom' && (
            <Input
              placeholder="https://.../imagen.png"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              required
            />
          )}
        </div>

        {/* Categorías */}
        <div>
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
            Categorías (Selecciona al menos una) *
          </label>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {categories.map((cat) => {
              const isSelected = selectedCategories.includes(cat.id);
              return (
                <button
                  type="button"
                  key={cat.id}
                  onClick={() => {
                    if (isSelected) {
                      setSelectedCategories(selectedCategories.filter((catId) => catId !== cat.id));
                    } else {
                      setSelectedCategories([...selectedCategories, cat.id]);
                    }
                  }}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    background: isSelected ? 'var(--accent-gradient)' : 'rgba(255, 255, 255, 0.05)',
                     color: isSelected ? '#000000' : 'var(--text-muted)',
                    border: isSelected ? 'none' : '1px solid var(--border-glass)',
                  }}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Etiquetas */}
        {tags.length > 0 && (
          <div>
            <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
              Etiquetas (Opcional)
            </label>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {tags.map((tag) => {
                const isSelected = selectedTags.includes(tag.id);
                return (
                  <button
                    type="button"
                    key={tag.id}
                    onClick={() => {
                      if (isSelected) {
                        setSelectedTags(selectedTags.filter((tagId) => tagId !== tag.id));
                      } else {
                        setSelectedTags([...selectedTags, tag.id]);
                      }
                    }}
                    style={{
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                       background: isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.05)',
                       color: isSelected ? '#000000' : 'var(--text-muted)',
                       border: isSelected ? '1px solid #ffffff' : '1px solid var(--border-glass)',
                    }}
                  >
                    #{tag.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
          <Link href="/admin">
            <Button type="button" variant="secondary">Cancelar</Button>
          </Link>
          <Button type="submit" variant="primary" isLoading={saving}>
            <Save size={16} />
            <span>Actualizar Publicación</span>
          </Button>
        </div>
      </form>
    </div>
  );
}
