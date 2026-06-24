import { useEffect, useRef, useState } from 'react'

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
    <article ref={statRef} className="achievement-counter stagger-item rounded-2xl border border-[#e8ddce] bg-white p-3">
      <p className="font-heading text-3xl text-slate-900">
        {count.toLocaleString()}{suffix}
      </p>
      <p className="text-xs uppercase tracking-wider text-slate-500">{label}</p>
    </article>
  )
}

export default function DoctorIntroSection({ achievements }) {
  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-[#f2f2f2]">
      <div className="mb-8 flex flex-col gap-5 sm:mb-10 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="mb-6 flex">
            <span className="rounded-full border border-[#d2d2d2] px-5 py-2 text-xs font-bold uppercase tracking-[0.15em] text-slate-600">
              Welcome
            </span>
          </div>
          <h2 className="max-w-2xl font-heading text-3xl leading-[1.08] text-slate-800 sm:text-4xl md:text-5xl lg:text-6xl">
            Meet Dr. Fatima Anjam & Our Specialists
          </h2>
        </div>
        <div className="max-w-md lg:pb-2">
          <p className="text-[1.05rem] leading-relaxed text-slate-600">
            Delivered by skilled, fellowship-trained specialists in a safe and comfortable environment.
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.55fr_0.45fr]">
        <div className="flex flex-col justify-center rounded-[0.85rem] bg-[#e8e9eb] p-6 sm:p-8 lg:p-12">
          <p className="mb-6 text-sm font-bold uppercase tracking-[0.15em] text-slate-500">
            Fellowship-Trained
          </p>

          <p className="text-[1.05rem] leading-relaxed text-slate-700">
            We are delighted that you are exploring our comprehensive range of services, including{' '}
            <strong>dental, aesthetic, and reconstructive treatments</strong>.
          </p>

          <p className="mt-4 text-[1.05rem] leading-relaxed text-slate-700">
            Whether you seek <strong>minimally invasive facial rejuvenation, advanced dental care, or reconstructive procedures</strong>,
            {' '}we are dedicated to providing a high-quality experience tailored to your individual needs.
          </p>

          <p className="mt-6 rounded-[0.85rem] bg-[#ffffff] p-5 text-base font-medium leading-relaxed text-slate-800 shadow-sm sm:mt-8 sm:p-6 sm:text-[1.05rem]">
            Your journey to a healthier, more radiant you starts here.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="relative min-h-[340px] overflow-hidden rounded-[0.85rem] bg-[#eff1f5] sm:min-h-[430px] lg:min-h-[460px]">
            <img
              src="/images/ijmc/specialist-fatima.jpg"
              alt="Dr. Fatima Anjam"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-500 text-center">Meet Dr. Fatima Anjam</p>
        </div>
      </div>

      <div className="scroll-stagger mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {achievements.map((item) => (
          <AnimatedAchievement key={item.label} value={item.value} label={item.label} />
        ))}
      </div>
    </section>
  )
}
