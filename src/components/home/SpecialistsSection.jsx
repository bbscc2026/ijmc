import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Autoplay, Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import { useLanguage } from '../../i18n/LanguageContext'
import useContent from '../../i18n/useContent'

export default function SpecialistsSection() {
  const { t, lang } = useLanguage()
  const { specialists, destinationText } = useContent()
  const [activeIndex, setActiveIndex] = useState(0)
  const total = specialists.length
  const shortIntro = destinationText.split(/(?<=[.؟!])\s+/).slice(0, 2).join(' ').trim()

  if (!total) return null

  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-transparent">
      <div className="mb-8 flex items-start justify-between gap-4">
        <div className="max-w-2xl">
          <p className="eyebrow-pill">{t('team.eyebrow')}</p>
          <h2 className="section-heading mt-5">{t('team.title')}</h2>
          <p className="section-lead mt-4 line-clamp-3 max-w-xl sm:line-clamp-none">
            {shortIntro}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2 self-end sm:gap-3">
          <button
            type="button"
            aria-label={t('team.prev')}
            className="team-prev inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-[#5d634a] text-xl text-white shadow-[0_16px_30px_-24px_rgba(93,99,74,0.9)] transition hover:-translate-y-0.5 hover:bg-[#343827]"
          >
            <span className="dir-arrow">&larr;</span>
          </button>
          <button
            type="button"
            aria-label={t('team.next')}
            className="team-next inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-[#5d634a] text-xl text-white shadow-[0_16px_30px_-24px_rgba(93,99,74,0.9)] transition hover:-translate-y-0.5 hover:bg-[#343827]"
          >
            <span className="dir-arrow">&rarr;</span>
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.28fr_0.72fr]">
        <article className="brand-panel stagger-item interactive-lift hidden rounded-[0.85rem] p-6 text-white sm:p-8 lg:block lg:min-h-[480px]">
          <div className="flex items-center justify-between">
            <p className="text-sm uppercase tracking-[0.12em] text-white/70">{t('team.meetUs')}</p>
            <span className="text-sm font-semibold tabular-nums text-white/70">
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>
          <h3 className="mt-14 font-heading text-3xl leading-[1.05] sm:mt-20 sm:text-4xl lg:mt-28">{t('team.expertsTitle')}</h3>
          <p className="mt-5 text-base leading-relaxed text-white/84">
            {t('team.expertsText')}
          </p>
          <Link to="/specialists" className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#343827] transition hover:-translate-y-0.5 hover:bg-[#f1f3ea]">
            {t('cta.meetSpecialists')}
          </Link>
        </article>

        <Swiper
          key={lang}
          modules={[Navigation, Autoplay]}
          className="min-w-0 h-full w-full overflow-hidden rounded-[0.85rem]"
          navigation={{ prevEl: '.team-prev', nextEl: '.team-next' }}
          autoplay={
            total > 1
              ? {
                  delay: 2800,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }
              : false
          }
          loop={total > 1}
          speed={900}
          slidesPerView={1}
          spaceBetween={16}
          watchOverflow
          onSwiper={(swiper) => setActiveIndex(swiper.realIndex)}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        >
          {specialists.map((doctor) => (
            <SwiperSlide key={doctor.name} className="h-auto">
              <article className="grid h-full gap-4 lg:grid-cols-[0.64fr_0.36fr]">
                <div className="relative h-full min-h-[300px] overflow-hidden rounded-[0.85rem] bg-[#e9ebe3] sm:min-h-[400px] lg:min-h-0">
                  <img src={doctor.image} alt={doctor.name} className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105" />
                </div>
                <div className="surface-panel flex h-full flex-col justify-end rounded-[0.85rem] p-5 sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">{doctor.focus}</p>
                  <h3 className="mt-3 font-heading text-2xl leading-[1.15] text-[#20241d] sm:text-3xl">
                    <Link to={`/specialists/${doctor.slug}`} className="transition hover:text-[#5d634a]">{doctor.name}</Link>
                  </h3>
                  <ul className="mt-4 grid gap-2 border-t border-[#dfe3d4] pt-4 text-[0.95rem] text-slate-600 sm:mt-6 sm:pt-5">
                    {doctor.treatments.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8d9271]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <Link to="/specialists" className="btn-primary mt-5 inline-flex w-full justify-center lg:hidden">
        {t('cta.meetSpecialists')}
      </Link>
    </section>
  )
}
