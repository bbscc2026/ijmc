import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import useContent from '../../i18n/useContent'

const featuredSlugs = ['dentistry', 'cosmetology-skin-care', 'laser', 'cupping']

export default function ServicesSection() {
  const { t } = useLanguage()
  const { departments } = useContent()
  const featuredServices = featuredSlugs.map((slug) => departments.find((department) => department.slug === slug)).filter(Boolean)

  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-transparent">
      <div className="scroll-stagger grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <article className="stagger-item surface-panel flex flex-col justify-between col-span-2 rounded-[0.85rem] p-6 sm:p-8 lg:min-h-[320px]">
          <div>
            <p className="eyebrow-pill">{t('services.eyebrow')}</p>
            <h2 className="section-heading mt-5">{t('services.title')}</h2>
            <p className="section-lead mt-5 max-w-xl">
              {t('services.text')}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2 sm:mt-8">
            {departments.map((department) => (
              <Link key={department.slug} to={`/services/${department.slug}`} className="chip-link text-sm font-medium">
                {department.name}
              </Link>
            ))}
          </div>
        </article>

        {featuredServices.map((group, index) => {
          return (
              <Link
                key={group.slug}
                to={`/services/${group.slug}`}
                className="brand-panel stagger-item group interactive-lift relative flex flex-col overflow-hidden rounded-[0.85rem] p-4 text-white sm:p-8 lg:min-h-[320px]"
              >
                <p className="relative text-xl font-light text-white/62 sm:text-3xl transition-colors duration-500 group-hover:text-white">{String(index + 1).padStart(2, '0')}</p>
                <h3 className="relative mt-6 font-heading text-lg leading-[1.15] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 sm:mt-16 sm:text-3xl">{group.name}</h3>
                <p className="relative mt-5 hidden max-w-xs text-[0.98rem] sm:block leading-relaxed text-white/78 transition-colors duration-500 group-hover:text-white">
                  {group.summary}
                </p>
                <span className="relative mt-auto inline-flex items-center gap-2 pt-4 text-[0.7rem] sm:pt-6 sm:text-xs font-bold uppercase tracking-[0.15em] text-white/80 transition-colors group-hover:text-white">
                  {t('cta.learnMore')} <span className="dir-arrow" aria-hidden="true">&rarr;</span>
                </span>
              </Link>
          )
        })}

        <article className="stagger-item group interactive-lift relative col-span-2 min-h-[200px] overflow-hidden rounded-[0.85rem] sm:min-h-[300px]">
          <img
            src="/images/ijmc/clinic-cosmetic-room.webp"
            alt={t('about.gallery3')}
            className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(32,36,29,0.52),rgba(93,99,74,0.18)_48%,transparent)] transition-opacity duration-700 group-hover:opacity-95" />
          <Link
            to="/services"
            className="absolute bottom-5 start-5 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#343827] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:bg-[#f1f3ea] sm:bottom-7 sm:start-7"
          >
            {t('cta.viewAllServices')} <span className="dir-arrow" aria-hidden="true">&rarr;</span>
          </Link>
        </article>
      </div>

    </section>
  )
}
