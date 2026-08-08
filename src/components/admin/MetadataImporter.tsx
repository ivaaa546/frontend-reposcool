import React, { useState } from 'react';
import { api } from '../../lib/api';
import { FetchMetadataResponse } from '../../types';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Link2, Sparkles, AlertCircle } from 'lucide-react';

interface MetadataImporterProps {
  onMetadataFetched: (data: FetchMetadataResponse) => void;
}

export const MetadataImporter: React.FC<MetadataImporterProps> = ({ onMetadataFetched }) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFetch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setError(null);
    setLoading(true);

    try {
      const data = await api.fetchMetadata(url.trim());
      onMetadataFetched(data);
    } catch (err: any) {
      console.error('Error extrayendo metadatos:', err);
      setError('No se pudieron extraer datos automáticos de la URL. Puedes completar los campos manualmente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="glass-panel"
      style={{
        padding: '20px',
        marginBottom: '24px',
        border: '1px solid var(--border-glass-glow)',
        background: 'rgba(99, 102, 241, 0.05)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
        <Sparkles size={18} color="#818cf8" />
        <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-main)' }}>
          Importador de Imagen y Fuente (X/Twitter, Reddit o Web)
        </h4>
      </div>
      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
        Pega la URL de la fuente para extraer automáticamente la imagen previa y asignar el enlace a la fuente.
      </p>

      <form onSubmit={handleFetch} style={{ display: 'flex', gap: '8px' }}>
        <div style={{ flexGrow: 1 }}>
          <Input
            placeholder="https://x.com/... o https://reddit.com/r/..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>
        <Button type="submit" variant="primary" isLoading={loading}>
          <Link2 size={16} />
          <span>Obtener Imagen</span>
        </Button>
      </form>

      {error && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#fbbf24', marginTop: '10px' }}>
          <AlertCircle size={14} />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};
