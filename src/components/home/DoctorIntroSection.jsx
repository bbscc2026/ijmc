import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import useContent from '../../i18n/useContent'

function parseAchievementValue(value) {
  const numericValue = Number.parseInt(value.replace(/[^0-9]/g, ''), 10)
  return {
    endValue: Number.isNaN(numericValue) ? 0 : numericValue,
    suffix: value.replace(/[0-9]/g, ''),
  }
}

function AnimatedAchievement({ value, label }) {
  const { endValue, suffix } = parseAchievementValue(value)
  const [count, setCount] = useState(0)
  const statRef = useRef(null)

  useEffect(() => {
    const element = statRef.current
    if (!element) return undefined

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setCount(endValue)
      return undefined
    }

    let animationFrame = 0
    let hasAnimated = false

    const animateCount = () => {
      const duration = 1700
      const startTime = performance.now()

      const tick = (currentTime) => {
        const progress = Math.min((currentTime - startTime) / duration, 1)
        const easedProgress = 1 - Math.pow(1 - progress, 3)
        setCount(Math.round(endValue * easedProgress))

        if (progress < 1) {
          animationFrame = requestAnimationFrame(tick)
        }
      }

      animationFrame = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          hasAnimated = true
          animateCount()
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(animationFrame)
    }
  }, [endValue])

  return (
    <article ref={statRef} className="achievement-counter stagger-item border border-[#E2DBD0] bg-white p-4">
      <p className="font-heading text-3xl text-[#5E6349]">
        {count.toLocaleString()}{suffix}
      </p>
      <p className="brand-label mt-1 text-[#5E6349]">{label}</p>
    </article>
  )
}

export default function DoctorIntroSection() {
  const { t } = useLanguage()
  const { achievements } = useContent()

  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-transparent">
      <div className="mb-8 flex flex-col gap-5 sm:mb-10 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow-pill">{t('doctorIntro.eyebrow')}</p>
          <h2 className="section-heading mt-5 max-w-2xl">
            {t('doctorIntro.title')}
          </h2>
        </div>
        <div className="max-w-md lg:pb-2">
          <p className="section-lead">
            {t('doctorIntro.text')}
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.55fr_0.45fr]">
        <div className="surface-panel flex flex-col justify-center p-5 sm:p-8 lg:p-12">
          <p className="mb-6 brand-label text-[#5E6349]">
            {t('doctorIntro.label')}
          </p>

          <p className="text-[1.05rem] leading-relaxed text-[#4D4742]">
            {t('doctorIntro.p1')}
          </p>

          <p className="mt-4 text-[1.05rem] leading-relaxed text-[#4D4742]">
            {t('doctorIntro.p2')}
          </p>

          <p className="mt-6 border border-[#E2DBD0] bg-[#F7F3ED] p-5 text-base font-medium leading-relaxed text-[#241F1B] sm:mt-8 sm:p-6 sm:text-[1.05rem]">
            {t('doctorIntro.quote')}
          </p>

          <Link to="/specialists" className="btn-primary mt-8 inline-flex w-fit">
            {t('cta.meetSpecialists')}
          </Link>
        </div>

        <div className="flex flex-col gap-4">
          <div className="interactive-lift relative min-h-[320px] overflow-hidden bg-[#EFE9DF] sm:min-h-[430px] lg:min-h-[460px]">
            <img
              src="/images/ijmc/doctor-fatima.webp"
              alt={t('doctorIntro.caption')}
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_58%,rgba(32,36,29,0.24))]" />
          </div>
          <p className="text-center brand-label text-[#5E6349]">{t('doctorIntro.caption')}</p>
        </div>
      </div>

      <div className="scroll-stagger mt-6 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4">
        {achievements.map((item) => (
          <AnimatedAchievement key={item.value} value={item.value} label={item.label} />
        ))}
      </div>
    </section>
  )
}
