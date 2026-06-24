import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AboutSection from '../components/home/AboutSection'
import AchievementsSection from '../components/home/AchievementsSection'
import ContactCtaSection from '../components/home/ContactCtaSection'
import DoctorIntroSection from '../components/home/DoctorIntroSection'
import FaqSection from '../components/home/FaqSection'
import HeroSection from '../components/home/HeroSection'
import PhilosophySection from '../components/home/PhilosophySection'
import ServicesSection from '../components/home/ServicesSection'
import SpecialistsSection from '../components/home/SpecialistsSection'
import TestimonialsSection from '../components/home/TestimonialsSection'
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
    <main ref={pageRef} className="page-shell home-shell">
      <HeroSection intro={homeIntro} />
      <AboutSection />
      <DoctorIntroSection achievements={achievements} />
      <PhilosophySection />
      <AchievementsSection achievementsIntro={achievementsIntro} treatmentHighlights={treatmentHighlights} />
      <ServicesSection serviceGroups={serviceGroups} />
      <SpecialistsSection specialists={specialists} destinationText={destinationText} />
      <TestimonialsSection testimonials={testimonials} />
      <FaqSection faqs={faqs} />
      <ContactCtaSection />
    </main>
  )
}
