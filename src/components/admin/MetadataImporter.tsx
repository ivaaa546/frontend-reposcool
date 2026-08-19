import React, { useState } from 'react';
import { api } from '../../lib/api';
import { FetchMetadataResponse } from '../../types';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Link2, Sparkles, AlertCircle, CheckCircle2, RotateCcw, FileText } from 'lucide-react';

interface MetadataImporterProps {
  onMetadataFetched: (data: FetchMetadataResponse) => void;
  onDescriptionChange?: (newDescription: string) => void;
  currentDescription?: string;
}

export const MetadataImporter: React.FC<MetadataImporterProps> = ({
  onMetadataFetched,
  onDescriptionChange,
  currentDescription = '',
}) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Estados de comparación Antes vs Después
  const [originalText, setOriginalText] = useState<string>('');
  const [afterText, setAfterText] = useState<string>('');
  const [paraphrasing, setParaphrasing] = useState(false);
  const [showComparator, setShowComparator] = useState(false);

  const handleFetch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setError(null);
    setLoading(true);

    try {
      const data = await api.fetchMetadata(url.trim());
      onMetadataFetched(data);

      const text = data.originalText || '';
      setOriginalText(text);
      setAfterText(text);
      setShowComparator(true);

      if (onDescriptionChange && text) {
        onDescriptionChange(text);
      }
    } catch (err: any) {
      console.error('Error extrayendo metadatos:', err);
      setError('No se pudieron extraer datos automáticos de la URL. Puedes ingresar la información manualmente.');
      setShowComparator(true);
    } finally {
      setLoading(false);
    }
  };

  const handleParaphrase = async () => {
    const textToParaphrase = originalText || currentDescription || afterText;
    if (!textToParaphrase.trim()) return;

    setParaphrasing(true);
    try {
      const res = await api.paraphraseText(textToParaphrase.trim());
      if (res.paraphrasedText) {
        setAfterText(res.paraphrasedText);
        if (onDescriptionChange) {
          onDescriptionChange(res.paraphrasedText);
        }
      }
    } catch (err: any) {
      console.error('Error parafraseando con IA:', err);
    } finally {
      setParaphrasing(false);
    }
  };

  const handleOriginalTextChange = (val: string) => {
    setOriginalText(val);
    if (!afterText) {
      setAfterText(val);
      if (onDescriptionChange) onDescriptionChange(val);
    }
  };

  const handleAfterTextChange = (val: string) => {
    setAfterText(val);
    if (onDescriptionChange) {
      onDescriptionChange(val);
    }
  };

  const handleResetOriginal = () => {
    if (originalText) {
      setAfterText(originalText);
      if (onDescriptionChange) {
        onDescriptionChange(originalText);
      }
    }
  };

  return (
    <div
      className="glass-panel"
      style={{
        padding: '24px',
        marginBottom: '24px',
        border: '1px solid var(--border-glass-glow)',
        background: 'rgba(99, 102, 241, 0.04)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={18} color="#818cf8" />
          <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-main)' }}>
            Importador Inteligente (X/Twitter, Reddit o Web)
          </h4>
        </div>

        {!showComparator && (
          <button
            type="button"
            onClick={() => setShowComparator(true)}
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
            <FileText size={12} />
            <span>Abrir comparador Antes vs Después</span>
          </button>
        )}
      </div>

      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
        Extrae la fuente, la imagen previa y el texto completo sin truncar para optimizarlo con IA.
      </p>

      {/* Barra de extracción de URL */}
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
          <span>Importar Enlace</span>
        </Button>
      </form>

      {error && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#fbbf24', marginTop: '12px' }}>
          <AlertCircle size={15} />
          <span>{error}</span>
        </div>
      )}

      {/* Panel Comparativo Antes vs Después */}
      {showComparator && (
        <div
          style={{
            marginTop: '20px',
            paddingTop: '20px',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={15} color="#38bdf8" /> Comparativa de Descripción: Antes vs Después
            </span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                onClick={handleParaphrase}
                disabled={paraphrasing || (!originalText.trim() && !afterText.trim())}
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: '#000000',
                  background: 'var(--accent-gradient)',
                  border: 'none',
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-full)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  opacity: (!originalText.trim() && !afterText.trim()) ? 0.5 : 1,
                }}
              >
                <Sparkles size={13} color="#000000" />
                <span style={{ color: '#000000' }}>{paraphrasing ? 'Parafraseando...' : 'Parafrasear con IA'}</span>
              </button>

              <button
                type="button"
                onClick={handleResetOriginal}
                disabled={!originalText}
                title="Restaurar al texto del Antes"
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-glass)',
                  padding: '5px 10px',
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <RotateCcw size={12} />
                <span>Copiar Antes a Después</span>
              </button>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '16px',
            }}
          >
            {/* Columna ANTES: Texto original extraído o pegado */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                padding: '14px',
                borderRadius: 'var(--radius-md)',
                background: '#090d16',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#94a3b8' }}>
                  ANTES (Texto Original Extraído / Pegado)
                </span>
                <span style={{ fontSize: '0.7rem', color: '#64748b' }}>Referencia</span>
              </div>
              <textarea
                rows={6}
                value={originalText}
                onChange={(e) => handleOriginalTextChange(e.target.value)}
                placeholder="Pega o extrae aquí el texto completo del post original de X o Reddit..."
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'rgba(0, 0, 0, 0.4)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  color: '#cbd5e1',
                  fontSize: '0.85rem',
                  lineHeight: '1.45',
                  outline: 'none',
                  fontFamily: 'var(--font-sans)',
                  resize: 'vertical',
                }}
              />
            </div>

            {/* Columna DESPUÉS: Descripción editable para la publicación */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                padding: '14px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(56, 189, 248, 0.03)',
                border: '1px solid rgba(56, 189, 248, 0.25)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <CheckCircle2 size={13} color="#38bdf8" /> DESPUÉS (Descripción Final Parafraseada)
                </span>
                <span style={{ fontSize: '0.7rem', color: '#38bdf8' }}>Editable para la publicación</span>
              </div>
              <textarea
                rows={6}
                value={afterText}
                onChange={(e) => handleAfterTextChange(e.target.value)}
                placeholder="Descripción sintetizada por la IA que se guardará en la publicación..."
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: 'var(--radius-sm)',
                  background: '#0a0a0a',
                  border: '1px solid rgba(56, 189, 248, 0.2)',
                  color: 'var(--text-main)',
                  fontSize: '0.88rem',
                  lineHeight: '1.45',
                  outline: 'none',
                  fontFamily: 'var(--font-sans)',
                  resize: 'vertical',
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
