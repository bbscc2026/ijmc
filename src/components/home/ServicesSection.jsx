import SectionTitle from '../SectionTitle'

export default function ServicesSection({ serviceGroups }) {
  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-[linear-gradient(150deg,#fffdf9_0%,#fbf7f0_62%,#f6eee3_100%)]">
      <SectionTitle
        eyebrow="Our Services"
        title="What We Offer"
        text="All these services are rendered to enable patients enjoy a healthy life style where they feel no hesitation in displaying their beautiful smile."
      />
      <div className="scroll-stagger grid gap-5 md:grid-cols-2">
        {serviceGroups.map((group) => (
          <article
            key={group.name}
            className="stagger-item group overflow-hidden rounded-[1.75rem] border border-[#e4d8c8] bg-white shadow-[0_20px_42px_-34px_rgba(42,31,19,0.35)] transition duration-300 hover:-translate-y-1 hover:border-[#8a6b4c]/40 hover:shadow-[0_28px_52px_-32px_rgba(65,46,29,0.4)]"
          >
            <div className="relative overflow-hidden">
              <img src={group.image} alt={group.name} className="parallax-image h-48 w-full scale-110 object-cover transition duration-500 group-hover:scale-[1.14]" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/58 via-slate-900/10 to-transparent" />
              <p className="absolute left-4 top-4 rounded-full border border-white/45 bg-white/88 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8a6b4c] backdrop-blur">
                Specialized Care
              </p>
            </div>
            <div className="p-5">
              <h3 className="font-heading text-2xl text-slate-900">{group.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{group.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.slice(0, 3).map((item) => (
                  <span key={`${group.name}-${item}`} className="rounded-full border border-[#e9dfd1] bg-[#fcfaf6] px-3 py-1 text-xs font-semibold text-slate-600">
                    {item}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm font-semibold text-[#8a6b4c]">Explore Treatment →</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
