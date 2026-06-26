'use client';
import { useState, useEffect, useRef } from 'react';

const features = [
  { icon: '⚡', title: 'Real-Time Processing', desc: 'Process millions of data points per second with our distributed AI engine. Zero latency, infinite scale.' },
  { icon: '🧠', title: 'Smart AI Pipelines', desc: 'Auto-build intelligent data pipelines using natural language. No code required, just describe your workflow.' },
  { icon: '🔗', title: '200+ Integrations', desc: 'Connect to any tool in your stack. From Salesforce to Snowflake, we integrate with everything you use.' },
  { icon: '🛡️', title: 'Enterprise Security', desc: 'SOC 2 Type II certified. End-to-end encryption, role-based access, and full audit trails built in.' },
  { icon: '📊', title: 'Live Analytics', desc: 'Real-time dashboards that update as your data flows. Spot anomalies and trends the moment they happen.' },
  { icon: '🚀', title: 'One-Click Deploy', desc: 'Deploy your automation workflows globally in seconds. Scale automatically based on your data volume.' },
];

export default function Features() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);
  const activeIndexRef = useRef<number | null>(null);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      const wasMobile = isMobile;
      setIsMobile(mobile);
      if (!wasMobile && mobile && activeIndexRef.current !== null) {
        setOpenAccordion(activeIndexRef.current);
      }
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [isMobile]);

  const handleBentoEnter = (i: number) => {
    setActiveIndex(i);
    activeIndexRef.current = i;
  };
  const handleBentoLeave = () => {
    setActiveIndex(null);
    activeIndexRef.current = null;
  };

  return (
    <section id="features" style={{ padding: '100px 24px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '64px' }}>
        <h2 style={{
          fontFamily: 'var(--font-space)', fontSize: 'clamp(28px, 4vw, 48px)',
          fontWeight: 700, marginBottom: '16px',
        }}>Everything you need to automate</h2>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '18px' }}>
          Powerful features designed for modern data teams
        </p>
      </div>

      {!isMobile ? (
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px',
        }}>
          {features.map((f, i) => (
            <div key={i}
              onMouseEnter={() => handleBentoEnter(i)}
              onMouseLeave={handleBentoLeave}
              style={{
                backgroundColor: activeIndex === i ? 'rgba(108,71,255,0.12)' : 'var(--color-surface)',
                border: `1px solid ${activeIndex === i ? 'var(--color-primary)' : 'var(--color-border)'}`,
                borderRadius: '16px', padding: '32px',
                cursor: 'pointer',
                transition: 'background-color 200ms ease-out, border-color 200ms ease-out, transform 200ms ease-out',
                transform: activeIndex === i ? 'translateY(-4px)' : 'translateY(0)',
              }}>
              <div style={{ fontSize: '36px', marginBottom: '16px' }}>{f.icon}</div>
              <h3 style={{ fontFamily: 'var(--font-space)', fontWeight: 600, fontSize: '18px', marginBottom: '10px' }}>{f.title}</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {features.map((f, i) => (
            <div key={i} style={{
              backgroundColor: 'var(--color-surface)',
              border: `1px solid ${openAccordion === i ? 'var(--color-primary)' : 'var(--color-border)'}`,
              borderRadius: '12px', overflow: 'hidden',
            }}>
              <button onClick={() => setOpenAccordion(openAccordion === i ? null : i)}
                style={{
                  width: '100%', padding: '20px 24px',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  background: 'none', border: 'none', color: 'white', cursor: 'pointer',
                  fontSize: '16px', fontWeight: 600, textAlign: 'left',
                }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '24px' }}>{f.icon}</span>
                  {f.title}
                </span>
                <span style={{
                  transition: 'transform 300ms ease-in-out',
                  transform: openAccordion === i ? 'rotate(180deg)' : 'rotate(0deg)',
                  display: 'inline-block',
                }}>▼</span>
              </button>
              <div style={{
                maxHeight: openAccordion === i ? '200px' : '0',
                overflow: 'hidden',
                transition: 'max-height 350ms ease-in-out',
              }}>
                <p style={{
                  padding: '0 24px 20px',
                  color: 'var(--color-text-muted)', fontSize: '14px', lineHeight: 1.6,
                }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}