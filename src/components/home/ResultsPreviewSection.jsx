import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import useContent from '../../i18n/useContent'

export default function ResultsPreviewSection() {
  const { t } = useLanguage()
  const { beforeAfterGallery } = useContent()
  const preview = [
    beforeAfterGallery.dental[0],
    beforeAfterGallery.dental[3],
    beforeAfterGallery.cosmetic[2],
    beforeAfterGallery.cosmetic[4],
  ]

  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-transparent">
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow-pill">{t('results.eyebrow')}</p>
          <h2 className="section-heading mt-5">{t('results.title')}</h2>
          <p className="section-lead mt-4">{t('results.text')}</p>
        </div>
        <Link to="/gallery" className="btn-primary inline-flex w-fit shrink-0">
          {t('cta.viewAllResults')}
        </Link>
      </div>

      <div className="scroll-stagger grid grid-cols-2 gap-4 lg:grid-cols-4">
        {preview.map((item) => (
          <Link
            key={item.image}
            to="/gallery"
            className="stagger-item group interactive-lift overflow-hidden rounded-[0.85rem] border border-[#d8ddcd] bg-white"
          >
            <img
              src={item.image}
              alt={item.label}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </Link>
        ))}
      </div>
      <p className="mt-4 text-sm text-slate-500">{t('results.disclaimer')}</p>
    </section>
  )
}
