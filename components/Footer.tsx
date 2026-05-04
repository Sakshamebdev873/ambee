const cols = [
  { title:'Solution',   links:['AI Recommendation','Stack Governance','Cost Optimization','Compliance Layer','AI Marketplace'] },
  { title:'Industries', links:['Banking & Finance','Healthcare','Manufacturing','Legal & Compliance','Marketing & Comms'] },
  { title:'Resources',  links:['AI Landscape Report','ROI Calculator','Case Studies','Blog','API Docs'] },
  { title:'Company',    links:['About','Careers','Partners','Security','Contact'] },
];

export default function Footer() {
  return (
    <footer className="px-8 pt-16 pb-10" style={{ background:'var(--bg)', borderTop:'1px solid var(--border)' }}>
      <div className="max-w-page mx-auto">
        {/* Top grid */}
        <div className="grid gap-12 pb-12" style={{ gridTemplateColumns:'280px repeat(4,1fr)', borderBottom:'1px solid var(--border)' }}>
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-head text-[22px] font-bold" style={{ color:'var(--text)' }}>
              <span className="w-2 h-2 rounded-full inline-block" style={{ background:'var(--accent)' }} />
              ambee<span style={{ color:'var(--accent)' }}>.</span>ai
            </div>
            <p className="text-sm mt-3 leading-relaxed" style={{ color:'var(--text3)' }}>
              Decision intelligence for the AI economy. Choose the right tools, govern their use, and optimize your AI investment — continuously.
            </p>
            <div className="flex gap-2 flex-wrap mt-5">
              <span className="chip"><span className="chip-dot" style={{ background:'#4ade80' }} />SOC 2 Type II</span>
              <span className="chip"><span className="chip-dot" style={{ background:'#60a5fa' }} />GDPR Ready</span>
            </div>
          </div>

          {/* Link columns */}
          {cols.map(({ title, links }) => (
            <div key={title}>
              <p className="text-xs font-semibold uppercase tracking-[0.1em] mb-3.5" style={{ color:'var(--text3)' }}>{title}</p>
              <ul className="flex flex-col gap-2 list-none">
                {links.map(l => (
                  <li key={l}>
                    <a href="#" className="text-[13px] transition-colors duration-200" style={{ color:'var(--text3)' }}
                      onMouseEnter={e => ((e.target as HTMLElement).style.color = 'var(--text2)')}
                      onMouseLeave={e => ((e.target as HTMLElement).style.color = 'var(--text3)')}>
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="flex items-center justify-between pt-7">
          <p className="text-[13px]" style={{ color:'var(--text3)' }}>© 2026 ambee.ai. All rights reserved.</p>
          <div className="flex gap-2">
            {[['LinkedIn','in'],['X','𝕏'],['YouTube','▶']].map(([label, icon]) => (
              <a key={label} href="#" aria-label={label}
                className="w-[34px] h-[34px] rounded-lg flex items-center justify-center text-[13px] transition-all duration-200"
                style={{ background:'var(--surface)', border:'1px solid var(--border)', color:'var(--text3)' }}
                onMouseEnter={e => { (e.currentTarget.style.color='var(--text2)'); (e.currentTarget.style.borderColor='var(--border2)'); }}
                onMouseLeave={e => { (e.currentTarget.style.color='var(--text3)'); (e.currentTarget.style.borderColor='var(--border)'); }}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
