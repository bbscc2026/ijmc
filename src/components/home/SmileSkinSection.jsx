import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import useContent from '../../i18n/useContent'
import BrandIcon from '../BrandIcon'

// Two care areas side by side. Brand rule: photo on top, words on the plain panel below it.
const areas = [
  {
    key: 'care.dental',
    icon: 'dentistry',
    image: '/images/ijmc/photos/dental-exam.webp',
    position: '50% 40%',
    slugs: ['dentistry', 'orthodontics', 'veneers', 'childrens-teeth'],
  },
  {
    key: 'care.skin',
    icon: 'skinCare',
    image: '/images/ijmc/photos/skin-rf-treatment.webp',
    position: '50% 30%',
    slugs: ['cosmetology-skin-care', 'dermatology', 'laser'],
  },
]

export default function SmileSkinSection() {
  const { t } = useLanguage()
  const { getDepartment } = useContent()

  return (
    <section className="section-shell reveal scroll-reveal">
      <div className="mb-8 flex flex-col gap-5 sm:mb-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow-pill">{t('care.eyebrow')}</p>
          <h2 className="section-heading mt-5 max-w-2xl">{t('care.title')}</h2>
        </div>
        <p className="section-lead max-w-md lg:pb-2">{t('care.text')}</p>
      </div>

      <div className="scroll-stagger grid gap-4 md:grid-cols-2 md:gap-6">
        {areas.map((area) => (
          <article key={area.key} className="stagger-item group flex flex-col border border-[#E2DBD0] bg-white">
            <div className="aspect-[4/3] overflow-hidden bg-[#EFE9DF] sm:aspect-[16/10]">
              <img
                src={area.image}
                alt={t(`${area.key}.alt`)}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                style={{ objectPosition: area.position }}
              />
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <BrandIcon name={area.icon} className="h-9 w-9 text-[#5E6349]" />
              <h3 className="mt-4 font-heading text-2xl text-[#241F1B] sm:text-[1.75rem]">{t(`${area.key}.title`)}</h3>
              <p className="mt-3 max-w-md text-[0.98rem] leading-relaxed text-[#4D4742]">{t(`${area.key}.text`)}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {area.slugs.map((slug) => (
                  <Link key={slug} to={`/services/${slug}`} className="chip-link text-sm font-medium">
                    {getDepartment(slug)?.name}
                  </Link>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
