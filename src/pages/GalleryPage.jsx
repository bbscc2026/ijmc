import { useEffect, useState } from 'react'
import HeroBanner from '../components/HeroBanner'
import SectionTitle from '../components/SectionTitle'
import ContactCtaSection from '../components/home/ContactCtaSection'
import { useLanguage } from '../i18n/LanguageContext'
import useContent from '../i18n/useContent'
import usePageTitle from '../hooks/usePageTitle'

const tabs = [
  { key: 'all', labelKey: 'results.all' },
  { key: 'dental', labelKey: 'results.dental' },
  { key: 'cosmetic', labelKey: 'results.cosmetic' },
]

export default function GalleryPage() {
  const { t } = useLanguage()
  const { beforeAfterGallery, clinicTour } = useContent()
  usePageTitle(t('page.gallery'))
  const [activeTab, setActiveTab] = useState('all')
  const [lightbox, setLightbox] = useState(null)

  const results =
    activeTab === 'all' ? [...beforeAfterGallery.dental, ...beforeAfterGallery.cosmetic] : beforeAfterGallery[activeTab]

  useEffect(() => {
    if (!lightbox) return undefined
    const onKey = (event) => event.key === 'Escape' && setLightbox(null)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox])

  return (
    <main className="page-shell flat-shell">
      <section className="section-shell reveal overflow-hidden bg-transparent">
        <HeroBanner
          image="/images/ijmc/clinic-green-wall.webp"
          breadcrumbs={[{ label: t('nav.gallery') }]}
          eyebrow={t('galleryPage.eyebrow')}
          title={t('galleryPage.title')}
          subtitle={t('galleryPage.subtitle')}
          heightClass="h-[300px] md:h-[400px]"
        />
      </section>

      <section className="section-shell reveal overflow-hidden bg-transparent">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle eyebrow={t('results.eyebrow')} title={t('results.treatmentResults')} />
          <div role="tablist" aria-label={t('galleryPage.filter')} className="mb-6 grid w-full grid-cols-3 gap-1 rounded-xl border border-[#dfe3d4] bg-[#f5f6f1] p-1 text-xs font-semibold sm:mb-8 sm:inline-flex sm:w-fit sm:text-sm">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={
                  activeTab === tab.key
                    ? 'rounded-lg bg-[#5d634a] px-2 py-2.5 text-white shadow-[0_12px_28px_-20px_rgba(93,99,74,0.9)] sm:px-4 sm:py-2'
                    : 'rounded-lg px-2 py-2.5 text-slate-600 transition hover:bg-white hover:text-[#5d634a] sm:px-4 sm:py-2'
                }
              >
                {t(tab.labelKey)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {results.map((item) => (
            <button
              key={item.image}
              type="button"
              onClick={() => setLightbox(item)}
              className="group interactive-lift overflow-hidden rounded-[0.85rem] border border-[#d8ddcd] bg-white"
              aria-label={t('results.open', { label: item.label })}
            >
              <img src={item.image} alt={item.label} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            </button>
          ))}
        </div>
        <p className="mt-5 text-sm text-slate-500">{t('results.disclaimer')}</p>
      </section>

      <section className="section-shell reveal overflow-hidden bg-transparent">
        <SectionTitle eyebrow={t('galleryPage.tour')} title={t('galleryPage.tourTitle')} text={t('galleryPage.tourText')} />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {clinicTour.map((item) => (
            <button
              key={item.image}
              type="button"
              onClick={() => setLightbox(item)}
              className="group relative overflow-hidden rounded-[0.85rem] text-start"
              aria-label={t('results.open', { label: item.label })}
            >
              <img src={item.image} alt={item.label} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <span className="absolute bottom-0 start-0 p-4 text-sm font-semibold text-white">{item.label}</span>
            </button>
          ))}
        </div>
      </section>

      <ContactCtaSection />

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.label}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#20241d]/85 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            aria-label={t('galleryPage.close')}
            className="absolute end-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#343827]"
            onClick={() => setLightbox(null)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <img
            src={lightbox.image}
            alt={lightbox.label}
            className="max-h-[88vh] max-w-full rounded-[0.85rem] object-contain shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </main>
  )
}
