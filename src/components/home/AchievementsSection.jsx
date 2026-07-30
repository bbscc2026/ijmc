export default function AchievementsSection({ achievementsIntro, treatmentHighlights }) {
  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-white/70">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#5d634a]">What Have We Achieved</p>
      <h2 className="mt-2 font-heading text-3xl text-[#20241d] md:text-5xl">12+ Years. 100K Consultations. 2000+ Happy Clients.</h2>
      <p className="mt-4 max-w-4xl text-slate-600">{achievementsIntro}</p>
      <div className="marquee-shell mt-6">
        <div className="marquee-track">
          {[...treatmentHighlights, ...treatmentHighlights].map((item, index) => (
            <span key={`${item}-${index}`} className="marquee-pill">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
