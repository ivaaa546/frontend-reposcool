'use client';

import React from 'react';
import Link from 'next/link';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span className="site-footer__meta">
            © {new Date().getFullYear()} ReposCool — Directorio y archivo curado de software independiente.
          </span>
          <span style={{ fontSize: '0.74rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
            Seleccionado y preservado con criterio artesanal.
          </span>
        </div>

        <div className="site-footer__links">
          <Link href="/" className="site-footer__link">
            Explorar
          </Link>
          <Link href="/admin/login" className="site-footer__link">
            Acceso Admin
          </Link>
        </div>
      </div>
    </footer>
  );
};
