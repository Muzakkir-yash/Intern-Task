import { useEffect, useMemo, useState } from 'react';
import Dashboard from './components/Dashboard.jsx';
import Header from './components/Header.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import { fetchComponents, saveComponents } from './api.js';

const storageKey = 'dashboard-components';

const defaultHero =
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80';

const defaultData = {
  header: {
    title: 'QTechy',
    imageUrl: defaultHero,
  },
  navLinks: [
    { label: 'Link One', href: '#' },
    { label: 'Link Two', href: '#' },
    { label: 'Link Three', href: '#' },
  ],
  footer: {
    email: 'alisabrymuzakkir@gmail.com',
    phone: '+94 76 804 9250',
    address: '16, vellaimanal, chinabay, trincomalee',
  },
};

export default function App() {
  const [components, setComponents] = useState(defaultData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const withDefaults = useMemo(() => ({ ...defaultData, ...components }), [components]);

  useEffect(() => {
    const cached = localStorage.getItem(storageKey);
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        setComponents({ ...defaultData, ...parsed });
      } catch (err) {
        console.error('Failed to parse cached data', err);
      }
    }

    fetchComponents()
      .then((remote) => {
        setComponents((prev) => ({ ...prev, ...remote }));
        localStorage.setItem(storageKey, JSON.stringify({ ...defaultData, ...remote }));
      })
      .catch(() => {
        // backend optional; stay silent on failure
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(components));
  }, [components]);

  const handleChange = (updated) => {
    setComponents(updated);
    setMessage('');
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage('');
    try {
      await saveComponents(components);
      setMessage('Saved to backend');
    } catch (err) {
      setMessage('Could not reach backend (optional)');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-indigo-900 to-slate-900 text-slate-100">
        <p className="text-sm font-semibold tracking-wide">Loading dashboard...</p>
      </main>
    );
  }

  return (
    <div className="min-h-screen text-slate-50 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.08),transparent_35%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(94,234,212,0.12),transparent_25%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_70%,rgba(129,140,248,0.18),transparent_30%)]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 md:px-6 py-10 md:py-14 space-y-8">
        <section className="rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl shadow-2xl overflow-hidden">
          <Header title={withDefaults.header.title} imageUrl={withDefaults.header.imageUrl} />
          <Navbar links={withDefaults.navLinks} />
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl shadow-2xl p-6 md:p-8">
          <Dashboard
            data={withDefaults}
            onChange={handleChange}
            onSave={handleSave}
            saving={saving}
            message={message}
          />
        </section>

        <section className="rounded-2xl border border-white/10 bg-gradient-to-r from-emerald-400/15 via-teal-400/10 to-cyan-400/15 backdrop-blur-xl shadow-2xl p-6 md:p-8">
          <Footer footer={withDefaults.footer} />
        </section>
      </div>
    </div>
  );
}
