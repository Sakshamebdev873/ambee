const stats = [
  { num: '20K+', desc: 'AI products evaluated in our knowledge graph across 80+ categories' },
  { num: '66%',  desc: 'of remote workers already using AI — most without clear selection criteria' },
  { num: '90%',  desc: 'of security leaders use unapproved AI tools — shadow AI is a governance crisis' },
  { num: '3×',   desc: 'faster AI adoption when teams use ambee to match tools to actual workflows' },
];

export default function Stats() {
  return (
    <section style={{ background:'var(--bg2)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }} className="py-[72px] px-8">
      <div className="max-w-page mx-auto grid grid-cols-2 md:grid-cols-4" style={{ gap: 2 }}>
        {stats.map(({ num, desc }, i) => (
          <div key={num} className="px-8 py-9 text-center" style={{ borderRight: i < stats.length - 1 ? '1px solid var(--border)' : 'none' }}>
            <div className="font-head font-bold leading-none text-gradient-accent" style={{ fontSize:52, letterSpacing:'-0.04em' }}>
              {num}
            </div>
            <p className="text-sm mt-2.5 leading-snug" style={{ color:'var(--text3)' }}>{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
