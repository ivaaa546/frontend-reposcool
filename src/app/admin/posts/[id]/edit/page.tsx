'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { api } from '../../../../../lib/api';
import { Category, Tag, ImageOption, PostStatus } from '../../../../../types';
import { Button } from '../../../../../components/ui/Button';
import { Input } from '../../../../../components/ui/Input';
import { Skeleton } from '../../../../../components/ui/Skeleton';
import { ArrowLeft, Save, Sparkles, RefreshCw, XCircle, CheckCircle, PlusCircle } from 'lucide-react';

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
  const [sourceUrl, setSourceUrl] = useState('');
  const [author, setAuthor] = useState('');
  const [language, setLanguage] = useState('es');
  const [imageOption, setImageOption] = useState<ImageOption>('none');
  const [imageUrl, setImageUrl] = useState('');
  const [status, setStatus] = useState<PostStatus>('active');

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Estados de Asistencia por IA
  const [isSuggestingCategory, setIsSuggestingCategory] = useState(false);
  const [aiCategoryReasoning, setAiCategoryReasoning] = useState<string | null>(null);
  const [proposedNewCategoryName, setProposedNewCategoryName] = useState<string | null>(null);
  const [isCreatingCategory, setIsCreatingCategory] = useState(false);

  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [aiImageGenerated, setAiImageGenerated] = useState(false);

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
          setSourceUrl(targetPost.sourceUrl || '');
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

  const handleSuggestCategory = async () => {
    if (!description || description.trim().length < 5) return;
    setIsSuggestingCategory(true);
    setAiCategoryReasoning(null);
    setProposedNewCategoryName(null);

    try {
      const res = await api.suggestCategory(description.trim());
      if (res.suggestedCategoryId) {
        setSelectedCategories([res.suggestedCategoryId]);
        setAiCategoryReasoning(`Categoría "${res.suggestedCategoryName}" sugerida por IA: ${res.reasoning}`);
      } else if (res.suggestedNewCategoryName) {
        setProposedNewCategoryName(res.suggestedNewCategoryName);
        setAiCategoryReasoning(`La IA propone crear la nueva categoría "${res.suggestedNewCategoryName}": ${res.reasoning}`);
      } else {
        setAiCategoryReasoning('La IA no encontró una categoría que coincida claramente.');
      }
    } catch (err) {
      console.error('Error sugiriendo categoría:', err);
    } finally {
      setIsSuggestingCategory(false);
    }
  };

  const handleCreateProposedCategory = async () => {
    if (!proposedNewCategoryName) return;
    setIsCreatingCategory(true);
    try {
      const newCatRes = await api.createCategory({ name: proposedNewCategoryName });
      const newCat = newCatRes.category;
      setCategories((prev) => [...prev, newCat]);
      setSelectedCategories([newCat.id]);
      setAiCategoryReasoning(`¡Categoría "${newCat.name}" creada y asignada exitosamente por IA!`);
      setProposedNewCategoryName(null);
    } catch (err: any) {
      console.error('Error creando nueva categoría:', err);
      alert('Error al crear la nueva categoría: ' + (err.message || 'Error desconocido'));
    } finally {
      setIsCreatingCategory(false);
    }
  };

  const handleGenerateImage = async () => {
    if (!description || description.trim().length < 5) return;
    setIsGeneratingImage(true);
    try {
      const res = await api.generateImage(description.trim());
      if (res.imageUrl) {
        setImageUrl(res.imageUrl);
        setImageOption('custom');
        setAiImageGenerated(true);
      }
    } catch (err) {
      console.error('Error generando imagen:', err);
    } finally {
      setIsGeneratingImage(false);
    }
  };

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
        sourceUrl: sourceUrl || null,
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
        <Skeleton height="30px" width="200px" />
        <Skeleton height="400px" />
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
          placeholder="Ej: Antigravity CLI"
          required
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-muted)' }}>
              Descripción corta *
            </label>
            {description.length >= 10 && (
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  onClick={handleSuggestCategory}
                  disabled={isSuggestingCategory}
                  style={{
                    fontSize: '0.75rem',
                    color: '#818cf8',
                    background: 'rgba(99, 102, 241, 0.1)',
                    border: '1px solid rgba(99, 102, 241, 0.3)',
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-full)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Sparkles size={12} />
                  <span>{isSuggestingCategory ? 'Analizando...' : 'Sugerir categoría con IA'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleGenerateImage}
                  disabled={isGeneratingImage}
                  style={{
                    fontSize: '0.75rem',
                    color: '#38bdf8',
                    background: 'rgba(56, 189, 248, 0.1)',
                    border: '1px solid rgba(56, 189, 248, 0.3)',
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-full)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Sparkles size={12} />
                  <span>{isGeneratingImage ? 'Generando...' : 'Generar imagen IA'}</span>
                </button>
              </div>
            )}
          </div>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Breve resumen de lo que ofrece la herramienta..."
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
            placeholder="https://github.com/... o https://app.com"
            required
          />

          <Input
            label="URL de la Fuente (Opcional)"
            type="url"
            value={sourceUrl}
            onChange={(e) => setSourceUrl(e.target.value)}
            placeholder="https://x.com/... o https://reddit.com/r/..."
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Input
            label="Autor u Origen *"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Ej: Google, Vercel, @autor"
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-muted)' }}>
              Opción de Imagen
            </label>

            {description.length >= 10 && (
              <button
                type="button"
                onClick={handleGenerateImage}
                disabled={isGeneratingImage}
                style={{
                  fontSize: '0.8rem',
                  color: '#38bdf8',
                  background: 'rgba(56, 189, 248, 0.1)',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  padding: '4px 10px',
                  borderRadius: 'var(--radius-full)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <Sparkles size={14} />
                <span>{isGeneratingImage ? 'Generando Imagen IA...' : 'Generar Imagen Minimalista IA'}</span>
              </button>
            )}
          </div>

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
              Imagen Personalizada / IA
            </label>
          </div>

          {imageOption === 'custom' && (
            <div style={{ marginTop: '6px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Input
                placeholder="https://.../imagen.png o data:image/..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                required
              />

              {imageUrl && (
                <div
                  style={{
                    position: 'relative',
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    border: '1px solid var(--border-glass)',
                    background: '#0f172a',
                    padding: '8px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}
                >
                  <div style={{ width: '100%', maxHeight: '240px', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <img
                      src={imageUrl}
                      alt="Vista previa destacada"
                      style={{ maxWidth: '100%', maxHeight: '240px', objectFit: 'contain', borderRadius: '4px' }}
                    />
                  </div>

                  <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px', paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                    <span style={{ fontSize: '0.75rem', color: aiImageGenerated ? '#38bdf8' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      {aiImageGenerated ? (
                        <>
                          <CheckCircle size={12} color="#38bdf8" /> Imagen minimalista generada por IA
                        </>
                      ) : (
                        'Imagen previsualizada'
                      )}
                    </span>

                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        type="button"
                        onClick={handleGenerateImage}
                        disabled={isGeneratingImage}
                        style={{
                          fontSize: '0.75rem',
                          color: '#818cf8',
                          background: 'rgba(129, 140, 248, 0.1)',
                          border: '1px solid rgba(129, 140, 248, 0.3)',
                          padding: '3px 8px',
                          borderRadius: 'var(--radius-sm)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <RefreshCw size={12} />
                        <span>Rehacer IA</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setImageUrl('');
                          setImageOption('none');
                          setAiImageGenerated(false);
                        }}
                        style={{
                          fontSize: '0.75rem',
                          color: '#f87171',
                          background: 'rgba(239, 68, 68, 0.1)',
                          border: '1px solid rgba(239, 68, 68, 0.3)',
                          padding: '3px 8px',
                          borderRadius: 'var(--radius-sm)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <XCircle size={12} />
                        <span>Descartar</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Categorías */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-muted)' }}>
              Categorías (Selecciona al menos una) *
            </label>

            {description.length >= 10 && (
              <button
                type="button"
                onClick={handleSuggestCategory}
                disabled={isSuggestingCategory}
                style={{
                  fontSize: '0.75rem',
                  color: '#818cf8',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <Sparkles size={12} />
                <span>{isSuggestingCategory ? 'Analizando...' : '✨ Sugerir con IA'}</span>
              </button>
            )}
          </div>

          {aiCategoryReasoning && (
            <div
              style={{
                fontSize: '0.8rem',
                color: '#a5b4fc',
                background: 'rgba(99, 102, 241, 0.1)',
                border: '1px solid rgba(99, 102, 241, 0.25)',
                padding: '8px 12px',
                borderRadius: 'var(--radius-md)',
                marginBottom: '10px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sparkles size={14} color="#818cf8" />
                <span>{aiCategoryReasoning}</span>
              </div>

              {proposedNewCategoryName && (
                <div>
                  <button
                    type="button"
                    onClick={handleCreateProposedCategory}
                    disabled={isCreatingCategory}
                    style={{
                      padding: '6px 12px',
                      borderRadius: 'var(--radius-md)',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      background: 'var(--accent-gradient)',
                      color: '#000000',
                      border: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <PlusCircle size={14} />
                    <span>
                      {isCreatingCategory ? 'Creando...' : `Crear y asignar categoría "${proposedNewCategoryName}"`}
                    </span>
                  </button>
                </div>
              )}
            </div>
          )}

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {categories.map((cat) => {
              const isSelected = selectedCategories.includes(cat.id);
              return (
                <button
                  type="button"
                  key={cat.id}
                  onClick={() => {
                    if (isSelected) {
                      setSelectedCategories(selectedCategories.filter((id) => id !== cat.id));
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
                        setSelectedTags(selectedTags.filter((id) => id !== tag.id));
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
            <span>Guardar Cambios</span>
          </Button>
        </div>
      </form>
    </div>
  );
}
