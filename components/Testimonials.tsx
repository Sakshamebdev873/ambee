const testimonials = [
  {
    title: 'From overwhelm to strategy',
    body: '"Before ambee, our AI buying process was just whoever in leadership had read the most newsletters. Now we have a framework. We stopped paying for three tools that overlapped with what we already had."',
    initials:'SR', name:'Sagar R., CTO', role:'Mid-market fintech, 600 employees',
  },
  {
    title: 'IT and Finance finally agree',
    body: '"The ROI engine gave our finance team the language they needed. For the first time, IT and Finance walked into the same meeting with the same numbers on AI spend. We got approval in one session."',
    initials:'AK', name:'Anika K., Head of IT Strategy', role:'Global manufacturing firm',
  },
  {
    title: 'Shadow AI is no longer our shadow',
    body: '"Our security audit found 14 unapproved AI tools in active use. ambee helped us build a governed catalog in under a month. Adoption actually went up because people trusted the approved options."',
    initials:'DM', name:'David M., CISO', role:'Regional healthcare network',
  },
];

export default function Testimonials() {
  return (
    <section id="customers" className="py-[100px] px-8" style={{ background:'var(--bg2)' }}>
      <div className="max-w-page mx-auto">
        <span className="section-label">Customer Stories</span>
        <h2 className="font-head font-bold mt-0" style={{ fontSize:'clamp(32px,4vw,52px)' }}>
          Teams that chose smarter
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-14">
          {testimonials.map(({ title, body, initials, name, role }) => (
            <div key={name} className="rounded-2xl p-7 flex flex-col gap-4 transition-all duration-200"
              style={{ background:'var(--surface)', border:'1px solid var(--border)' }}>
              <div className="tracking-[2px] text-sm" style={{ color:'var(--accent)' }}>★★★★★</div>
              <h3 className="font-head font-semibold text-base" style={{ color:'var(--text)' }}>{title}</h3>
              <p className="text-sm leading-[1.7] flex-1" style={{ color:'var(--text2)' }}>{body}</p>
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-[38px] h-[38px] rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                  style={{ background:'var(--surface2)', border:'1px solid var(--border2)', color:'var(--accent)' }}>
                  {initials}
                </div>
                <div>
                  <p className="text-[13px] font-semibold" style={{ color:'var(--text)' }}>{name}</p>
                  <p className="text-xs" style={{ color:'var(--text3)' }}>{role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
