interface Row { name: string; bestFor: string; ecosystem: string; gov: string; score: number; }

const rows: Row[] = [
  { name:'Microsoft 365 Copilot', bestFor:'M365-native enterprises, Excel/Word automation',  ecosystem:'✓ M365 stack',     gov:'~ With setup', score:88 },
  { name:'Google Gemini',         bestFor:'Workspace-native teams, Docs/Gmail',               ecosystem:'✓ Google stack',   gov:'~ With setup', score:78 },
  { name:'ChatGPT Enterprise',    bestFor:'Cross-functional reasoning, drafting, analysis',   ecosystem:'~ Broad but thin', gov:'✓ Ent. tier',  score:74 },
  { name:'Anthropic Claude',      bestFor:'Long-context reasoning, careful writing',          ecosystem:'✗ API-first',      gov:'~ Varies',     score:82 },
  { name:'Canva AI',              bestFor:'Visual design, branded content, marketing',        ecosystem:'✓ Standalone',     gov:'✗ Limited',    score:55 },
  { name:'Gamma',                 bestFor:'Fast AI presentations, sales decks',              ecosystem:'✓ Standalone',     gov:'✗ Limited',    score:48 },
];

function cellColor(v: string) {
  if (v.startsWith('✓')) return 'var(--green)';
  if (v.startsWith('✗')) return 'var(--red)';
  return 'var(--accent)';
}

export default function CompareTable() {
  return (
    <section id="compare" className="relative py-[100px] px-8" style={{ background:'var(--bg3)' }}>
      <div className="grid-overlay-sm" />
      <div className="max-w-page mx-auto relative z-10">
        <span className="section-label">Product Landscape</span>
        <h2 className="font-head font-bold mt-0" style={{ fontSize:'clamp(32px,4vw,52px)', maxWidth:680 }}>
          Why buyers get confused —<br />and how ambee solves it
        </h2>
        <p className="text-[17px] mt-4 leading-relaxed" style={{ color:'var(--text2)', maxWidth:560 }}>
          Leading AI products are strong — but in different ways. Without a common evaluation layer, teams buy by brand instead of fit.
        </p>
        <div className="overflow-x-auto mt-12">
          <table className="w-full border-collapse" style={{ minWidth:700 }}>
            <thead>
              <tr>
                {['AI Product','Best For','Ecosystem Fit','Gov. Ready','ambee Score*'].map((h,i) => (
                  <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-widest" style={{ color: i===0 ? 'var(--text2)' : 'var(--text3)', borderBottom:'1px solid var(--border2)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(r => (
                <tr key={r.name} className="group">
                  <td className="px-5 py-3.5 text-sm font-semibold" style={{ color:'var(--accent)', borderBottom:'1px solid var(--border)' }}>{r.name}</td>
                  <td className="px-5 py-3.5 text-sm" style={{ color:'var(--text2)', borderBottom:'1px solid var(--border)' }}>{r.bestFor}</td>
                  <td className="px-5 py-3.5 text-sm" style={{ color:cellColor(r.ecosystem), borderBottom:'1px solid var(--border)' }}>{r.ecosystem}</td>
                  <td className="px-5 py-3.5 text-sm" style={{ color:cellColor(r.gov), borderBottom:'1px solid var(--border)' }}>{r.gov}</td>
                  <td className="px-5 py-3.5" style={{ borderBottom:'1px solid var(--border)' }}>
                    <div className="score-bar-wrap">
                      <div className="score-bar"><div className="score-bar-fill" style={{ width:`${r.score}%` }} /></div>
                      <span className="score-num">{r.score}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs mt-4" style={{ color:'var(--text3)' }}>
          * Illustrative workflow-fit ratings for a sample enterprise context. ambee generates scores specific to your organization.
        </p>
      </div>
    </section>
  );
}
