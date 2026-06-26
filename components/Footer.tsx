'use client';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--color-border)',
      padding: '48px 24px',
      backgroundColor: 'var(--color-bg)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="var(--color-primary)"/>
            <path d="M8 16 L16 8 L24 16 L16 24 Z" fill="white" opacity="0.9"/>
            <circle cx="16" cy="16" r="4" fill="var(--color-accent)"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-space)', fontWeight: 700 }}>NeuralFlow</span>
        </div>
        <div style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>
          © 2026 NeuralFlow AI. All rights reserved.
        </div>
        <div style={{ display: 'flex', gap: '24px' }}>
          {['Privacy', 'Terms', 'Contact'].map(item => (
            <a key={item} href="#" style={{
              color: 'var(--color-text-muted)', textDecoration: 'none', fontSize: '14px',
              transition: 'color 150ms ease-out',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'white'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-muted)'}
            >{item}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}