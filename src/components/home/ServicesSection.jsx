import { Link } from 'react-router-dom'

export default function ServicesSection({ serviceGroups }) {
  const featuredServices = serviceGroups.slice(0, 4)

  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-[#f2f2f2]">
      <div className="scroll-stagger grid gap-4 lg:grid-cols-4">
        <article className="stagger-item group rounded-[1.1rem] bg-[#f3f3f4] p-6 transform-gpu transition-[transform,box-shadow,background-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:bg-white hover:shadow-[0_28px_56px_-34px_rgba(15,23,42,0.3)] lg:col-span-2 lg:min-h-[320px]">
          <p className="text-sm uppercase tracking-[0.12em] text-slate-500">Our Offers</p>
          <h2 className="mt-3 font-heading text-4xl leading-[0.98] text-slate-800 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 sm:text-5xl">WHAT WE DO</h2>
          <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-slate-600 transition-colors duration-500 group-hover:text-slate-700">
            Our team provides personalized care. From cleanings to advanced cosmetic procedures.
            Contact us!
          </p>
        </article>

        {featuredServices.map((group, index) => {
          return (
              <article
                key={group.name}
                className="stagger-item group relative overflow-hidden rounded-[0.85rem] bg-[#37465c] p-6 text-white transform-gpu transition-[transform,box-shadow,background-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_28px_52px_-30px_rgba(15,23,42,0.58)] sm:p-8 lg:min-h-[320px]"
              >
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.02)_35%,rgba(255,255,255,0)_65%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <p className="relative text-4xl font-light text-slate-300 transition-colors duration-500 group-hover:text-white">/{index + 1}</p>
                <h3 className="relative mt-12 font-heading text-2xl leading-[1.08] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 sm:mt-16 sm:text-3xl lg:mt-28">{group.name}</h3>
                <p className="relative mt-5 max-w-xs text-[1.05rem] leading-relaxed text-slate-200 transition-colors duration-500 group-hover:text-white">
                  {group.description}
                </p>
              </article>
          )
        })}

        <article className="stagger-item group relative min-h-[260px] overflow-hidden rounded-[0.85rem] transform-gpu transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_28px_56px_-32px_rgba(15,23,42,0.42)] sm:min-h-[300px] lg:col-span-2 lg:min-h-[300px]">
          <img
            src="/images/ijmc/service-dentistry.webp"
            alt="Smile care services"
            className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,23,42,0.4),rgba(15,23,42,0.06)_45%,transparent)] transition-opacity duration-700 group-hover:opacity-95" />
          <Link
            to="/services"
            className="absolute bottom-5 left-5 inline-flex rounded-full bg-[#2f3133] px-5 py-3 text-base font-semibold text-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:bg-[#1f2122] sm:bottom-7 sm:left-7 sm:px-7 sm:text-xl"
          >
            VIEW SERVICES
          </Link>
        </article>
      </div>

    </section>
  )
}
