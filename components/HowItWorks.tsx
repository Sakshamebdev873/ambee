'use client';
import { useState, type ReactNode } from 'react';

interface Step { title: string; desc: string; visual: ReactNode; }

const steps: Step[] = [
  {
    title: 'Intake your goals',
    desc: 'Describe your goal, use case, budget, data sensitivity, and timeline. No vendor jargon required.',
    visual: (
      <div className="rounded-[10px] p-3.5 flex flex-col gap-2" style={{ background:'var(--bg3)', border:'1px solid var(--border)' }}>
        <p className="text-[11px] uppercase tracking-widest mb-1" style={{ color:'var(--text3)' }}>AI Use Case Intake Form</p>
        {['Goal: Automate customer support for banking','Budget: $40K/yr · Users: 120 agents','Data Sensitivity: High (PII) · Region: EU'].map(t=>(
          <div key={t} className="rounded-[7px] px-3 py-2.5 text-[13px]" style={{ background:'var(--surface2)', border:'1px solid var(--border2)', color:'var(--text2)' }}>{t}</div>
        ))}
        <div className="rounded-[7px] px-3 py-2.5 text-[13px] font-medium" style={{ background:'var(--accent-dim)', border:'1px solid color-mix(in srgb, var(--accent) 30%, transparent)', color:'var(--accent)' }}>
          → Analyzing 247 candidate tools…
        </div>
      </div>
    ),
  },
  {
    title: 'Contextualize your org',
    desc: 'ambee maps your industry, compliance posture, existing stack, and team maturity to shape the shortlist.',
    visual: (
      <div className="grid grid-cols-2 gap-2.5">
        {[
          { label:'Stack Detected',  items:[['#4ade80','Salesforce CRM'],['#60a5fa','Microsoft 365'],['#c084fc','Azure AD']] },
          { label:'Compliance',      items:[['#f87171','GDPR Required'],['#fbbf24','PCI-DSS Level 1'],['#4ade80','ISO 27001']] },
        ].map(({ label, items }) => (
          <div key={label} className="rounded-[10px] p-3.5 flex flex-col gap-2" style={{ background:'var(--bg3)', border:'1px solid var(--border)' }}>
            <p className="text-[11px] uppercase tracking-widest mb-1" style={{ color:'var(--text3)' }}>{label}</p>
            {items.map(([c,l]) => (
              <span key={l} className="chip w-fit"><span className="chip-dot" style={{ background:c }} />{l}</span>
            ))}
          </div>
        ))}
      </div>
    ),
  },
  {
    title: 'Score & rank candidates',
    desc: 'Candidate AI products are scored against use-case fit, ecosystem compatibility, risk, and cost.',
    visual: (
      <div className="rounded-[10px] overflow-hidden" style={{ background:'var(--bg3)', border:'1px solid var(--border)' }}>
        <div className="grid px-3.5 py-2.5 text-[11px] uppercase tracking-widest" style={{ gridTemplateColumns:'2fr 1fr 1fr', color:'var(--text3)', borderBottom:'1px solid var(--border)' }}>
          <span>Product</span><span>Risk</span><span>Fit</span>
        </div>
        {[
          {n:'Microsoft Copilot',r:'Low', rc:'#4ade80',s:92},
          {n:'Anthropic Claude', r:'Low', rc:'#4ade80',s:85},
          {n:'Genesys AI',       r:'Med', rc:'#fbbf24',s:78},
          {n:'ChatGPT Ent.',     r:'Med', rc:'#fbbf24',s:67},
          {n:'Jasper',           r:'High',rc:'#f87171',s:28},
        ].map(r => (
          <div key={r.n} className="grid items-center px-3.5 py-2.5 text-[13px]" style={{ gridTemplateColumns:'2fr 1fr 1fr', borderBottom:'1px solid var(--border)', color:'var(--text2)' }}>
            <span className="font-medium" style={{ color:'var(--text)' }}>{r.n}</span>
            <span className="text-xs" style={{ color:r.rc }}>{r.r}</span>
            <div className="score-bar-wrap"><div className="score-bar"><div className="score-bar-fill" style={{ width:`${r.s}%` }} /></div><span className="score-num">{r.s}</span></div>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: 'Receive your recommendation',
    desc: 'Ranked options, trade-off analysis, estimated ROI, and a clear recommended adoption path.',
    visual: (
      <>
        <div className="rounded-xl p-5 mb-2.5" style={{ background:'var(--accent-dim)', border:'1px solid color-mix(in srgb, var(--accent) 30%, transparent)' }}>
          <p className="text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color:'var(--accent)' }}>Top Recommendation</p>
          <p className="font-head font-bold text-xl" style={{ color:'var(--text)' }}>Microsoft Copilot for M365</p>
          <p className="text-[13px] mt-1.5" style={{ color:'var(--text2)' }}>Fit Score: 92/100 · Est. ROI: 14 months · Risk: Low</p>
          <p className="text-[13px] mt-2" style={{ color:'var(--text3)' }}>Deep M365 integration. GDPR data residency available. PCI-compliant deployment path documented.</p>
        </div>
        <div className="text-xs px-3.5 py-3 rounded-lg" style={{ background:'var(--bg3)', border:'1px solid var(--border)', color:'var(--text3)' }}>
          Alternative: Anthropic Claude via Azure (82/100) for high-context document workflows.
        </div>
      </>
    ),
  },
  {
    title: 'Optimize continuously',
    desc: 'ambee tracks adoption, costs, and model performance — tells you when to switch, expand, or stop.',
    visual: (
      <>
        <div className="grid grid-cols-2 gap-2.5 mb-2.5">
          {[
            { label:'Adoption Rate', val:'78%',  sub:'↑ 12% vs last quarter', valColor:'var(--accent)' },
            { label:'Monthly Spend', val:'$3.2K', sub:'↓ $900 vs baseline',    valColor:'var(--text)' },
          ].map(({ label, val, sub, valColor }) => (
            <div key={label} className="rounded-[10px] p-3.5 text-center" style={{ background:'var(--bg3)', border:'1px solid var(--border)' }}>
              <p className="text-[11px] uppercase tracking-widest mb-1.5" style={{ color:'var(--text3)' }}>{label}</p>
              <p className="font-head font-bold text-3xl" style={{ color: valColor }}>{val}</p>
              <p className="text-xs mt-1" style={{ color:'var(--green)' }}>{sub}</p>
            </div>
          ))}
        </div>
        <div className="rounded-[10px] p-3.5" style={{ background:'var(--bg3)', border:'1px solid var(--border)' }}>
          <p className="text-[11px] uppercase tracking-widest mb-2" style={{ color:'var(--text3)' }}>ambee Alert</p>
          <p className="text-[13px]" style={{ color:'var(--text2)' }}>🔔 <strong style={{ color:'var(--text)' }}>Jasper AI</strong> usage dropped 90% — remove to save $800/mo.</p>
        </div>
      </>
    ),
  },
];

export default function HowItWorks() {
  const [active, setActive] = useState(0);
  return (
    <section id="how-it-works" className="relative py-[100px] px-8" style={{ background:'var(--bg2)' }}>
      <div className="grid-overlay-sm" />
      <div className="max-w-page mx-auto relative z-10">
        <span className="section-label">How It Works</span>
        <h2 className="font-head font-bold mt-0" style={{ fontSize:'clamp(32px,4vw,52px)', maxWidth:680 }}>
          From vague AI questions<br />to defensible decisions
        </h2>
        <p className="text-[17px] mt-4 leading-relaxed" style={{ color:'var(--text2)', maxWidth:560 }}>
          Five structured steps turn your AI buying process from gut feel into governed intelligence.
        </p>

        <div className="grid gap-[72px] mt-16" style={{ gridTemplateColumns:'1fr 1fr' }}>
          {/* Steps */}
          <div className="flex flex-col">
            {steps.map((s, i) => (
              <div
                key={i}
                onClick={() => setActive(i)}
                className="flex gap-5 py-7 cursor-pointer"
                style={{ borderBottom: i < steps.length - 1 ? '1px solid var(--border)' : 'none', paddingTop: i === 0 ? 0 : undefined }}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center font-head text-sm font-bold shrink-0 mt-0.5 transition-all duration-200"
                  style={active === i
                    ? { background:'var(--accent-dim)', color:'var(--accent)', border:'1px solid color-mix(in srgb, var(--accent) 30%, transparent)' }
                    : { background:'var(--surface2)', color:'var(--text3)', border:'1px solid var(--border2)' }
                  }
                >
                  {i + 1}
                </div>
                <div>
                  <p className="font-head font-semibold text-[17px] mb-1.5 transition-colors duration-200"
                    style={{ color: active === i ? 'var(--text)' : 'var(--text2)' }}>
                    {s.title}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color:'var(--text3)' }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Visual panel */}
          <div className="relative rounded-2xl overflow-hidden" style={{ background:'var(--surface)', border:'1px solid var(--border2)', boxShadow:'var(--shadow-card)', minHeight:400 }}>
            <div className="grid-overlay-sm" style={{ borderRadius:16 }} />
            <div className="p-7 relative z-10">
              <p className="text-[12px] uppercase tracking-[0.1em] mb-5" style={{ color:'var(--text3)' }}>
                Step {active + 1} — {steps[active].title}
              </p>
              {steps[active].visual}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
