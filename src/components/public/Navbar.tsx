'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Compass, ShieldCheck } from 'lucide-react';
import { api } from '../../lib/api';

export const Navbar: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    api.getMe().then((session) => setIsAdmin(Boolean(session?.admin)));
  }, []);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="brand" aria-label="ReposCool Home">
          <span className="brand__mark">RC</span>
          <span className="brand__text">
            Repos<strong>Cool</strong>
          </span>
          <span className="brand__tag">Curated</span>
        </Link>

        <div className="nav-actions">
          <Link href="/" className="nav-link">
            <Compass size={15} />
            <span>Explorar</span>
          </Link>

          {isAdmin && (
            <Link href="/admin" className="nav-link nav-link--primary">
              <ShieldCheck size={15} color="var(--accent-primary)" />
              <span>Admin</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
