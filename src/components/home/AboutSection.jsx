import { useLanguage } from '../../i18n/LanguageContext'

const treatmentList = [
  { key: 'about.focus1', no: '01' },
  { key: 'about.focus2', no: '02' },
  { key: 'about.focus3', no: '03' },
  { key: 'about.focus4', no: '04' },
]

const clinicGallery = [
  { image: '/images/ijmc/clinic-dental-room.webp', key: 'about.gallery1' },
  { image: '/images/ijmc/clinic-lounge.webp', key: 'about.gallery2' },
  { image: '/images/ijmc/clinic-spa-room.webp', key: 'about.gallery3' },
]

export default function AboutSection() {
  const { t } = useLanguage()

  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-transparent">
      <div className="mb-8 flex flex-col items-start justify-between gap-5 sm:mb-10 lg:mb-12 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <p className="eyebrow-pill">{t('about.eyebrow')}</p>
          <h2 className="section-heading mt-5">
            {t('about.title')}
          </h2>
        </div>
        <div className="max-w-sm lg:pb-2">
          <p className="section-lead">
            {t('about.text')}
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[0.28fr_0.44fr_0.28fr]">
        <article className="brand-panel interactive-lift flex flex-col justify-between rounded-[0.85rem] p-6 text-white sm:p-8 lg:min-h-[500px]">
          <div>
            <h3 className="font-heading text-3xl sm:text-4xl">{t('about.focusTitle')}</h3>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-white/78">
              {t('about.focusText')}
            </p>
          </div>
          <div className="mt-8 grid gap-1 sm:mt-12">
            {treatmentList.map((item) => (
              <div key={item.no} className="flex items-center justify-between border-t border-white/22 py-3 sm:py-4">
                <span className="text-base font-medium tracking-wide sm:text-lg">{t(item.key)}</span>
                <span className="text-sm font-light text-white/58">{item.no}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="interactive-lift group relative hidden overflow-hidden rounded-[0.85rem] md:block md:min-h-[500px]">
          <img
            src="/images/ijmc/clinic-green-wall.webp"
            alt={t('about.gallery2')}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-[#20241d]/10 transition-colors group-hover:bg-transparent" />
        </article>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:col-span-2 lg:col-span-1 lg:flex lg:flex-col">
          <article className="surface-panel interactive-lift flex flex-1 flex-col justify-center rounded-[0.85rem] p-4 sm:p-8">
            <span className="mb-4 w-fit rounded-full bg-[#f1f3ea] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#5d634a] shadow-sm">
              {t('about.country')}
            </span>
            <h3 className="font-heading text-2xl text-[#20241d] sm:text-4xl">{t('about.city')}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:mt-3 sm:text-[1.05rem]">
              {t('about.area')}
            </p>
          </article>

          <article className="surface-panel interactive-lift flex flex-1 flex-col justify-center rounded-[0.85rem] p-4 sm:p-8">
            <div className="flex -space-x-3">
              <img src="/images/ijmc/doctor-haneen.webp" alt="" className="h-10 w-10 rounded-full border-2 border-white object-cover object-top sm:h-14 sm:w-14" />
              <img src="/images/ijmc/doctor-rawan.webp" alt="" className="h-10 w-10 rounded-full border-2 border-white object-cover object-top sm:h-14 sm:w-14" />
              <img src="/images/ijmc/doctor-raghad.webp" alt="" className="h-10 w-10 rounded-full border-2 border-white object-cover object-top sm:h-14 sm:w-14" />
            </div>
            <p className="mt-3 text-sm font-medium leading-relaxed text-[#20241d] sm:mt-6 sm:text-lg">
              {t('about.team')}
            </p>
          </article>
        </div>
      </div>

      <div className="scroll-stagger mt-4 grid grid-cols-3 gap-2 sm:mt-8 sm:gap-4">
        {clinicGallery.map((item) => (
          <article
            key={item.key}
            className="group interactive-lift relative overflow-hidden rounded-[0.85rem]"
          >
            <img
              src={item.image}
              alt={t(item.key)}
              className="h-28 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-56"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/20 to-transparent" />
            <p className="absolute bottom-0 start-0 z-10 px-2 pb-2 text-[0.7rem] font-semibold leading-tight text-white sm:px-4 sm:pb-4 sm:text-sm sm:tracking-wide">{t(item.key)}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
