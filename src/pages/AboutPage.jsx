import HeroBanner from '../components/HeroBanner'
import SectionTitle from '../components/SectionTitle'
import { achievements } from '../data/siteContent'

export default function AboutPage() {
  return (
    <main className="page-shell flat-shell">
      <section className="section-shell reveal overflow-hidden bg-transparent">
        <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="surface-panel rounded-[0.85rem] p-6 lg:p-8">
            <SectionTitle
              eyebrow="Meet Dr. Fatima Anjam"
              title="Your Journey to a Healthier, More Radiant You Starts Here"
              text="Our clinic offers evaluation and treatment for patients of all ages who are candidates for dental, aesthetic, or reconstructive care with excellence, safety, and personalized attention."
            />
            <p className="text-base leading-relaxed text-slate-600">
              Whether you seek minimally invasive facial rejuvenation, advanced dental care,
              or restorative procedures, our team is dedicated to delivering high quality
              outcomes tailored to your individual needs.
            </p>
          </div>
          <HeroBanner
            image="/images/ijmc/ai-consultation-scene.png"
            alt="Dr. Fatima Anjam"
            eyebrow="About IJMC"
            title="Trusted Specialists, Personalized Care"
            subtitle="A complete destination for dental, aesthetic, and wellness treatments."
          />
        </div>
      </section>

      <section className="section-shell reveal overflow-hidden bg-transparent">
        <div className="surface-panel rounded-[0.85rem] p-6 lg:p-8">
          <SectionTitle
            eyebrow="What Have We Achieved"
            title="Results Built on Experience and Trust"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map((item) => (
              <article key={item.label} className="interactive-lift rounded-[0.85rem] border border-[#d8ddcd] bg-white p-5">
                <img src={item.image} alt={item.label} className="h-14 w-14 object-contain" />
                <p className="mt-4 font-heading text-5xl text-[#20241d]">{item.value}</p>
                <p className="text-xs uppercase tracking-[0.14em] text-slate-500">{item.label}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
