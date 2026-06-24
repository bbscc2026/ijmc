import { Link } from 'react-router-dom'

const aboutStats = [
  { value: '15+', label: 'Years Experience' },
  { value: '100%', label: 'Patient Focused' },
  { value: '24/7', label: 'Care Guidance' },
]

const aboutFeatures = [
  'Fellowship-trained specialists',
  'Advanced diagnostic technology',
  'Natural-looking outcomes',
  'Personalized care plans',
]

export default function AboutSection() {
  return (
    <section className="reveal scroll-reveal">
      <div className="section-shell grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div className="relative overflow-hidden rounded-[1.9rem] border border-[#e4d9c9] bg-slate-100">
          <img
            src="/images/ijmc/specialists-cover.webp"
            alt="IJ Medical Center specialists"
            className="parallax-image h-[360px] w-full scale-110 object-cover sm:h-[430px] md:h-[520px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-slate-900/10 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 grid gap-3 sm:grid-cols-3">
            {aboutStats.map((item) => (
              <article key={item.label} className="rounded-2xl border border-white/25 bg-white/90 p-3 backdrop-blur">
                <p className="font-heading text-2xl text-slate-900">{item.value}</p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-600">{item.label}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="px-1 md:px-2">
          <p className="inline-flex rounded-full border border-[#8a6b4c]/25 bg-[#8a6b4c]/8 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#8a6b4c]">
            About Us
          </p>
          <h2 className="mt-4 font-heading text-3xl leading-tight text-slate-900 md:text-[3.2rem]">
            Your Destination for Beauty, Health and Healing
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-700 md:text-[1.04rem]">
            IJ Medical Center brings dental, aesthetic, dermatology and reconstructive care together
            under one trusted clinic in Sharjah. Our team focuses on safe procedures, advanced
            techniques and results that feel natural to every patient.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-700">
            From smile design and skin rejuvenation to wellness-focused therapies, every visit is
            guided by careful evaluation, modern equipment and personal attention.
          </p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {aboutFeatures.map((feature) => (
              <div key={feature} className="rounded-full border border-[#e8dccd] bg-[#fcfaf6] px-4 py-2.5 text-sm font-semibold text-slate-700">
                {feature}
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/about" className="btn-primary rounded-full">Know More</Link>
            <Link to="/services" className="btn-secondary rounded-full">Explore Services</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
