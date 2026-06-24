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
    <section className="reveal scroll-reveal py-10 md:py-16">
      <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
        <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-100 shadow-[0_28px_58px_-40px_rgba(15,23,42,0.55)]">
          <img
            src="/images/ijmc/specialists-cover.webp"
            alt="IJ Medical Center specialists"
            className="parallax-image h-[360px] w-full scale-110 object-cover sm:h-[420px] md:h-[500px]"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/60 via-slate-900/20 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 grid gap-3 sm:grid-cols-3">
            {aboutStats.map((item) => (
              <article key={item.label} className="rounded-xl border border-white/25 bg-white/90 p-3 backdrop-blur">
                <p className="font-heading text-2xl text-slate-900">{item.value}</p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-600">{item.label}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_24px_48px_-42px_rgba(15,23,42,0.5)] sm:p-8">
          <p className="inline-flex rounded-full border border-[#1e3a5f]/20 bg-[#1e3a5f]/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#1e3a5f]">
            About Us
          </p>
          <h2 className="mt-4 font-heading text-3xl leading-tight text-slate-900 md:text-5xl">
            Your Destination for Beauty, Health and Healing
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-700">
            IJ Medical Center brings dental, aesthetic, dermatology and reconstructive care together
            under one trusted clinic in Sharjah. Our team focuses on safe procedures, advanced
            techniques and results that feel natural to every patient.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-700">
            From smile design and skin rejuvenation to wellness-focused therapies, every visit is
            guided by careful evaluation, modern equipment and personal attention.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {aboutFeatures.map((feature) => (
              <div key={feature} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">
                {feature}
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/about" className="btn-primary">Know More</Link>
            <Link to="/services" className="btn-secondary">Explore Services</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
