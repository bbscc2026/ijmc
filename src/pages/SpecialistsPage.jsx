import HeroBanner from '../components/HeroBanner'
import SectionTitle from '../components/SectionTitle'
import { destinationText, specialists } from '../data/siteContent'

export default function SpecialistsPage() {
  return (
    <main className="page-shell flat-shell">
      <section className="section-shell reveal overflow-hidden bg-[#f2f2f2]">
        <HeroBanner
          image="/images/ijmc/specialist-fatima.jpg"
          alt="Dr. Fatima Anjam"
          eyebrow="Our Specialists"
          title="Specialist Team Dedicated to Natural, Lasting Results"
          subtitle="Experienced doctors, advanced methods, and patient-first planning for every case."
          heightClass="h-[280px] md:h-[380px]"
        />
      </section>

      <section className="section-shell reveal overflow-hidden bg-[#f2f2f2]">
        <div className="rounded-[0.85rem] bg-[#e8e9eb] p-6 lg:p-8">
          <SectionTitle
            eyebrow="Our Specialists"
            title="Your Destination for Beauty, Health & Healing"
            text={destinationText}
          />

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {specialists.map((doctor) => (
              <article key={doctor.name} className="rounded-[0.85rem] border border-slate-100 bg-white p-4">
                <img src={doctor.image} alt={doctor.name} className="h-72 w-full rounded-[0.65rem] object-cover" />
                <h2 className="mt-4 font-heading text-2xl text-slate-900">{doctor.name}</h2>
                <p className="text-sm font-medium text-slate-600">{doctor.focus}</p>
                <ul className="mt-3 grid gap-2 text-sm text-slate-600">
                  {doctor.treatments.map((item) => (
                    <li key={item} className="rounded-[0.65rem] bg-slate-50 px-3 py-2">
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
