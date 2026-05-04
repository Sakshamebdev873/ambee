'use client';

import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import Link from 'next/link';

export default function Nav() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  const links = [
    ['Solution', '#solution'],
    ['How It Works', '#how-it-works'],
    ['Features', '#features'],
    ['Compare', '#compare'],
    ['Customers', '#customers'],
    ['Pricing', '#pricing'],
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center"
      style={{
        height: 'var(--nav-h)',
        background: 'color-mix(in srgb, var(--bg) 85%, transparent)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="max-w-page w-full mx-auto px-8 flex items-center gap-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 font-head text-[22px] font-bold shrink-0" style={{ color: 'var(--text)' }}>
          <span className="w-2 h-2 rounded-full inline-block" style={{ background: 'var(--accent)' }} />
          ambee<span style={{ color: 'var(--accent)' }}>.</span>ai
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1 flex-1 list-none">
          {links.map(([label, href]) => (
            <li key={label}>
              <a
                href={href}
                onClick={() => setOpen(false)}
                className="block text-sm font-medium px-3.5 py-1.5 rounded-md transition-all duration-200"
                style={{ color: 'var(--text2)' }}
                onMouseEnter={e => {
                  (e.target as HTMLElement).style.color = 'var(--text)';
                  (e.target as HTMLElement).style.background = 'var(--surface2)';
                }}
                onMouseLeave={e => {
                  (e.target as HTMLElement).style.color = 'var(--text2)';
                  (e.target as HTMLElement).style.background = 'transparent';
                }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg transition-all duration-200"
            style={{
              background: 'var(--surface2)',
              border: '1px solid var(--border2)',
              color: 'var(--text2)',
            }}
          >
            {theme === 'dark' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            )}
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>

          <Link href='/auth' className="btn-ghost text-sm px-4 py-2">Log in</Link>
          <button className="btn-primary text-sm px-5 py-2">Request Demo</button>
        </div>

        {/* Hamburger */}
        <button
          className="ml-auto md:hidden flex flex-col gap-1.5 p-1 bg-transparent border-0"
          onClick={() => setOpen(v => !v)}
          aria-label="Toggle menu"
        >
          {[0,1,2].map(i => (
            <span key={i} className="block w-5 h-0.5 rounded" style={{ background: 'var(--text2)' }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="absolute top-full left-0 right-0 flex flex-col p-4 gap-1 md:hidden"
          style={{ background: 'var(--bg2)', borderBottom: '1px solid var(--border)' }}
        >
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="block text-sm font-medium px-3 py-2 rounded-md"
              style={{ color: 'var(--text2)' }}
            >
              {label}
            </a>
          ))}
          <div className="flex gap-2 mt-3 pt-3" style={{ borderTop: '1px solid var(--border)' }}>
            <button onClick={toggleTheme} className="btn-ghost text-sm flex-1">
              {theme === 'dark' ? '☀ Light' : '🌙 Dark'}
            </button>
            <button className="btn-primary text-sm flex-1">Request Demo</button>
          </div>
        </div>
      )}
    </nav>
  );
}
