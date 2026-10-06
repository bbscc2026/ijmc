import { Link } from 'react-router-dom'
import HeroBanner from '../components/HeroBanner'
import SectionTitle from '../components/SectionTitle'
import ContactCtaSection from '../components/home/ContactCtaSection'
import { useLanguage } from '../i18n/LanguageContext'
import useContent from '../i18n/useContent'
import usePageTitle from '../hooks/usePageTitle'

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function AboutPage() {
  const { t } = useLanguage()
  const { aboutContent, achievements, clinicTour, specialists } = useContent()
  usePageTitle(t('page.about'))
  return (
    <main className="page-shell flat-shell">
      <section className="section-shell reveal overflow-hidden bg-transparent">
        <HeroBanner
          image="/images/ijmc/clinic-reception.webp"
          breadcrumbs={[{ label: t('nav.about') }]}
          eyebrow={t('aboutPage.eyebrow')}
          title={t('aboutPage.title')}
          subtitle={t('aboutPage.subtitle')}
          heightClass="h-[300px] md:h-[400px]"
        />
      </section>

      {/* Story */}
      <section className="section-shell reveal overflow-hidden bg-transparent">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
          <article className="surface-panel rounded-[0.85rem] p-6 sm:p-8 lg:p-10">
            <SectionTitle eyebrow={t('aboutPage.story')} title={t('aboutPage.storyTitle')} />
            <div className="grid gap-4">
              {aboutContent.history.map((paragraph) => (
                <p key={paragraph} className="section-lead">{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 grid gap-4 border-t border-[#dfe3d4] pt-6 sm:grid-cols-2">
              {aboutContent.milestones.map((milestone) => (
                <div key={milestone.year}>
                  <p className="font-heading text-4xl text-[#5d634a]">{milestone.year}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{milestone.text}</p>
                </div>
              ))}
            </div>
          </article>
          <div className="relative min-h-[360px] overflow-hidden rounded-[0.85rem]">
            <img src="/images/ijmc/about-dental-care.webp" alt={t('aboutPage.storyTitle')} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-x-4 bottom-4 rounded-[0.85rem] bg-white/92 p-5 backdrop-blur sm:inset-x-6 sm:bottom-6">
              <div className="flex -space-x-3">
                {specialists.slice(0, 4).map((doctor) => (
                  <img key={doctor.slug} src={doctor.image} alt={doctor.name} className="h-11 w-11 rounded-full border-2 border-white object-cover object-top" />
                ))}
              </div>
              <p className="mt-3 text-sm font-medium leading-relaxed text-[#20241d]">
                {t('aboutPage.oneTeam')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-shell reveal overflow-hidden bg-transparent">
        <div className="grid gap-4 md:grid-cols-2">
          <article className="brand-panel rounded-[0.85rem] p-6 text-white sm:p-8 lg:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-white/70">{t('aboutPage.mission')}</p>
            <h2 className="mt-3 font-heading text-3xl leading-tight">{t('aboutPage.missionTitle')}</h2>
            <p className="mt-5 text-[1rem] leading-relaxed text-white/85">{aboutContent.mission}</p>
          </article>
          <article className="surface-panel rounded-[0.85rem] p-6 sm:p-8 lg:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">{t('aboutPage.vision')}</p>
            <h2 className="mt-3 font-heading text-3xl leading-tight text-[#20241d]">{t('aboutPage.visionTitle')}</h2>
            <p className="section-lead mt-5">{aboutContent.vision}</p>
          </article>
        </div>
      </section>

      {/* Achievements */}
      <section className="section-shell reveal overflow-hidden bg-transparent">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {achievements.map((item) => (
            <article key={item.value} className="achievement-counter rounded-[0.85rem] border border-[#d8ddcd] bg-white p-5 sm:p-6">
              <p className="font-heading text-4xl text-[#5d634a] md:text-5xl">{item.value}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.14em] text-slate-500">{item.label}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Advantages */}
      <section className="section-shell reveal overflow-hidden bg-transparent">
        <div className="surface-panel rounded-[0.85rem] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle eyebrow={t('aboutPage.advantages')} title={t('aboutPage.advantagesTitle')} />
            <Link to="/specialists" className="btn-secondary mb-8 inline-flex w-fit">
              {t('cta.meetSpecialists')}
            </Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {aboutContent.advantages.map((item) => (
              <li key={item} className="flex items-center gap-3 rounded-[0.65rem] border border-[#dfe3d4] bg-[#f7f8f3] px-4 py-3 text-[0.95rem] font-medium text-[#20241d]">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#5d634a] text-white">
                  <CheckIcon />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Clinic tour */}
      <section className="section-shell reveal overflow-hidden bg-transparent">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle eyebrow={t('aboutPage.amenities')} title={t('aboutPage.amenitiesTitle')} text={t('aboutPage.amenitiesText')} />
          <Link to="/gallery" className="btn-secondary mb-8 inline-flex w-fit">
            {t('cta.viewGallery')}
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {clinicTour.slice(0, 5).map((item, index) => (
            <figure key={item.image} className={`group relative overflow-hidden rounded-[0.85rem] ${index === 0 ? 'col-span-2 lg:row-span-2' : ''}`}>
              <img src={item.image} alt={item.label} loading="lazy" className="h-full min-h-[180px] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <figcaption className="absolute bottom-0 start-0 p-4 text-sm font-semibold text-white">{item.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <ContactCtaSection />
    </main>
  )
}
