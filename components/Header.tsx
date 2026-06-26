'use client';
export default function Header() {
  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      borderBottom: '1px solid var(--color-border)',
      backgroundColor: 'rgba(10,10,15,0.85)',
      backdropFilter: 'blur(12px)',
    }}>
      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        padding: '0 24px', height: '64px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="var(--color-primary)"/>
            <path d="M8 16 L16 8 L24 16 L16 24 Z" fill="white" opacity="0.9"/>
            <circle cx="16" cy="16" r="4" fill="var(--color-accent)"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-space)', fontWeight: 700, fontSize: '20px' }}>NeuralFlow</span>
        </div>
        <nav style={{ display: 'flex', gap: '32px' }}>
          {['Features', 'Pricing', 'Docs', 'Blog'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} style={{
              color: 'var(--color-text-muted)', textDecoration: 'none',
              fontSize: '14px', fontWeight: 500,
              transition: 'color 150ms ease-out'
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-text)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-text-muted)')}
            >{item}</a>
          ))}
        </nav>
        <a href="#pricing" style={{
          backgroundColor: 'var(--color-primary)', color: 'white',
          padding: '10px 22px', borderRadius: '8px', textDecoration: 'none',
          fontSize: '14px', fontWeight: 600,
          transition: 'background-color 150ms ease-out'
        }}
        onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--color-primary-light)')}
        onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--color-primary)')}
        >Get Started</a>
      </div>
    </header>
  );
}