'use client';
import { useState } from 'react';

export default function CtaSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email) setSubmitted(true);
  }

  return (
    <section id="pricing" className="relative py-[100px] px-8 text-center overflow-hidden">
      <div className="grid-overlay" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] pointer-events-none"
        style={{ background:'radial-gradient(ellipse, var(--accent-glow) 0%, transparent 65%)', opacity:0.5 }} />

      <div className="max-w-page mx-auto relative z-10">
        <span className="section-label block text-center mb-5">Start your free demo</span>
        <h2 className="font-head font-bold tracking-[-0.03em] mb-5" style={{ fontSize:'clamp(36px,5vw,60px)' }}>
          Stop buying AI on hype.<br />Start investing in fit.
        </h2>
        <p className="text-lg mb-10" style={{ color:'var(--text2)' }}>
          Get a personalized AI stack analysis for your organization in 48 hours.
        </p>

        {submitted ? (
          <div className="inline-block px-7 py-3.5 rounded-[10px] text-[15px] font-medium mb-4"
            style={{ background:'color-mix(in srgb, var(--green) 12%, transparent)', border:'1px solid color-mix(in srgb, var(--green) 30%, transparent)', color:'var(--green)' }}>
            ✓ &nbsp;Request received — we'll be in touch within 24 hours.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-3 max-w-[480px] mx-auto justify-center">
            <input
              type="email" required
              placeholder="your@company.com"
              value={email} onChange={e => setEmail(e.target.value)}
              className="flex-1 text-[15px] px-[18px] py-3.5 rounded-[10px] outline-none transition-all duration-200"
              style={{ background:'var(--surface)', border:'1px solid var(--border2)', color:'var(--text)' }}
              onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
              onBlur={e => (e.target.style.borderColor = 'var(--border2)')}
            />
            <button type="submit"
              className="shrink-0 text-base font-semibold px-7 py-3.5 rounded-[10px] border-0 whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5"
              style={{ background:'var(--accent)', color:'#000' }}>
              Request a Demo
            </button>
          </form>
        )}

        <p className="text-[13px] mt-4" style={{ color:'var(--text3)' }}>
          No credit card required &nbsp;·&nbsp; Response within 24 hours &nbsp;·&nbsp; SOC 2 compliant
        </p>
      </div>
    </section>
  );
}
