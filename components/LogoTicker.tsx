'use client';

const logos = ['Goldman Sachs','Deloitte','Accenture','Johnson & Johnson','Siemens','KPMG','Barclays','Pfizer','Toyota','Telefónica','Mercedes','PwC'];

export default function LogoTicker() {
  const doubled = [...logos, ...logos];
  return (
    <div style={{ background:'var(--bg2)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }} className="py-10 overflow-hidden">
      <p className="text-center text-[12px] uppercase tracking-widest mb-7" style={{ color:'var(--text3)' }}>
        Trusted by teams navigating the AI economy
      </p>
      <div className="relative overflow-hidden">
        {/* Fades */}
        <div className="absolute top-0 left-0 w-28 h-full z-10 pointer-events-none" style={{ background:'linear-gradient(90deg, var(--bg2) 0%, transparent 100%)' }} />
        <div className="absolute top-0 right-0 w-28 h-full z-10 pointer-events-none" style={{ background:'linear-gradient(270deg, var(--bg2) 0%, transparent 100%)' }} />
        {/* Track */}
        <div className="flex w-max animate-ticker hover:[animation-play-state:paused]">
          {doubled.map((name, i) => (
            <span key={i} className="px-11 font-head font-semibold text-[15px] whitespace-nowrap transition-colors duration-200 cursor-default"
              style={{ color:'var(--text3)', letterSpacing:'-0.01em' }}>
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
