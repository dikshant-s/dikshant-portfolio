'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Menu, X, Moon, Sun, Command } from 'lucide-react';
const links = [
  ['About', '/#about'],
  ['Experience', '/#experience'],
  ['Projects', '/#projects'],
  ['Skills', '/#skills'],
  ['Contact', '/#contact'],
];
export function Header() {
  const [open, setOpen] = useState(false);
  const [palette, setPalette] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPalette((v) => !v);
      }
      if (e.key === 'Escape') setPalette(false);
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, []);
  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <Link
            href="/"
            className="mono"
            style={{ fontWeight: 800, fontSize: 18 }}
          >
            DS<span className="accent">.</span>
          </Link>
          <nav className="nav" aria-label="Main navigation">
            {links.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              className="btn"
              onClick={() => setPalette(true)}
              aria-label="Open command palette"
            >
              <Command size={15} /> K
            </button>
            <button
              type="button"
              className="btn"
              onClick={() =>
                setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
              }
              aria-label="Toggle color theme"
            >
              {ready && resolvedTheme === 'light' ? (
                <Moon size={16} />
              ) : (
                <Sun size={16} />
              )}
            </button>
            <button
              type="button"
              className="btn mobile-menu"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label="Toggle menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {open && (
          <nav
            className="container"
            style={{ display: 'grid', gap: 14, paddingBottom: 20 }}
            aria-label="Mobile navigation"
          >
            {links.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)}>
                {label}
              </Link>
            ))}
          </nav>
        )}
      </header>
      {palette && (
        <div
          role="presentation"
          onMouseDown={() => setPalette(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 60,
            background: '#000a',
            display: 'grid',
            placeItems: 'start center',
            padding: 'min(20vh,130px) 16px 16px',
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            onMouseDown={(e) => e.stopPropagation()}
            className="card"
            style={{
              width: '100%',
              maxWidth: 500,
              boxShadow: '0 20px 90px #0008',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 16,
              }}
            >
              <strong>Navigate</strong>
              <button
                type="button"
                onClick={() => setPalette(false)}
                aria-label="Close command palette"
              >
                <X size={18} />
              </button>
            </div>
            {links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setPalette(false)}
                style={{
                  display: 'block',
                  padding: 13,
                  borderBottom: '1px solid var(--line)',
                }}
              >
                {label} ↗
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
