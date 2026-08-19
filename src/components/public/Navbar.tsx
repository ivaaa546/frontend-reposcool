'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Compass, Lock } from 'lucide-react';
import { api } from '../../lib/api';

export const Navbar: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    api.getMe().then((session) => setIsAdmin(Boolean(session?.admin)));
  }, []);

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

          {isAdmin && (
            <Link href="/admin" className="nav-link nav-link--primary">
              <Lock size={14} />
              Admin
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
