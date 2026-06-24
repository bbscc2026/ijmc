import { Link } from 'react-router-dom'

export default function ServicesSection({ serviceGroups }) {
  const featuredServices = serviceGroups.slice(0, 4)

  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-[#f2f2f2]">
      <div className="scroll-stagger grid gap-4 lg:grid-cols-4">
        <article className="stagger-item rounded-[1.1rem] bg-[#f3f3f4] p-6 lg:col-span-2 lg:min-h-[320px]">
          <p className="text-sm uppercase tracking-[0.12em] text-slate-500">Our Offers</p>
          <h2 className="mt-3 font-heading text-5xl leading-[0.95] text-slate-800">WHAT WE DO</h2>
          <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-slate-600">
            Our team provides personalized care. From cleanings to advanced cosmetic procedures.
            Contact us!
          </p>
        </article>

        {featuredServices.map((group, index) => {
          return (
              <article
                key={group.name}
                className="stagger-item rounded-[0.85rem] bg-[#37465c] p-8 text-white lg:min-h-[320px]"
              >
                <p className="text-4xl font-light text-slate-300">/{index + 1}</p>
                <h3 className="mt-28 font-heading text-3xl leading-[1.05]">{group.name}</h3>
                <p className="mt-5 max-w-xs text-[1.05rem] leading-relaxed text-slate-200">
                  {group.description}
                </p>
              </article>
          )
        })}

        <article className="stagger-item relative overflow-hidden rounded-[0.85rem] lg:col-span-2 lg:min-h-[300px]">
          <img
            src="/images/ijmc/service-dentistry.webp"
            alt="Smile care services"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,23,42,0.4),rgba(15,23,42,0.06)_45%,transparent)]" />
          <Link
            to="/services"
            className="absolute bottom-7 left-7 inline-flex rounded-full bg-[#2f3133] px-7 py-3 text-xl font-semibold text-white"
          >
            VIEW SERVICES
          </Link>
        </article>
      </div>

    </section>
  )
}
