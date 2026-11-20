import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import useContent from '../../i18n/useContent'
import BrandIcon, { departmentIcon } from '../BrandIcon'

// Brand guidelines p77–78: split banner, words on the Sage panel beside the photo (never on it),
// one title, one sentence, one button. The panel and photo change together as a quiet slider.
const slides = [
  { key: 'hero.slide.1', image: '/images/ijmc/photos/consultation-smile.webp', position: '50% 30%', to: '/services' },
  { key: 'hero.slide.2', image: '/images/ijmc/photos/veneer-shade-match.webp', position: '68% 40%', to: '/services/veneers' },
  { key: 'hero.slide.3', image: '/images/ijmc/photos/children-checkup.webp', position: '55% 35%', to: '/services/childrens-teeth' },
  { key: 'hero.slide.4', image: '/images/ijmc/photos/skin-facial.webp', position: '45% 50%', to: '/services/cosmetology-skin-care' },
  { key: 'hero.slide.5', image: '/images/ijmc/photos/laser-treatment.webp', position: '50% 40%', to: '/services/laser' },
]

const AUTOPLAY_MS = 6500

const waysIn = [
  { slug: 'dentistry', key: 'hero.way.dentistry' },
  { slug: 'veneers', key: 'hero.way.veneers' },
  { slug: 'dermatology', key: 'hero.way.dermatology' },
  { slug: 'laser', key: 'hero.way.laser' },
]

export default function HeroSection() {
  const { t, lang } = useLanguage()
  const { getDepartment, whatsappLink } = useContent()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef(null)
  const reducedMotion = useRef(
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  const go = useCallback((index) => setActive((index + slides.length) % slides.length), [])
  const next = useCallback(() => setActive((i) => (i + 1) % slides.length), [])
  const prev = useCallback(() => setActive((i) => (i - 1 + slides.length) % slides.length), [])

  useEffect(() => {
    if (paused || reducedMotion.current) return undefined
    const timer = window.setTimeout(next, AUTOPLAY_MS)
    return () => window.clearTimeout(timer)
  }, [active, paused, next])

  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const onTouchStart = (event) => {
    touchX.current = event.touches[0].clientX
  }
  const onTouchEnd = (event) => {
    if (touchX.current === null) return
    const delta = event.changedTouches[0].clientX - touchX.current
    touchX.current = null
    if (Math.abs(delta) < 45) return
    // In RTL a swipe to the right moves forward.
    const forward = lang === 'ar' ? delta > 0 : delta < 0
    if (forward) next()
    else prev()
  }

  const slide = slides[active]
  const title = t(`${slide.key}.title`)

  return (
    <section className="full-bleed">
      <div
        className="grid md:min-h-[560px] md:grid-cols-[1.05fr_1fr] lg:min-h-[620px]"
        aria-roledescription="carousel"
        aria-label={t('hero.carousel')}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="hero-media relative h-[300px] overflow-hidden bg-[#EFE9DF] sm:h-[380px] md:order-2 md:h-auto">
          {slides.map((item, index) => (
            <img
              key={item.key}
              src={item.image}
              alt={index === active ? t(`${item.key}.alt`) : ''}
              aria-hidden={index !== active}
              fetchPriority={index === 0 ? 'high' : 'low'}
              decoding="async"
              className={`hero-slide-img absolute inset-0 h-full w-full object-cover ${index === active ? 'is-active' : ''}`}
              style={{ objectPosition: item.position }}
            />
          ))}
        </div>

        <div className="flex items-center bg-[#8D9270] px-4 py-10 sm:px-6 md:py-16 md:ps-[max(1.5rem,calc((100vw-80rem)/2+2rem))] md:pe-12 lg:pe-16">
          <div className="hero-copy w-full max-w-xl">
            <div key={active} className="hero-slide-copy min-h-[15.5rem] sm:min-h-[17rem] lg:min-h-[19.5rem]" aria-live={paused ? 'polite' : 'off'}>
              <p className="brand-label text-[#241F1B]">{t(`${slide.key}.eyebrow`)}</p>
              <h1 className="mt-4 font-heading text-[2.2rem] font-light leading-[1.12] text-[#F7F3ED] sm:text-5xl lg:text-[3.8rem]">
                {title
                  .split(' ')
                  .map((word, index) => (
                    <span key={`${word}-${index}`} className="word-reveal" style={{ '--i': index }}>
                      <span>{word}</span>
                    </span>
                  ))
                  .reduce((acc, word, index) => (index ? [...acc, ' ', word] : [word]), [])}
              </h1>
              <span className="dot-line mt-6 max-w-md text-[#F7F3ED]" aria-hidden="true" />
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#241F1B] sm:text-lg">{t(`${slide.key}.text`)}</p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={whatsappLink(t('msg.bookGeneral'))}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center bg-[#F7F3ED] px-6 text-sm font-medium text-[#241F1B] transition hover:bg-white"
              >
                {t('cta.bookConsultation')}
              </a>
              <Link to={slide.to} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#241F1B] underline-offset-4 hover:underline">
                {t('cta.learnMore')} <span className="dir-arrow" aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            <div className="mt-8 flex items-center gap-4 md:mt-10">
              <div className="flex flex-1 items-center gap-2">
                {slides.map((item, index) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => go(index)}
                    aria-label={`${t('hero.goTo')} ${index + 1}`}
                    aria-current={index === active}
                    className="group flex h-11 flex-1 items-center"
                  >
                    <span className="relative block h-[2px] w-full overflow-hidden bg-[#241F1B]/20">
                      {index === active && (
                        <span
                          key={`${active}-${paused}`}
                          className={`hero-progress absolute inset-y-0 start-0 bg-[#F7F3ED] ${paused || reducedMotion.current ? 'is-static' : ''}`}
                          style={{ '--hero-ms': `${AUTOPLAY_MS}ms` }}
                        />
                      )}
                      {index < active && <span className="absolute inset-0 bg-[#F7F3ED]/60" />}
                    </span>
                  </button>
                ))}
              </div>
              <span className="hidden font-heading text-sm text-[#241F1B] sm:inline" aria-hidden="true">
                {String(active + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </span>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={prev}
                  aria-label={t('hero.prev')}
                  className="flex h-11 w-11 items-center justify-center border border-[#241F1B]/25 text-[#241F1B] transition hover:bg-[#F7F3ED]"
                >
                  <span className="dir-arrow" aria-hidden="true">&larr;</span>
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label={t('hero.next')}
                  className="flex h-11 w-11 items-center justify-center border border-[#241F1B]/25 text-[#241F1B] transition hover:bg-[#F7F3ED]"
                >
                  <span className="dir-arrow" aria-hidden="true">&rarr;</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-6 px-4 py-8 sm:px-6 md:grid-cols-4 md:gap-8 md:py-10 lg:px-8">
        {waysIn.map((way) => {
          const department = getDepartment(way.slug)
          return (
            <Link key={way.slug} to={`/services/${way.slug}`} className="group flex items-start gap-3 border-t border-[#BDB4A7] pt-4">
              <BrandIcon name={departmentIcon[way.slug]} className="h-7 w-7 shrink-0 text-[#5E6349]" />
              <span>
                <span className="block font-heading text-base font-medium text-[#241F1B] transition group-hover:text-[#5E6349]">
                  {department?.name}
                </span>
                <span className="mt-0.5 block text-sm leading-snug text-[#4D4742]">{t(way.key)}</span>
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
