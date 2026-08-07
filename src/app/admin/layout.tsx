'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { AdminSidebar } from '../../components/admin/AdminSidebar';
import { api } from '../../lib/api';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    if (pathname === '/admin/login') {
      return;
    }

    async function checkAuth() {
      const res = await api.getMe();
      if (!res || !res.admin) {
        setAuthorized(false);
        router.push('/admin/login');
      } else {
        setAuthorized(true);
      }
    }
    checkAuth();
  }, [pathname, router]);

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  if (!authorized) {
    return (
      <div
        style={{
          display: 'flex',
          minHeight: '100vh',
          background: '#000000',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            border: '2px solid #2f3336',
            borderTopColor: '#1d9bf0',
            animation: 'spin 0.7s linear infinite',
          }}
        />
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#000000' }}>
      <AdminSidebar />
      <main style={{ flexGrow: 1, padding: '32px', overflowX: 'hidden' }}>
        {children}
      </main>
    </div>
  );
}
