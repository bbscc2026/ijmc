import SectionTitle from '../SectionTitle'

export default function ServicesSection({ serviceGroups }) {
  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-[linear-gradient(160deg,#ffffff_0%,#f8fbff_55%,#f4f8fc_100%)]">
      <SectionTitle
        eyebrow="Our Services"
        title="What We Offer"
        text="All these services are rendered to enable patients enjoy a healthy life style where they feel no hesitation in displaying their beautiful smile."
      />
      <div className="scroll-stagger grid gap-5 md:grid-cols-2">
        {serviceGroups.map((group) => (
          <article
            key={group.name}
            className="stagger-item group overflow-hidden rounded-[1.6rem] border border-slate-200 bg-white shadow-[0_18px_40px_-34px_rgba(15,23,42,0.45)] transition duration-300 hover:-translate-y-1 hover:border-[#1e3a5f]/35 hover:shadow-[0_26px_50px_-32px_rgba(30,58,95,0.45)]"
          >
            <div className="relative overflow-hidden">
              <img src={group.image} alt={group.name} className="parallax-image h-48 w-full scale-110 object-cover transition duration-500 group-hover:scale-[1.14]" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-slate-900/10 to-transparent" />
              <p className="absolute left-4 top-4 rounded-full border border-white/45 bg-white/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1e3a5f] backdrop-blur">
                Specialized Care
              </p>
            </div>
            <div className="p-5">
              <h3 className="font-heading text-2xl text-slate-900">{group.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{group.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.slice(0, 3).map((item) => (
                  <span key={`${group.name}-${item}`} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
                    {item}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm font-semibold text-[#1e3a5f]">Explore Treatment →</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
