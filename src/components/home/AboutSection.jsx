const treatmentList = [
  { name: 'Cosmetic Dentistry', no: '01' },
  { name: 'Restorative Dentistry', no: '02' },
  { name: 'Implantology', no: '03' },
  { name: 'Orthodontics', no: '04' },
]

export default function AboutSection() {
  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-[#f2f2f2]">
      <div className="mb-12 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <div className="mb-6 flex gap-2">
            <span className="rounded-full border border-[#d2d2d2] px-5 py-2 text-xs font-bold uppercase tracking-[0.15em] text-slate-600">
              About
            </span>
            <span className="rounded-full border border-[#d2d2d2] px-5 py-2 text-xs font-bold uppercase tracking-[0.15em] text-slate-600">
              Clinic
            </span>
          </div>
          <h2 className="font-heading text-4xl leading-[1.05] text-slate-800 md:text-5xl lg:text-6xl">
            Comprehensive care using advanced technology & a patient-first approach.
          </h2>
        </div>
        <div className="max-w-sm lg:pb-2">
          <p className="text-lg leading-relaxed text-slate-600">
            From prevention to complex treatments, we focus on delivering results you can trust in a comfortable, welcoming environment.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[0.28fr_0.44fr_0.28fr]">
        <article className="flex flex-col justify-between rounded-[0.85rem] bg-[#37465c] p-8 text-white lg:min-h-[500px]">
          <div>
            <h3 className="font-heading text-4xl">Our Focus</h3>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-slate-300">
              Delivering specialized care across multiple disciplines for lasting smiles.
            </p>
          </div>
          <div className="mt-12 grid gap-1">
            {treatmentList.map((item) => (
              <div key={item.no} className="flex items-center justify-between border-t border-slate-500/50 py-4">
                <span className="text-lg font-medium tracking-wide">{item.name}</span>
                <span className="text-sm font-light text-slate-400">{item.no}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="group relative overflow-hidden rounded-[0.85rem] md:min-h-[500px]">
          <img
            src="/images/ijmc/specialists-cover.webp"
            alt="Clinic overview"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-transparent" />
        </article>

        <div className="flex flex-col gap-4">
          <article className="flex flex-1 flex-col justify-center rounded-[0.85rem] bg-[#e8e9eb] p-8">
            <span className="mb-4 w-fit rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-600 shadow-sm">
              UAE
            </span>
            <h3 className="font-heading text-4xl text-slate-800">Sharjah</h3>
            <p className="mt-3 text-[1.05rem] leading-relaxed text-slate-600">
              Muwaileh Commercial Industrial Zone, Emirate of Sharjah
            </p>
          </article>

          <article className="flex flex-1 flex-col justify-center rounded-[0.85rem] bg-[#eff1f5] p-8">
            <div className="flex -space-x-3">
              <img src="/images/ijmc/specialist-fatima.jpg" alt="Team" className="h-14 w-14 rounded-full border-2 border-[#eff1f5] object-cover" />
              <img src="/images/ijmc/specialist-haneen.jpg" alt="Team" className="h-14 w-14 rounded-full border-2 border-[#eff1f5] object-cover" />
              <img src="/images/ijmc/specialist-rawan.webp" alt="Team" className="h-14 w-14 rounded-full border-2 border-[#eff1f5] object-cover" />
            </div>
            <p className="mt-6 text-lg font-medium leading-relaxed text-slate-800">
              A multidisciplinary team focused on precision & lasting outcomes.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
