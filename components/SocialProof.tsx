'use client';

const testimonials = [
  { name: 'Sarah Chen', role: 'CTO @ DataScale', text: 'NeuralFlow cut our data processing time by 80%. It\'s the backbone of our entire analytics stack now.' },
  { name: 'Marcus Reid', role: 'Head of Engineering @ Veritas', text: 'The AI pipeline builder is mind-blowing. What used to take weeks now takes minutes. Genuinely transformative.' },
  { name: 'Priya Nair', role: 'Data Lead @ Finova', text: 'Best investment we made this year. The multi-currency pricing made it easy to justify to our global board.' },
];

const stats = [
  { value: '10B+', label: 'Events processed daily' },
  { value: '99.99%', label: 'Uptime SLA' },
  { value: '5,000+', label: 'Teams worldwide' },
  { value: '80%', label: 'Avg. time saved' },
];

export default function SocialProof() {
  return (
    <section id="social-proof" style={{ padding: '100px 24px', backgroundColor: 'var(--color-surface)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '32px', marginBottom: '80px', textAlign: 'center',
        }}>
          {stats.map(s => (
            <div key={s.label}>
              <div style={{ fontFamily: 'var(--font-space)', fontSize: '40px', fontWeight: 800, color: 'var(--color-accent)' }}>{s.value}</div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '14px', marginTop: '8px' }}>{s.label}</div>
            </div>
          ))}
        </div>

        <h2 style={{
          fontFamily: 'var(--font-space)', fontSize: 'clamp(24px, 3vw, 40px)',
          fontWeight: 700, textAlign: 'center', marginBottom: '48px',
        }}>Loved by data teams worldwide</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {testimonials.map((t, i) => (
            <div key={i} style={{
              backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)',
              borderRadius: '16px', padding: '28px',
              transition: 'border-color 200ms ease-out',
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--color-primary)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--color-border)'}
            >
              <p style={{ color: 'var(--color-text-muted)', fontSize: '15px', lineHeight: 1.7, marginBottom: '20px' }}>&ldquo;{t.text}&rdquo;</p>
              <div>
                <div style={{ fontWeight: 600, fontSize: '14px' }}>{t.name}</div>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}