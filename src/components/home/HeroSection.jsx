import { Link } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'

export default function HeroSection({ intro }) {
  const heroSlides = useMemo(
    () => [
      {
        src: '/images/ijmc/ai-clinic-interior.png',
        alt: 'Premium wellness clinic reception and treatment corridor',
      },
      {
        src: '/images/ijmc/ai-consultation-scene.png',
        alt: 'Doctor and patient in consultation',
      },
      {
        src: '/images/ijmc/ai-treatment-suite.png',
        alt: 'Advanced clinic treatment environment',
      },
      {
        src: '/images/ijmc/ai-reception-lounge.png',
        alt: 'Clinic lounge and waiting area',
      },
    ],
    [],
  )

  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return undefined
    if (isPaused) return undefined

    const interval = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length)
    }, 5500)

    return () => window.clearInterval(interval)
  }, [heroSlides.length, isPaused])

  return (
    <section
      className="reveal full-bleed relative -mt-[1px] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="hero-media absolute inset-0 h-[560px] w-full overflow-hidden sm:h-[620px] md:h-[720px]">
        {heroSlides.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={`hero-media absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-[var(--ease-out)] ${
              index === current ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(118deg,rgba(32,36,29,0.88),rgba(93,99,74,0.58)_56%,rgba(141,146,113,0.24))]" />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.08)_0_1px,transparent_1px_96px)] opacity-20" />

      <div className="absolute bottom-6 right-4 z-20 flex flex-col gap-2 sm:bottom-8 sm:right-6">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Hero slide ${index + 1}`}
            aria-pressed={current === index}
            onClick={() => setCurrent(index)}
            className={`h-2.5 w-6 rounded-full border border-white/80 transition-all duration-300 ${
              current === index ? 'bg-white' : 'bg-white/30'
            }`}
          />
        ))}
      </div>

      <div className="absolute inset-0 flex items-end md:items-center">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="hero-copy w-full pb-12 pt-32 sm:max-w-3xl md:pb-0">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#eef0e6]">{intro.eyebrow}</p>
            <h1 className="max-w-3xl font-heading text-[2.35rem] leading-[1.02] text-white md:text-[5.3rem]">
              {intro.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/86">{intro.paragraphs[0]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/specialists" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#343827] shadow-[0_18px_38px_-28px_rgba(0,0,0,0.45)] transition hover:-translate-y-0.5 hover:bg-[#f1f3ea]">
                Book Now
              </Link>
              <Link to="/services" className="rounded-full border border-white/45 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/16">
                See the Difference
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
