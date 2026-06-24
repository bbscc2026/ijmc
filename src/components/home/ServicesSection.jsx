import SectionTitle from '../SectionTitle'

export default function ServicesSection({ serviceGroups }) {
  return (
    <section className="section-shell reveal scroll-reveal">
      <SectionTitle
        eyebrow="Our Services"
        title="What We Offer"
        text="All these services are rendered to enable patients enjoy a healthy life style where they feel no hesitation in displaying their beautiful smile."
      />
      <div className="scroll-stagger grid gap-5 md:grid-cols-2">
        {serviceGroups.map((group) => (
          <article
            key={group.name}
            className="stagger-item overflow-hidden rounded-[1.6rem] border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
          >
            <img src={group.image} alt={group.name} className="parallax-image h-44 w-full scale-110 object-cover" />
            <div className="p-5">
              <h3 className="font-heading text-2xl text-slate-900">{group.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{group.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
