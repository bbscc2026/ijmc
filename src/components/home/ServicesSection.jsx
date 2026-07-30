import { Link } from 'react-router-dom'

export default function ServicesSection({ serviceGroups }) {
  const featuredServices = serviceGroups.slice(0, 4)

  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-transparent">
      <div className="scroll-stagger grid gap-4 lg:grid-cols-4">
        <article className="stagger-item group surface-panel interactive-lift rounded-[0.85rem] p-6 lg:col-span-2 lg:min-h-[320px]">
          <p className="text-sm uppercase tracking-[0.12em] text-[#5d634a]">Our Offers</p>
          <h2 className="mt-3 font-heading text-4xl leading-[0.98] text-[#20241d] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 sm:text-5xl">WHAT WE DO</h2>
          <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-slate-600 transition-colors duration-500 group-hover:text-slate-700">
            Our team provides personalized care. From cleanings to advanced cosmetic procedures.
            Contact us!
          </p>
        </article>

        {featuredServices.map((group, index) => {
          return (
              <article
                key={group.name}
                className="brand-panel stagger-item group interactive-lift relative overflow-hidden rounded-[0.85rem] p-6 text-white sm:p-8 lg:min-h-[320px]"
              >
                <p className="relative text-4xl font-light text-white/62 transition-colors duration-500 group-hover:text-white">/{index + 1}</p>
                <h3 className="relative mt-12 font-heading text-2xl leading-[1.08] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 sm:mt-16 sm:text-3xl lg:mt-28">{group.name}</h3>
                <p className="relative mt-5 max-w-xs text-[1.05rem] leading-relaxed text-white/78 transition-colors duration-500 group-hover:text-white">
                  {group.description}
                </p>
              </article>
          )
        })}

        <article className="stagger-item group interactive-lift relative min-h-[260px] overflow-hidden rounded-[0.85rem] sm:min-h-[300px] lg:col-span-2 lg:min-h-[300px]">
          <img
            src="/images/ijmc/ai-treatment-suite.png"
            alt="Smile care services"
            className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(32,36,29,0.52),rgba(93,99,74,0.18)_48%,transparent)] transition-opacity duration-700 group-hover:opacity-95" />
          <Link
            to="/services"
            className="absolute bottom-5 left-5 inline-flex rounded-full bg-white px-5 py-3 text-base font-semibold text-[#343827] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:bg-[#f1f3ea] sm:bottom-7 sm:left-7 sm:px-7 sm:text-xl"
          >
            VIEW SERVICES
          </Link>
        </article>
      </div>

    </section>
  )
}
