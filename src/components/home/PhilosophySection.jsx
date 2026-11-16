import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import BrandIcon from '../BrandIcon'

const philosophyItems = [
  { key: 'why.1', icon: 'plan' },
  { key: 'why.2', icon: 'dentistry' },
  { key: 'why.3', icon: 'scan' },
]

export default function PhilosophySection() {
  const { t } = useLanguage()

  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-[#F7F3ED]">
      <div className="mb-8 flex flex-col gap-5 sm:mb-10 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow-pill bg-white">{t('why.eyebrow')}</p>
          <h2 className="section-heading mt-5 max-w-3xl">
            {t('why.title')}
          </h2>
        </div>
        <div className="max-w-md lg:pb-2">
          <p className="section-lead">
            {t('why.text')}
          </p>
        </div>
      </div>

      <div className="scroll-stagger grid gap-4 md:grid-cols-3">
        {philosophyItems.map((item) => (
          <article key={item.key} className="philosophy-point stagger-item interactive-lift flex flex-col justify-between border border-[#E2DBD0] bg-white p-5 sm:p-8 lg:min-h-[340px] lg:p-9">
            <div>
              <span className="mb-4 inline-flex h-12 w-12 sm:mb-6 sm:h-14 sm:w-14 items-center justify-center bg-[#EFE9DF] text-[#5E6349]" aria-hidden="true">
                <BrandIcon name={item.icon} className="h-8 w-8" />
              </span>
              <h3 className="font-heading text-2xl leading-[1.15] text-[#241F1B]">{t(`${item.key}.title`)}</h3>
              <p className="mt-3 text-base leading-relaxed text-[#4D4742] sm:mt-4 sm:text-[1.05rem]">{t(`${item.key}.text`)}</p>
            </div>
            <Link
              to="/services"
              className="mt-4 inline-flex py-2 brand-label sm:mt-8 text-[#5E6349] transition-colors hover:text-[#241F1B]"
            >
              {t('cta.knowMore')} <span className="dir-arrow ms-2">&rarr;</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
