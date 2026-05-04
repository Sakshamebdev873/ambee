'use client';

const tableRows = [
  { name: 'Microsoft 365 Copilot', cat: 'Enterprise Copilot', score: 88, badge: 'High Fit', cls: 'fit-high' },
  { name: 'Anthropic Claude',      cat: 'General LLM',        score: 82, badge: 'High Fit', cls: 'fit-high' },
  { name: 'Gamma AI',              cat: 'Presentations',      score: 61, badge: 'Review',   cls: 'fit-med'  },
  { name: 'Jasper AI',             cat: 'Content',            score: 34, badge: 'Low Fit',  cls: 'fit-low'  },
];

export default function Hero() {
  return (
    <section
      id="solution"
      className="relative overflow-hidden flex items-center px-8"
      style={{ paddingTop: 'calc(var(--nav-h) + 80px)', paddingBottom: '100px', minHeight: '100vh' }}
    >
      <div className="grid-overlay" />
      {/* Glows */}
      <div className="absolute pointer-events-none" style={{ top:'-20%', left:'50%', transform:'translateX(-50%)', width:900, height:600, background:'radial-gradient(ellipse at 50% 30%, var(--accent-glow) 0%, transparent 65%)', opacity:0.5 }} />
      <div className="absolute pointer-events-none" style={{ bottom:'-10%', right:'-10%', width:500, height:500, background:'radial-gradient(ellipse, var(--accent-dim) 0%, transparent 65%)' }} />

      <div className="max-w-page mx-auto w-full flex flex-col items-center text-center gap-7 relative z-10">

        {/* Badge */}
        <div className="animate-fadeUp animate-delay-1 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-medium"
          style={{ background:'var(--accent-dim)', border:'1px solid color-mix(in srgb, var(--accent) 30%, transparent)', color:'var(--accent)' }}>
          <span className="w-1.5 h-1.5 rounded-full animate-pulse2 inline-block" style={{ background:'var(--accent)' }} />
          The AI Economy Needs Decision Intelligence
        </div>

        {/* Headline */}
        <h1 className="animate-fadeUp animate-delay-2 font-head font-bold leading-[1.06] tracking-[-0.03em] max-w-[820px]"
          style={{ fontSize:'clamp(42px,6vw,76px)' }}>
          Choose the right AI.<br />
          <em className="not-italic text-gradient-accent">Every single time.</em>
        </h1>

        {/* Sub */}
        <p className="animate-fadeUp animate-delay-3 text-lg max-w-[580px] leading-relaxed" style={{ color:'var(--text2)' }}>
          ambee.ai is the orchestration layer that helps enterprises evaluate, select, govern, and optimize AI tools — so you stop buying on hype and start investing in fit.
        </p>

        {/* CTAs */}
        <div className="animate-fadeUp animate-delay-4 flex gap-3 items-center flex-wrap justify-center">
          <button
            className="text-base font-semibold px-8 py-3.5 rounded-[10px] border-0 transition-all duration-200 hover:-translate-y-0.5"
            style={{ background:'var(--accent)', color:'#000', boxShadow:'0 0 0 0 var(--accent-glow)' }}
          >
            Request a Demo
          </button>
          <button
            className="text-base font-medium px-7 py-3.5 rounded-[10px] flex items-center gap-2 transition-all duration-200"
            style={{ background:'transparent', border:'1px solid var(--border2)', color:'var(--text2)' }}
          >
            <span className="text-lg">▷</span> See How It Works
          </button>
        </div>

        {/* Rating */}
        <div className="animate-fadeUp animate-delay-5 flex items-center gap-3 text-[13px]" style={{ color:'var(--text3)' }}>
          <span className="tracking-wide text-sm" style={{ color:'var(--accent)' }}>★★★★★</span>
          <span>4.8 / 5 on G2 &nbsp;·&nbsp; Trusted by 200+ enterprises</span>
        </div>

        {/* Dashboard mockup */}
        <div
          className="animate-fadeUp animate-delay-6 w-full max-w-[900px] rounded-2xl overflow-hidden mt-4"
          style={{ background:'var(--surface)', border:'1px solid var(--border2)', boxShadow:'var(--shadow-hero)' }}
        >
          {/* Window bar */}
          <div className="flex items-center gap-2 px-4 h-10" style={{ background:'var(--surface2)', borderBottom:'1px solid var(--border)' }}>
            {['#ff5f57','#febc2e','#28c840'].map(c=>(
              <span key={c} className="w-2.5 h-2.5 rounded-full inline-block" style={{ background:c }} />
            ))}
            <span className="text-xs ml-3" style={{ color:'var(--text3)' }}>ambee.ai — AI Recommendation Engine</span>
          </div>

          {/* Body */}
          <div className="p-6 grid gap-4" style={{ gridTemplateColumns:'200px 1fr', minHeight:320 }}>
            {/* Sidebar */}
            <aside className="rounded-[10px] p-3.5 flex flex-col gap-1" style={{ background:'var(--bg3)' }}>
              <p className="text-[11px] uppercase tracking-widest px-2.5 pb-2 mb-1" style={{ color:'var(--text3)' }}>Workspace</p>
              {[
                { icon:'⬡', label:'Recommendations', active:true },
                { icon:'◈', label:'My Stack' },
                { icon:'⊞', label:'AI Catalog' },
                { icon:'⬕', label:'Cost & ROI' },
                { icon:'☰', label:'Governance' },
                { icon:'◎', label:'Benchmarks' },
              ].map(({ icon, label, active }) => (
                <div key={label} className="px-2.5 py-2 rounded-[7px] text-xs cursor-pointer transition-all duration-150"
                  style={active
                    ? { background:'var(--accent-dim)', color:'var(--accent)', border:'1px solid color-mix(in srgb, var(--accent) 25%, transparent)' }
                    : { color:'var(--text3)' }
                  }>
                  {icon}&nbsp;&nbsp;{label}
                </div>
              ))}
              <div className="mt-auto pt-5">
                <div className="p-2.5 rounded-lg text-[11px]" style={{ background:'var(--accent-dim)', border:'1px solid color-mix(in srgb, var(--accent) 25%, transparent)' }}>
                  <p className="font-semibold mb-1" style={{ color:'var(--accent)' }}>New Analysis Ready</p>
                  <p style={{ color:'var(--text3)' }}>3 tools flagged for overlap</p>
                </div>
              </div>
            </aside>

            {/* Main */}
            <div className="flex flex-col gap-3">
              {/* Stat cards */}
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { label:'Tools Evaluated', val:'247',  sub:'↑ 12 this week' },
                  { label:'Avg Fit Score',   val:'91%',  sub:'↑ vs. unguided 43%' },
                  { label:'Est. Savings',    val:'$84K', sub:'↑ tool sprawl removed' },
                ].map(({ label, val, sub }) => (
                  <div key={label} className="rounded-[10px] p-3.5" style={{ background:'var(--bg3)', border:'1px solid var(--border)' }}>
                    <p className="text-[10px] uppercase tracking-widest" style={{ color:'var(--text3)' }}>{label}</p>
                    <p className="font-head font-bold text-2xl mt-1" style={{ color:'var(--text)' }}>{val}</p>
                    <p className="text-[11px] mt-0.5" style={{ color:'var(--green)' }}>{sub}</p>
                  </div>
                ))}
              </div>

              {/* Table */}
              <div className="rounded-[10px] overflow-hidden flex-1" style={{ background:'var(--bg3)', border:'1px solid var(--border)' }}>
                <div className="grid text-[10px] uppercase tracking-widest px-3.5 py-2.5" style={{ gridTemplateColumns:'2fr 1fr 1fr 1fr', color:'var(--text3)', borderBottom:'1px solid var(--border)' }}>
                  <span>AI Product</span><span>Category</span><span>Fit Score</span><span>Status</span>
                </div>
                {tableRows.map(row => (
                  <div key={row.name} className="grid items-center px-3.5 py-2.5 text-xs transition-all duration-150" style={{ gridTemplateColumns:'2fr 1fr 1fr 1fr', color:'var(--text2)', borderBottom:'1px solid var(--border)' }}>
                    <span className="font-medium" style={{ color:'var(--text)' }}>{row.name}</span>
                    <span>{row.cat}</span>
                    <div className="score-bar-wrap">
                      <div className="score-bar"><div className="score-bar-fill" style={{ width:`${row.score}%` }} /></div>
                      <span className="score-num">{row.score}</span>
                    </div>
                    <span className={row.cls}>{row.badge}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
