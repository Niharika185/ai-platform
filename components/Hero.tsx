'use client';
import { useEffect, useRef } from 'react';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    requestAnimationFrame(() => {
      el.style.transition = 'opacity 400ms ease-out, transform 400ms ease-out';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  }, []);

  return (
    <section id="hero" ref={heroRef} style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', textAlign: 'center',
      padding: '120px 24px 80px',
      background: 'radial-gradient(ellipse at 50% 0%, rgba(108,71,255,0.15) 0%, transparent 70%)',
    }}>
      <div style={{ maxWidth: '800px' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          backgroundColor: 'rgba(108,71,255,0.15)', border: '1px solid rgba(108,71,255,0.3)',
          borderRadius: '100px', padding: '6px 16px', marginBottom: '32px',
          fontSize: '13px', color: 'var(--color-accent)',
        }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--color-accent)', display: 'inline-block' }}/>
          Now in Public Beta — Join 5,000+ teams
        </div>
        <h1 style={{
          fontFamily: 'var(--font-space)', fontSize: 'clamp(40px, 6vw, 72px)',
          fontWeight: 800, lineHeight: 1.1, marginBottom: '24px',
          background: 'linear-gradient(135deg, #ffffff 0%, var(--color-accent) 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>
          Automate Everything.<br />Ship 10x Faster.
        </h1>
        <p style={{
          fontSize: '18px', color: 'var(--color-text-muted)',
          lineHeight: 1.7, marginBottom: '40px', maxWidth: '560px', margin: '0 auto 40px',
        }}>
          NeuralFlow is the next-gen AI data automation platform that transforms raw data into intelligent workflows — in real time.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#pricing" style={{
            backgroundColor: 'var(--color-primary)', color: 'white',
            padding: '14px 32px', borderRadius: '10px', textDecoration: 'none',
            fontWeight: 600, fontSize: '16px',
            transition: 'transform 150ms ease-out, background-color 150ms ease-out',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.backgroundColor = 'var(--color-primary-light)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.backgroundColor = 'var(--color-primary)'; }}
          >Start for Free</a>
          <a href="#features" style={{
            backgroundColor: 'transparent', color: 'white',
            padding: '14px 32px', borderRadius: '10px', textDecoration: 'none',
            fontWeight: 600, fontSize: '16px',
            border: '1px solid var(--color-border)',
            transition: 'border-color 150ms ease-out',
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--color-primary)'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--color-border)'}
          >See How It Works</a>
        </div>
      </div>
    </section>
  );
}