import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, PlusCircle, Tags, LogOut, Compass } from 'lucide-react';
import { api } from '../../lib/api';

export const AdminSidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await api.logout();
    } catch (err) {
      console.error('Error cerrando sesión:', err);
    }
    router.push('/admin/login');
  };

  const navItems = [
    { label: 'Publicaciones', href: '/admin', icon: LayoutDashboard },
    { label: 'Nueva Publicación', href: '/admin/posts/new', icon: PlusCircle },
    { label: 'Categorías y Tags', href: '/admin/categories', icon: Tags },
  ];

  return (
    <aside
      style={{
        width: '250px',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '24px 16px',
        background: 'var(--bg-canvas)',
        borderRight: '1px solid var(--border-subtle)',
        flexShrink: 0,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
        {/* Logo */}
        <Link
          href="/admin"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '4px 6px',
            textDecoration: 'none',
          }}
        >
          <span className="brand__mark" style={{ width: '30px', height: '30px', fontSize: '0.78rem' }}>RC</span>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.02rem', fontWeight: 700, color: 'var(--text-main)' }}>
            Repos<strong>Cool</strong> <span style={{ color: 'var(--accent-primary)', fontSize: '0.85rem' }}>/ Admin</span>
          </span>
        </Link>

        {/* Nav */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '9px 12px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? 'var(--text-main)' : 'var(--text-muted)',
                  background: isActive ? 'var(--bg-surface)' : 'transparent',
                  border: isActive ? '1px solid var(--border-subtle)' : '1px solid transparent',
                  transition: 'all var(--transition-fast)',
                  textDecoration: 'none',
                }}
              >
                <Icon size={17} color={isActive ? 'var(--accent-primary)' : 'var(--text-dim)'} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Pie del sidebar */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', paddingTop: '16px', borderTop: '1px solid var(--border-subtle)' }}>
        <Link
          href="/"
          target="_blank"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '9px 12px',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.84rem',
            fontWeight: 500,
            color: 'var(--text-dim)',
            textDecoration: 'none',
            transition: 'all var(--transition-fast)',
          }}
        >
          <Compass size={16} />
          <span>Ver Sitio Público</span>
        </Link>

        <button
          onClick={handleLogout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '9px 12px',
            borderRadius: 'var(--radius-sm)',
            background: 'none',
            border: 'none',
            color: 'var(--text-dim)',
            fontSize: '0.84rem',
            fontWeight: 500,
            cursor: 'pointer',
            textAlign: 'left',
            transition: 'all var(--transition-fast)',
            width: '100%',
          }}
        >
          <LogOut size={16} />
          <span>Cerrar Sesión</span>
        </button>
      </div>
    </aside>
  );
};
