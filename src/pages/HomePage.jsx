import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'
import {
  achievements,
  achievementsIntro,
  destinationText,
  faqs,
  homeIntro,
  serviceGroups,
  specialists,
  testimonials,
  treatmentHighlights,
} from '../data/siteContent'

gsap.registerPlugin(ScrollTrigger)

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

export default function HomePage() {
  const pageRef = useRef(null)

  useEffect(() => {
    const page = pageRef.current
    if (!page) return undefined

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return undefined

    const context = gsap.context(() => {
      const select = gsap.utils.selector(page)
      const heroMedia = select('.hero-media')
      const heroCopyItems = select('.hero-copy > *')

      if (heroMedia.length) {
        gsap.from(heroMedia, {
          scale: 1.12,
          duration: 1.8,
          ease: 'power3.out',
        })
      }

      if (heroCopyItems.length) {
        gsap.from(heroCopyItems, {
          y: 36,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          delay: 0.2,
        })
      }

      select('.scroll-reveal').forEach((section) => {
        gsap.from(section, {
          y: 70,
          autoAlpha: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        })
      })

      select('.scroll-stagger').forEach((group) => {
        const items = gsap.utils.toArray('.stagger-item', group)
        if (!items.length) return

        gsap.from(items, {
          y: 34,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: group,
            start: 'top 84%',
            once: true,
          },
        })
      })

      select('.parallax-image').forEach((image) => {
        gsap.to(image, {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: image,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        })
      })
    }, page)

    return () => context.revert()
  }, [])

  return (
    <main ref={pageRef}>
      <section className="reveal full-bleed relative -mt-[1px] overflow-hidden">
        <img
          src="/images/ijmc/hero-services.jpg"
          alt="IJMC services and dental care"
          className="hero-media h-[620px] w-full object-cover md:h-[740px]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(2,6,23,0.82),rgba(15,23,42,0.45)_58%,rgba(30,58,95,0.25))]" />
        <div className="absolute inset-0 flex items-end">
          <div className="hero-copy w-full max-w-7xl px-4 pb-10 pt-32 sm:px-6 lg:px-8">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-200">{homeIntro.eyebrow}</p>
            <h1 className="max-w-4xl font-heading text-[2.35rem] leading-[1.05] text-white md:text-6xl">{homeIntro.title}</h1>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-100 md:text-base">{homeIntro.paragraphs[0]}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/specialists" className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#1e3a5f]">
                Book Now
              </Link>
              <Link to="/services" className="rounded-lg border border-white/45 px-5 py-3 text-sm font-semibold text-white">
                See the Difference
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="reveal scroll-reveal py-10 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-100 shadow-[0_24px_50px_-38px_rgba(15,23,42,0.45)]">
            <img
              src="/images/ijmc/specialists-cover.webp"
              alt="IJ Medical Center specialists"
              className="parallax-image h-[300px] w-full scale-110 object-cover sm:h-[360px] md:h-[460px]"
            />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1e3a5f]">About Us</p>
            <h2 className="mt-3 font-heading text-3xl leading-tight text-slate-900 md:text-5xl">
              Your Destination for Beauty, Health and Healing
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-700">
              IJ Medical Center brings dental, aesthetic, dermatology and reconstructive care
              together under one trusted clinic in Sharjah. Our team focuses on safe procedures,
              advanced techniques and results that feel natural to every patient.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-700">
              From smile design and skin rejuvenation to wellness-focused therapies, every visit is
              guided by careful evaluation, modern equipment and personal attention.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/about" className="btn-primary">Know More</Link>
              <Link to="/services" className="btn-secondary">Explore Services</Link>
            </div>
          </div>
        </div>
      </section>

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
              We are delighted that you are exploring our comprehensive range of services,
              including <strong>dental, aesthetic, and reconstructive treatments</strong>, all
              delivered by skilled, fellowship-trained specialists in a safe and comfortable
              environment. Whether you seek <strong>minimally invasive facial rejuvenation,
              advanced dental care, or reconstructive procedures</strong>, we are dedicated to
              providing the highest quality experience, tailored to your individual needs.
            </p>

            <p className="mt-4 text-base leading-relaxed text-slate-700">
              Our clinic offers evaluation and treatment for patients of all ages who are
              candidates for <strong>dental, aesthetic, or reconstructive care</strong>,
              ensuring excellence, safety, and personalized attention in every procedure.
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

      <section className="reveal scroll-reveal full-bleed philosophy-section mt-6 sm:mt-8">
        <div className="philosophy-content">
          <p className="philosophy-badge">WHY CHOOSE US?</p>
          <h3 className="mx-auto mt-5 max-w-4xl text-center font-heading text-3xl leading-tight text-slate-700 md:mt-6 md:text-6xl">
            Committed Surgical Team and Modern Surgical Equipment for personalized care.
          </h3>
          <p className="mx-auto mt-5 max-w-4xl text-center text-sm leading-relaxed text-slate-600 md:mt-6 md:text-xl">
            Our surgeons' expertise covers the broad scope of general, vascular and trauma surgery.
            Our practice is equipped with the latest technology that allows us to perform the most
            modern treatments.
          </p>

          <div className="scroll-stagger mt-10 grid gap-8 md:mt-16 md:grid-cols-3">
            <article className="philosophy-point stagger-item">
              <span className="philosophy-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 14C8 14 10 12 12 8C13.2 5.6 15.8 4 19 4C19 8.5 17 12 13 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M6 20C9.5 16.5 13.5 14.5 20 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
              </span>
              <h4 className="text-2xl font-semibold text-slate-700">High Standard of Surgery</h4>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Our surgeons are fellows of the most rigorous and academically recognized accreditation body.
              </p>
              <a
                href="https://ijmc.ae/services"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block text-sm font-semibold uppercase tracking-wide text-[#1e3a5f] underline decoration-2 underline-offset-4"
              >
                know more
              </a>
            </article>

            <article className="philosophy-point stagger-item">
              <span className="philosophy-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.8"/>
                  <circle cx="12" cy="12" r="6.4" stroke="currentColor" strokeWidth="1.6"/>
                  <path d="M12 3.5C14.5 5.2 16 8.3 16 12C16 15.7 14.5 18.8 12 20.5C9.5 18.8 8 15.7 8 12C8 8.3 9.5 5.2 12 3.5Z" stroke="currentColor" strokeWidth="1.6"/>
                  <path d="M3.5 12C5.2 9.5 8.3 8 12 8C15.7 8 18.8 9.5 20.5 12C18.8 14.5 15.7 16 12 16C8.3 16 5.2 14.5 3.5 12Z" stroke="currentColor" strokeWidth="1.6"/>
                </svg>
              </span>
              <h4 className="text-2xl font-semibold text-slate-700">Committed Surgical Team</h4>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Our surgeons&rsquo; expertise covers the broad scope of general, vascular and trauma surgery.
              </p>
              <a
                href="https://ijmc.ae/services"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block text-sm font-semibold uppercase tracking-wide text-[#1e3a5f] underline decoration-2 underline-offset-4"
              >
                know more
              </a>
            </article>

            <article className="philosophy-point stagger-item">
              <span className="philosophy-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 4C12 7 10 9 7 9C7 6 9 4 12 4Z" stroke="currentColor" strokeWidth="1.8"/>
                  <path d="M20 12C17 12 15 10 15 7C18 7 20 9 20 12Z" stroke="currentColor" strokeWidth="1.8"/>
                  <path d="M12 20C12 17 14 15 17 15C17 18 15 20 12 20Z" stroke="currentColor" strokeWidth="1.8"/>
                  <path d="M4 12C7 12 9 14 9 17C6 17 4 15 4 12Z" stroke="currentColor" strokeWidth="1.8"/>
                  <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="1.8"/>
                </svg>
              </span>
              <h4 className="text-2xl font-semibold text-slate-700">Modern Surgical Equipment</h4>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Our practice is equipped with the latest technology that allows us to perform the most modern treatments.
              </p>
              <a
                href="https://ijmc.ae/services"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block text-sm font-semibold uppercase tracking-wide text-[#1e3a5f] underline decoration-2 underline-offset-4"
              >
                know more
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="section-shell reveal scroll-reveal overflow-hidden">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1e3a5f]">What Have We Achieved</p>
        <h2 className="mt-2 font-heading text-3xl text-slate-900 md:text-5xl">12+ Years. 100K Consultations. 2000+ Happy Clients.</h2>
        <p className="mt-4 max-w-4xl text-slate-600">{achievementsIntro}</p>
        <div className="marquee-shell mt-6">
          <div className="marquee-track">
            {[...treatmentHighlights, ...treatmentHighlights].map((item, index) => (
              <span key={`${item}-${index}`} className="marquee-pill">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell reveal scroll-reveal">
        <SectionTitle
          eyebrow="Our Services"
          title="What We Offer"
          text="All these services are rendered to enable patients enjoy a healthy life style where they feel no hesitation in displaying their beautiful smile."
        />
        <div className="scroll-stagger grid gap-5 md:grid-cols-2">
          {serviceGroups.map((group) => (
            <article
              key={group.name}
              className="stagger-item overflow-hidden rounded-[1.6rem] border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
            >
              <img src={group.image} alt={group.name} className="parallax-image h-44 w-full scale-110 object-cover" />
              <div className="p-5">
                <h3 className="font-heading text-2xl text-slate-900">{group.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{group.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell reveal scroll-reveal">
        <SectionTitle
          eyebrow="Our Specialists"
          title="Your Destination for Beauty, Health & Healing"
          text={destinationText}
        />
        <div className="scroll-stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {specialists.slice(0, 3).map((doctor) => (
            <article key={doctor.name} className="stagger-item overflow-hidden rounded-3xl border border-slate-200 bg-white">
              <img src={doctor.image} alt={doctor.name} className="parallax-image h-64 w-full scale-110 object-cover" />
              <div className="p-4">
                <h3 className="font-heading text-2xl text-slate-900">{doctor.name}</h3>
                <p className="text-sm text-slate-600">{doctor.focus}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-6">
          <Link to="/specialists" className="btn-secondary">View All Doctors</Link>
        </div>
      </section>

      <section className="section-shell reveal scroll-reveal">
        <SectionTitle
          eyebrow="Client Feedback"
          title="Voices of Trust and Care"
          text="Real feedback from patients who trusted us for smile, skin, and wellness care."
        />
        <div className="scroll-stagger grid gap-4 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="stagger-item rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <p className="mb-3 text-[#1e3a5f]">★★★★★</p>
              <p className="text-sm leading-relaxed text-slate-700">{item.text}</p>
              <p className="mt-4 text-sm font-bold text-slate-900">{item.name}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell reveal scroll-reveal">
        <SectionTitle
          eyebrow="Frequently Asked Questions"
          title="Questions We Get Often"
        />
        <div className="scroll-stagger grid gap-3">
          {faqs.map((item) => (
            <details key={item.question} className="faq-card stagger-item" open={item.question === faqs[0].question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section-shell reveal scroll-reveal bg-[#1e3a5f] text-white">
        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">Get In Touch</p>
            <h2 className="mt-2 font-heading text-4xl md:text-5xl">Trust Your Appearance to Us</h2>
            <p className="mt-4 text-slate-100">
              Choose the right procedure for you and request an appointment with our specialists.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link to="/contact" className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#1e3a5f]">
              Get Started
            </Link>
            <a href="tel:+971523335809" className="rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold text-white">
              +971 52 333 5809
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
