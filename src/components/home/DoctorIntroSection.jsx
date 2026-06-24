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
    <section className="section-shell reveal scroll-reveal">
      <div className="overflow-hidden rounded-[1.9rem] border border-[#e6dccd] bg-[#fdfaf5] p-5 sm:p-8">
        <p className="inline-flex rounded-full border border-[#8a6b4c]/20 bg-[#8a6b4c]/8 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#8a6b4c]">
          Welcome to our IJ Medical Center
        </p>
        <h2 className="mt-4 font-heading text-3xl leading-tight text-slate-900 md:text-[3rem]">
          Meet Dr. Fatima Anjam
        </h2>

        <div className="mt-6 grid gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="rounded-2xl border border-[#e7ddce] bg-white p-5 sm:p-6">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.13em] text-[#8a6b4c]">
              Fellowship-Trained Specialists
            </p>

            <p className="text-base leading-relaxed text-slate-700">
              We are delighted that you are exploring our comprehensive range of services, including{' '}
              <strong>dental, aesthetic, and reconstructive treatments</strong>, all delivered by skilled,
              fellowship-trained specialists in a safe and comfortable environment.
            </p>

            <p className="mt-4 text-base leading-relaxed text-slate-700">
              Whether you seek <strong>minimally invasive facial rejuvenation, advanced dental care, or reconstructive procedures</strong>,
              {' '}we are dedicated to providing a high-quality experience tailored to your individual needs.
            </p>

            <p className="mt-4 rounded-xl border border-[#e7ddcf] bg-[#fcf8f2] px-4 py-3 text-base font-semibold leading-relaxed text-slate-900">
              Your journey to a healthier, more radiant you starts here.
            </p>
          </div>

          <div>
            <div className="doctor-image-frame relative overflow-hidden rounded-[1.8rem] border border-[#e4d8c8] bg-[#ece9e3] p-2 shadow-[0_22px_42px_-34px_rgba(30,23,14,0.42)]">
              <img
                src="/images/ijmc/specialist-fatima.jpg"
                alt="Dr. Fatima Anjam"
                className="doctor-image-motion h-[360px] w-full object-contain sm:h-[440px] md:h-[520px]"
              />
            </div>
            <p className="doctor-image-caption mt-3 text-sm font-semibold text-slate-700">Meet Dr. Fatima Anjam</p>
          </div>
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
