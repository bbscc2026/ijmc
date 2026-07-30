const treatmentList = [
  { name: 'Cosmetic Dentistry', no: '01' },
  { name: 'Restorative Dentistry', no: '02' },
  { name: 'Implantology', no: '03' },
  { name: 'Orthodontics', no: '04' },
]

const clinicGallery = [
  {
    image: '/images/ijmc/ai-consultation-scene.png',
    label: 'Consultation Suite',
    alt: 'Doctor and patient in consultation area',
  },
  {
    image: '/images/ijmc/ai-reception-lounge.png',
    label: 'Patient Lounge',
    alt: 'Modern clinic lounge',
  },
  {
    image: '/images/ijmc/ai-treatment-suite.png',
    label: 'Treatment Environment',
    alt: 'Advanced treatment room in clinic',
  },
]

export default function AboutSection() {
  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-transparent">
      <div className="mb-8 flex flex-col items-start justify-between gap-5 sm:mb-10 lg:mb-12 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <div className="mb-5 flex flex-wrap gap-2 sm:mb-6">
            <span className="rounded-full border border-[#d8ddcd] bg-white/70 px-5 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">
              About
            </span>
            <span className="rounded-full border border-[#d8ddcd] bg-white/70 px-5 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">
              Clinic
            </span>
          </div>
          <h2 className="font-heading text-3xl leading-[1.08] text-[#20241d] sm:text-4xl md:text-5xl lg:text-6xl">
            Comprehensive care using advanced technology & a patient-first approach.
          </h2>
        </div>
        <div className="max-w-sm lg:pb-2">
          <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
            From prevention to complex treatments, we focus on delivering results you can trust in a comfortable, welcoming environment.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[0.28fr_0.44fr_0.28fr]">
        <article className="brand-panel interactive-lift flex flex-col justify-between rounded-[0.85rem] p-6 text-white sm:p-8 lg:min-h-[500px]">
          <div>
            <h3 className="font-heading text-3xl sm:text-4xl">Our Focus</h3>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-white/78">
              Delivering specialized care across multiple disciplines for lasting smiles.
            </p>
          </div>
          <div className="mt-8 grid gap-1 sm:mt-12">
            {treatmentList.map((item) => (
              <div key={item.no} className="flex items-center justify-between border-t border-white/22 py-4">
                <span className="text-base font-medium tracking-wide sm:text-lg">{item.name}</span>
                <span className="text-sm font-light text-white/58">{item.no}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="interactive-lift group relative min-h-[320px] overflow-hidden rounded-[0.85rem] sm:min-h-[400px] md:min-h-[500px]">
          <img
            src="/images/ijmc/specialists-cover.webp"
            alt="Clinic overview"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-[#20241d]/10 transition-colors group-hover:bg-transparent" />
        </article>

        <div className="flex flex-col gap-4">
          <article className="surface-panel interactive-lift flex flex-1 flex-col justify-center rounded-[0.85rem] p-6 sm:p-8">
            <span className="mb-4 w-fit rounded-full bg-[#f1f3ea] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#5d634a] shadow-sm">
              UAE
            </span>
            <h3 className="font-heading text-3xl text-[#20241d] sm:text-4xl">Sharjah</h3>
            <p className="mt-3 text-[1.05rem] leading-relaxed text-slate-600">
              Muwaileh Commercial Industrial Zone, Emirate of Sharjah
            </p>
          </article>

          <article className="surface-panel interactive-lift flex flex-1 flex-col justify-center rounded-[0.85rem] p-6 sm:p-8">
            <div className="flex -space-x-3">
              <img src="/images/ijmc/specialist-fatima.jpg" alt="Team" className="h-14 w-14 rounded-full border-2 border-white object-cover" />
              <img src="/images/ijmc/specialist-haneen.jpg" alt="Team" className="h-14 w-14 rounded-full border-2 border-white object-cover" />
              <img src="/images/ijmc/specialist-rawan.webp" alt="Team" className="h-14 w-14 rounded-full border-2 border-white object-cover" />
            </div>
            <p className="mt-6 text-lg font-medium leading-relaxed text-[#20241d]">
              A multidisciplinary team focused on precision & lasting outcomes.
            </p>
          </article>
        </div>
      </div>

      <div className="scroll-stagger mt-8 grid gap-4 sm:grid-cols-3">
        {clinicGallery.map((item) => (
          <article
            key={item.label}
            className="group interactive-lift relative overflow-hidden rounded-[0.85rem]"
          >
            <img
              src={item.image}
              alt={item.alt}
              className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/20 to-transparent" />
            <p className="absolute bottom-0 left-0 z-10 px-4 pb-4 text-sm font-semibold tracking-wide text-white">{item.label}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
