const features = [
  { icon:'⬡', title:'Requirement Intake Engine',     desc:'Captures business problem, data environment, user persona, security needs, and success criteria in a structured workflow.' },
  { icon:'◈', title:'AI Product Knowledge Graph',    desc:'Normalized inventory of 20,000+ AI products: categories, pricing types, integrations, strengths, and constraints — always fresh.' },
  { icon:'⬕', title:'Domain Intelligence Agents',    desc:'Vertical knowledge for banking, healthcare, manufacturing, legal, and marketing — because generic recommendations miss the point.' },
  { icon:'⊞', title:'Cost & ROI Engine',             desc:'Estimates tool sprawl, expected savings, adoption effort, and break-even scenarios so finance and IT speak the same language.' },
  { icon:'☰', title:'Governance & Compliance Layer', desc:'Maps every recommendation to your compliance, approval, audit, and human-review policies — shadow AI becomes a solved problem.' },
  { icon:'◎', title:'Guided Marketplace',            desc:'Procurement flows, subscription comparison, implementation pathways, and partner referrals inside one governed purchasing experience.' },
];

export default function Features() {
  return (
    <section id="features" className="py-[100px] px-8">
      <div className="max-w-page mx-auto">
        <span className="section-label">Platform Features</span>
        <h2 className="font-head font-bold mt-0" style={{ fontSize:'clamp(32px,4vw,52px)', maxWidth:680 }}>
          Everything you need to govern<br />your AI investment
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-14">
          {features.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl px-7 pb-8 pt-7 cursor-pointer transition-all duration-200 hover:-translate-y-1"
              style={{ background:'var(--surface)', border:'1px solid var(--border)' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--accent)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
            >
              <div
                className="w-11 h-11 rounded-[10px] flex items-center justify-center text-xl mb-[18px]"
                style={{ background:'var(--accent-dim)', border:'1px solid color-mix(in srgb, var(--accent) 25%, transparent)' }}
              >
                {icon}
              </div>
              <h3 className="font-head font-semibold text-[18px] mb-2.5" style={{ color:'var(--text)' }}>{title}</h3>
              <p className="text-sm leading-relaxed" style={{ color:'var(--text3)' }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
