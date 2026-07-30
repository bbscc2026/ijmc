import HeroBanner from '../components/HeroBanner'
import SectionTitle from '../components/SectionTitle'
import { serviceGroups, servicesIntro } from '../data/siteContent'

export default function ServicesPage() {
  return (
    <main className="page-shell flat-shell">
      <section className="section-shell reveal overflow-hidden bg-transparent">
        <HeroBanner
          image="/images/ijmc/ai-treatment-suite.png"
          alt="IJMC services"
          eyebrow="Our Services"
          title="What We Offer"
          subtitle={servicesIntro}
          heightClass="h-[280px] md:h-[380px]"
        />
      </section>

      <section className="section-shell reveal overflow-hidden bg-transparent">
        <div className="surface-panel rounded-[0.85rem] p-6 lg:p-8">
          <SectionTitle
            eyebrow="Our Services"
            title="What We Offer"
            text="At Ibtesama Al Jathaba Dental & Wellness Clinic, we offer comprehensive dental care alongside cupping therapy, laser treatments, and cosmetic services to support your health, beauty, and confidence."
          />
          <div className="grid gap-4 lg:grid-cols-2">
            {serviceGroups.map((service) => (
              <article
                key={service.name}
                className="interactive-lift overflow-hidden rounded-[0.85rem] border border-[#d8ddcd] bg-white shadow-[0_16px_34px_-30px_rgba(32,36,29,0.35)]"
              >
                <img src={service.image} alt={service.name} className="h-52 w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105" />
                <div className="p-6">
                  <h2 className="font-heading text-3xl text-[#20241d]">{service.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
                  <ul className="mt-4 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
                    {service.items.map((item) => (
                      <li key={item} className="rounded-[0.65rem] border border-[#dfe3d4] bg-[#f7f8f3] px-3 py-2">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
