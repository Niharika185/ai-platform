'use client';
import { useRef, useState } from 'react';

const pricingMatrix: Record<string, Record<string, Record<string, number>>> = {
  INR: { tariff: { Starter: 1.0, Pro: 1.0, Enterprise: 1.0 }, base: { Starter: 999, Pro: 2999, Enterprise: 7999 } },
  USD: { tariff: { Starter: 1.12, Pro: 1.12, Enterprise: 1.10 }, base: { Starter: 12, Pro: 36, Enterprise: 96 } },
  EUR: { tariff: { Starter: 1.08, Pro: 1.08, Enterprise: 1.06 }, base: { Starter: 11, Pro: 33, Enterprise: 88 } },
};

const currencySymbols: Record<string, string> = { INR: '₹', USD: '$', EUR: '€' };
const tiers = ['Starter', 'Pro', 'Enterprise'];
const features: Record<string, string[]> = {
  Starter: ['5 Pipelines', '10k events/mo', 'Email support', '3 integrations'],
  Pro: ['Unlimited Pipelines', '500k events/mo', 'Priority support', '50 integrations', 'Custom dashboards'],
  Enterprise: ['Everything in Pro', 'Unlimited events', 'Dedicated support', '200+ integrations', 'SLA guarantee', 'SSO & SAML'],
};

function getPrice(currency: string, tier: string, annual: boolean): string {
  const base = pricingMatrix[currency].base[tier];
  const tariff = pricingMatrix[currency].tariff[tier];
  const price = base * tariff * (annual ? 0.8 : 1);
  return Math.round(price).toLocaleString();
}

export default function Pricing() {
  const [annual, setAnnual] = useState(false);
  const [currency, setCurrency] = useState('INR');
  const priceRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  const updatePrices = (newCurrency: string, newAnnual: boolean) => {
    tiers.forEach(tier => {
      const el = priceRefs.current[tier];
      if (el) {
        el.textContent = currencySymbols[newCurrency] + getPrice(newCurrency, tier, newAnnual);
      }
    });
  };

  const handleCurrency = (c: string) => {
    setCurrency(c);
    updatePrices(c, annual);
  };

  const handleBilling = (isAnnual: boolean) => {
    setAnnual(isAnnual);
    updatePrices(currency, isAnnual);
  };

  return (
    <section id="pricing" style={{ padding: '100px 24px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <h2 style={{
          fontFamily: 'var(--font-space)', fontSize: 'clamp(28px, 4vw, 48px)',
          fontWeight: 700, marginBottom: '16px',
        }}>Simple, transparent pricing</h2>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '18px', marginBottom: '32px' }}>
          No hidden fees. Cancel anytime.
        </p>

        {/* Billing Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '24px' }}>
          <button onClick={() => handleBilling(false)} style={{
            padding: '8px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer',
            backgroundColor: !annual ? 'var(--color-primary)' : 'transparent',
            color: 'white', fontWeight: 600, fontSize: '14px',
            transition: 'background-color 150ms ease-out',
          }}>Monthly</button>
          <button onClick={() => handleBilling(true)} style={{
            padding: '8px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer',
            backgroundColor: annual ? 'var(--color-primary)' : 'transparent',
            color: 'white', fontWeight: 600, fontSize: '14px',
            transition: 'background-color 150ms ease-out',
          }}>Annual <span style={{ color: 'var(--color-accent)', fontSize: '12px' }}>-20%</span></button>
        </div>

        {/* Currency Switcher */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          {['INR', 'USD', 'EUR'].map(c => (
            <button key={c} onClick={() => handleCurrency(c)} style={{
              padding: '6px 16px', borderRadius: '6px', cursor: 'pointer',
              border: `1px solid ${currency === c ? 'var(--color-primary)' : 'var(--color-border)'}`,
              backgroundColor: currency === c ? 'rgba(108,71,255,0.15)' : 'transparent',
              color: currency === c ? 'var(--color-primary-light)' : 'var(--color-text-muted)',
              fontWeight: 600, fontSize: '13px',
              transition: 'all 150ms ease-out',
            }}>{c}</button>
          ))}
        </div>
      </div>

      {/* Pricing Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '24px',
      }}>
        {tiers.map((tier, i) => (
          <div key={tier} style={{
            backgroundColor: i === 1 ? 'rgba(108,71,255,0.1)' : 'var(--color-surface)',
            border: `1px solid ${i === 1 ? 'var(--color-primary)' : 'var(--color-border)'}`,
            borderRadius: '20px', padding: '36px 28px',
            position: 'relative', transition: 'transform 200ms ease-out',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            {i === 1 && (
              <div style={{
                position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)',
                backgroundColor: 'var(--color-primary)', color: 'white',
                padding: '4px 16px', borderRadius: '100px', fontSize: '12px', fontWeight: 700,
              }}>MOST POPULAR</div>
            )}
            <h3 style={{ fontFamily: 'var(--font-space)', fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>{tier}</h3>
            <div style={{ marginBottom: '24px' }}>
              <span
                ref={el => { priceRefs.current[tier] = el; }}
                style={{ fontSize: '36px', fontWeight: 800, fontFamily: 'var(--font-space)' }}
              >
                {currencySymbols[currency]}{getPrice(currency, tier, annual)}
              </span>
              <span style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>/mo</span>
            </div>
            <ul style={{ listStyle: 'none', marginBottom: '32px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {features[tier].map(feat => (
                <li key={feat} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: 'var(--color-text-muted)' }}>
                  <span style={{ color: 'var(--color-accent)', fontWeight: 700 }}>✓</span> {feat}
                </li>
              ))}
            </ul>
            <a href="#" style={{
              display: 'block', textAlign: 'center',
              backgroundColor: i === 1 ? 'var(--color-primary)' : 'transparent',
              border: `1px solid ${i === 1 ? 'var(--color-primary)' : 'var(--color-border)'}`,
              color: 'white', padding: '12px', borderRadius: '10px',
              textDecoration: 'none', fontWeight: 600, fontSize: '15px',
              transition: 'background-color 150ms ease-out, border-color 150ms ease-out',
            }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--color-primary)'; e.currentTarget.style.borderColor = 'var(--color-primary)'; }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = i === 1 ? 'var(--color-primary)' : 'transparent'; e.currentTarget.style.borderColor = i === 1 ? 'var(--color-primary)' : 'var(--color-border)'; }}
            >Get Started</a>
          </div>
        ))}
      </div>
    </section>
  );
}