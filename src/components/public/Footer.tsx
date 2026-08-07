'use client';

import React from 'react';

const footerLinks = [
  { label: 'Términos', href: '#' },
  { label: 'Privacidad', href: '#' },
  { label: 'Accesibilidad', href: '#' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <span className="site-footer__meta">
          © {new Date().getFullYear()} Reposcool. Catálogo y panel de administración.
        </span>

        <div className="site-footer__links">
          {footerLinks.map((link) => (
            <a key={link.label} href={link.href} className="site-footer__link">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
