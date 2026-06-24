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
    <article ref={statRef} className="achievement-counter stagger-item rounded-2xl border border-slate-100 bg-white p-3">
      <p className="font-heading text-3xl text-slate-900">
        {count.toLocaleString()}{suffix}
      </p>
      <p className="text-xs uppercase tracking-wider text-slate-500">{label}</p>
    </article>
  )
}

export default function DoctorIntroSection({ achievements }) {
  return (
    <section className="reveal scroll-reveal py-8 md:py-10">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1e3a5f]">
        Welcome to our ij medical center
      </p>
      <h2 className="mt-3 font-heading text-3xl leading-tight text-slate-900 md:text-5xl">
        Meet Dr.fatima anjam
      </h2>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="mb-4 mt-4 text-sm font-semibold uppercase tracking-[0.12em] text-[#1e3a5f]">
            Fellowship-Trained Specialists
          </p>

          <p className="text-base leading-relaxed text-slate-700">
            We are delighted that you are exploring our comprehensive range of services, including{' '}
            <strong>dental, aesthetic, and reconstructive treatments</strong>, all delivered by skilled,
            fellowship-trained specialists in a safe and comfortable environment. Whether you seek{' '}
            <strong>minimally invasive facial rejuvenation, advanced dental care, or reconstructive procedures</strong>,
            {' '}we are dedicated to providing the highest quality experience, tailored to your individual needs.
          </p>

          <p className="mt-4 text-base leading-relaxed text-slate-700">
            Our clinic offers evaluation and treatment for patients of all ages who are candidates for{' '}
            <strong>dental, aesthetic, or reconstructive care</strong>, ensuring excellence, safety, and
            personalized attention in every procedure.
          </p>

          <p className="mt-5 text-base font-semibold leading-relaxed text-slate-900">
            Your journey to a healthier, more radiant you starts here!
          </p>
        </div>

        <div>
          <div className="doctor-image-frame overflow-hidden rounded-2xl border border-slate-200 bg-[#e5e5e5] p-2">
            <img
              src="/images/ijmc/specialist-fatima.jpg"
              alt="Dr. Fatima Anjam"
              className="doctor-image-motion h-[360px] w-full object-contain sm:h-[440px] md:h-[520px]"
            />
          </div>
          <p className="doctor-image-caption mt-3 text-sm font-semibold text-slate-700">Meet Dr. Fatima Anjam</p>
        </div>
      </div>

      <div className="scroll-stagger mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {achievements.map((item) => (
          <AnimatedAchievement key={item.label} value={item.value} label={item.label} />
        ))}
      </div>
    </section>
  )
}
