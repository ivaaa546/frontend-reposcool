import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Copy, Check } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  postTitle: string;
  postSlug: string;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  postTitle,
  postSlug,
}) => {
  const [copied, setCopied] = useState(false);
  const shareUrl = typeof window !== 'undefined' ? `${window.location.origin}/p/${postSlug}` : `/p/${postSlug}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Compartir proyecto">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
          Copia el enlace permanente para compartir <strong style={{ color: 'var(--text-main)' }}>{postTitle}</strong>:
        </p>

        <div style={{ display: 'flex', gap: '8px' }}>
          <Input value={shareUrl} readOnly />
          <Button onClick={handleCopy} variant={copied ? 'secondary' : 'primary'}>
            {copied ? <Check size={16} color="var(--accent-primary)" /> : <Copy size={16} />}
            <span>{copied ? 'Copiado' : 'Copiar'}</span>
          </Button>
        </div>
      </div>
    </Modal>
  );
};
