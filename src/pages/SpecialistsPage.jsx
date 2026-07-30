import HeroBanner from '../components/HeroBanner'
import SectionTitle from '../components/SectionTitle'
import { destinationText, specialists } from '../data/siteContent'

export default function SpecialistsPage() {
  return (
    <main className="page-shell flat-shell">
      <section className="section-shell reveal overflow-hidden bg-transparent">
        <HeroBanner
          image="/images/ijmc/specialist-fatima.jpg"
          alt="Dr. Fatima Anjam"
          eyebrow="Our Specialists"
          title="Specialist Team Dedicated to Natural, Lasting Results"
          subtitle="Experienced doctors, advanced methods, and patient-first planning for every case."
          heightClass="h-[280px] md:h-[380px]"
        />
      </section>

      <section className="section-shell reveal overflow-hidden bg-transparent">
        <div className="surface-panel rounded-[0.85rem] p-6 lg:p-8">
          <SectionTitle
            eyebrow="Our Specialists"
            title="Your Destination for Beauty, Health & Healing"
            text={destinationText}
          />

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {specialists.map((doctor) => (
              <article key={doctor.name} className="interactive-lift rounded-[0.85rem] border border-[#d8ddcd] bg-white p-4">
                <img src={doctor.image} alt={doctor.name} className="h-72 w-full rounded-[0.65rem] object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02]" />
                <h2 className="mt-4 font-heading text-2xl text-[#20241d]">{doctor.name}</h2>
                <p className="text-sm font-medium text-[#5d634a]">{doctor.focus}</p>
                <ul className="mt-3 grid gap-2 text-sm text-slate-600">
                  {doctor.treatments.map((item) => (
                    <li key={item} className="rounded-[0.65rem] border border-[#dfe3d4] bg-[#f7f8f3] px-3 py-2">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
