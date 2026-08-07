'use client';

import React, { useState, useEffect } from 'react';
import { api } from '../../../lib/api';
import { Category, Tag } from '../../../types';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Modal } from '../../../components/ui/Modal';
import { Skeleton } from '../../../components/ui/Skeleton';
import { Plus, Trash2, Edit2, Tags, Folder } from 'lucide-react';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal estado
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'category' | 'tag'>('category');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadTaxonomies = async () => {
    setLoading(true);
    try {
      const [catRes, tagRes] = await Promise.all([
        api.getCategories().catch(() => ({ categories: [] })),
        api.getTags().catch(() => ({ tags: [] })),
      ]);
      setCategories(catRes.categories || []);
      setTags(tagRes.tags || []);
    } catch (err: any) {
      if (!err?.message?.includes('Acceso no autorizado') && !err?.message?.includes('401')) {
        console.error('Error cargando taxonomías:', err);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTaxonomies();
  }, []);

  const handleOpenModal = (type: 'category' | 'tag', item?: { id: string; name: string }) => {
    setModalType(type);
    setError(null);
    if (item) {
      setEditingId(item.id);
      setName(item.name);
    } else {
      setEditingId(null);
      setName('');
    }
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setError(null);
    setSaving(true);

    try {
      if (modalType === 'category') {
        if (editingId) {
          await api.updateCategory(editingId, { name: name.trim() });
        } else {
          await api.createCategory({ name: name.trim() });
        }
      } else {
        if (editingId) {
          await api.updateTag(editingId, { name: name.trim() });
        } else {
          await api.createTag({ name: name.trim() });
        }
      }
      setModalOpen(false);
      await loadTaxonomies();
    } catch (err: any) {
      console.error('Error guardando taxonomía:', err);
      setError(err.message || 'Error al guardar.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (type: 'category' | 'tag', id: string) => {
    if (!confirm('¿Eliminar definitivamente este elemento?')) return;

    try {
      if (type === 'category') {
        await api.deleteCategory(id);
      } else {
        await api.deleteTag(id);
      }
      await loadTaxonomies();
    } catch (err) {
      console.error('Error eliminando taxonomía:', err);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Gestión de Categorías y Etiquetas</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Crea, edita o elimina las taxonomías de clasificación para las publicaciones.
        </p>
      </div>

      {loading ? (
        <Skeleton height="300px" borderRadius="var(--radius-lg)" />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          {/* Columna Categorías */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Folder size={20} color="#818cf8" />
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Categorías</h3>
              </div>
              <Button size="sm" variant="primary" onClick={() => handleOpenModal('category')}>
                <Plus size={16} />
                <span>Nueva</span>
              </Button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-glass)',
                  }}
                >
                  <div>
                    <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{cat.name}</span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginLeft: '8px' }}>
                      /{cat.slug}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <Button variant="glass" size="sm" onClick={() => handleOpenModal('category', cat)}>
                      <Edit2 size={14} />
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete('category', cat.id)}>
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Columna Etiquetas */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Tags size={20} color="#a855f7" />
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Etiquetas</h3>
              </div>
              <Button size="sm" variant="primary" onClick={() => handleOpenModal('tag')}>
                <Plus size={16} />
                <span>Nueva</span>
              </Button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {tags.map((tag) => (
                <div
                  key={tag.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-glass)',
                  }}
                >
                  <div>
                    <span style={{ fontWeight: 600, color: '#818cf8' }}>#{tag.name}</span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginLeft: '8px' }}>
                      /{tag.slug}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <Button variant="glass" size="sm" onClick={() => handleOpenModal('tag', tag)}>
                      <Edit2 size={14} />
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete('tag', tag.id)}>
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal Crear/Editar */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={`${editingId ? 'Editar' : 'Nueva'} ${modalType === 'category' ? 'Categoría' : 'Etiqueta'}`}
      >
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {error && (
            <div style={{ color: '#ef4444', fontSize: '0.85rem' }}>{error}</div>
          )}

          <Input
            label="Nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej: Desarrollo Web"
            required
            autoFocus
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '12px' }}>
            <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" variant="primary" isLoading={saving}>
              Guardar
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
