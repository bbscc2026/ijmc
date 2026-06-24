const treatmentList = [
  { name: 'Cosmetic Dentistry', no: '1' },
  { name: 'Restorative Dentistry', no: '2' },
  { name: 'Implantology', no: '3' },
  { name: 'Orthodontics', no: '4' },
]

export default function AboutSection() {
  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-[#cbc5c1]">
      <div className="flex justify-center gap-1.5">
        <span className="rounded-xl bg-[#b9aea4] px-4 py-2 text-sm font-medium text-slate-700">ABOUT</span>
        <span className="rounded-xl bg-[#b9aea4] px-4 py-2 text-sm font-medium text-slate-700">CLINIC</span>
      </div>

      <h2 className="mx-auto mt-5 max-w-5xl text-center font-heading text-3xl leading-tight text-slate-900 md:text-6xl">
        Our clinic offers comprehensive dental care using advanced technology and a patient-first
        approach. From prevention to complex treatments, we focus on delivering results you can trust.
      </h2>

      <div className="mt-8 grid gap-4 lg:grid-cols-[0.33fr_0.67fr]">
        <div className="grid gap-4">
          <article className="overflow-hidden rounded-[0.85rem]">
            <img
              src="/images/ijmc/specialists-cover.webp"
              alt="Dentist consultation"
              className="parallax-image h-[350px] w-full object-cover"
            />
          </article>

          <article className="rounded-[0.85rem] bg-[#d9d4cf] p-4">
            {treatmentList.map((item) => (
              <div key={item.no} className="flex items-center justify-between border-b border-[#a58e7f]/55 py-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#b7a79a] text-xs text-white">✚</span>
                  <p className="text-3xl text-slate-800">{item.name}</p>
                </div>
                <span className="text-3xl text-slate-700">{item.no}</span>
              </div>
            ))}
          </article>
        </div>

        <div className="grid gap-4">
          <article className="grid gap-6 rounded-[0.85rem] bg-[#d9d4cf] p-6 md:grid-cols-2">
            <div className="text-center">
              <span className="rounded-xl bg-[#b8c5d7] px-4 py-2 text-sm font-medium text-slate-700">UAE</span>
              <h3 className="mt-4 text-5xl font-semibold text-[#0f4373]">Sharjah</h3>
              <p className="mt-3 text-3xl leading-relaxed text-slate-700">
                Muwaileh Commercial Industrial Zone, Emirate of Sharjah
              </p>
            </div>
            <div className="text-center">
              <span className="rounded-xl bg-[#b8c5d7] px-4 py-2 text-sm font-medium text-slate-700">UAE</span>
              <h3 className="mt-4 text-5xl font-semibold text-[#0f4373]">Clinic</h3>
              <p className="mt-3 text-3xl leading-relaxed text-slate-700">
                Fellowship-trained specialists with patient-first care and trusted results.
              </p>
            </div>
          </article>

          <div className="grid gap-4 md:grid-cols-2">
            <article className="rounded-[0.85rem] bg-[#062748] p-6">
              <div className="mt-10 flex justify-center -space-x-3">
                <img src="/images/ijmc/specialist-fatima.jpg" alt="Specialist" className="h-16 w-16 rounded-full border-2 border-[#062748] object-cover" />
                <img src="/images/ijmc/specialist-haneen.jpg" alt="Specialist" className="h-16 w-16 rounded-full border-2 border-[#062748] object-cover" />
                <img src="/images/ijmc/specialist-rawan.webp" alt="Specialist" className="h-16 w-16 rounded-full border-2 border-[#062748] object-cover" />
              </div>
              <p className="mt-6 text-center text-3xl leading-relaxed text-slate-200">
                A multidisciplinary team focused on precision, comfort, and lasting outcomes.
              </p>
            </article>

            <article className="overflow-hidden rounded-[0.85rem]">
              <img
                src="/images/ijmc/hero-services.jpg"
                alt="Dental care technology"
                className="parallax-image h-full min-h-[220px] w-full object-cover"
              />
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
