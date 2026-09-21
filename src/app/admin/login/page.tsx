'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Navbar } from '../../../components/public/Navbar';
import { Footer } from '../../../components/public/Footer';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { api } from '../../../lib/api';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await api.login({ email, password });
      router.push('/admin');
    } catch (loginError) {
      const message = loginError instanceof Error ? loginError.message : 'Credenciales inválidas';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="screen-shell">
      <Navbar />
      <main className="login-shell">
        <aside className="login-aside">
          <div><span className="sectionIndex">REPOSCOOL / ADMIN</span><h1 className="login-aside__title">Ordena<br />la señal.</h1></div>
          <p className="login-aside__copy">Gestiona publicaciones, etiquetas y categorías desde un espacio pensado para trabajar sin distracciones.</p>
        </aside>
        <section className="login-panel">
          <div className="login-panel__heading"><h1>Entrar</h1><p>Accede al espacio de administración.</p></div>
          {error && <div className="form-error">{error}</div>}
          <form onSubmit={handleSubmit} className="form-stack">
            <Input label="Correo electrónico" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            <Input label="Contraseña" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
            <Button type="submit" size="lg" isLoading={loading} style={{ width: '100%', marginTop: '6px' }}>
              <span>Entrar</span>
              <ArrowUpRight size={16} />
            </Button>
          </form>
          <Link href="/" className="back-link" style={{ marginTop: '28px' }}><ArrowLeft size={14} /> Volver al directorio</Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
