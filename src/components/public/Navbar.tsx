'use client';

import React from 'react';
import Link from 'next/link';
import { Compass, Lock } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="brand" aria-label="Reposcool">
          <span className="brand__text">
            repos<strong>cool</strong>
          </span>
        </Link>

        <div className="nav-actions">
          <Link href="/" className="nav-link">
            <Compass size={16} />
            Explorar
          </Link>

          <Link href="/admin" className="nav-link nav-link--primary">
            <Lock size={14} />
            Admin
          </Link>
        </div>
      </div>
    </header>
  );
};
