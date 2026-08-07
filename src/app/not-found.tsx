import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '../components/public/Navbar';
import { Footer } from '../components/public/Footer';

export default function NotFound() {
  return (
    <div className="screen-shell">
      <Navbar />
      <main className="screen-main screen-main--narrow">
        <div className="empty-state" style={{ alignItems: 'flex-start', textAlign: 'left', paddingInline: 0 }}>
          <span className="sectionIndex">404 / NOT FOUND</span>
          <h1 style={{ fontSize: 'clamp(4rem, 15vw, 9rem)', lineHeight: 0.8, letterSpacing: '-0.1em' }}>404</h1>
          <h2 className="empty-state__title">Esta página se perdió.</h2>
          <p className="empty-state__copy">La ruta no existe o el recurso dejó de formar parte de la colección.</p>
          <Link href="/" className="text-link">Volver al directorio <ArrowUpRight size={16} /></Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
