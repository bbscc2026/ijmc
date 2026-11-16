import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import useContent from '../../i18n/useContent'
import BrandIcon, { departmentIcon } from '../BrandIcon'

// Brand guidelines p77–78: one split banner (title, one sentence, one button), then four ways in.
const waysIn = [
  { slug: 'dentistry', key: 'hero.way.dentistry' },
  { slug: 'veneers', key: 'hero.way.veneers' },
  { slug: 'dermatology', key: 'hero.way.dermatology' },
  { slug: 'laser', key: 'hero.way.laser' },
]

export default function HeroSection() {
  const { t } = useLanguage()
  const { getDepartment, whatsappLink } = useContent()

  return (
    <section className="full-bleed">
      <div className="grid md:min-h-[560px] md:grid-cols-[1.05fr_1fr] lg:min-h-[620px]">
        <div className="relative h-[300px] overflow-hidden sm:h-[380px] md:order-2 md:h-auto">
          <img
            src="/images/ijmc/brand/reception-counter.webp"
            alt={t('about.gallery2')}
            className="hero-media absolute inset-0 h-full w-full object-cover"
          />
        </div>

        <div className="flex items-center bg-[#8D9270] px-4 py-12 sm:px-6 md:py-16 md:ps-[max(1.5rem,calc((100vw-80rem)/2+2rem))] md:pe-12 lg:pe-16">
          <div className="hero-copy w-full max-w-xl">
            <h1 className="font-heading text-[2.4rem] font-light leading-[1.12] text-[#F7F3ED] sm:text-5xl lg:text-[4.1rem]">
              {t('hero.title')
                .split(' ')
                .map((word, index) => (
                  <span key={`${word}-${index}`} className="word-reveal" style={{ '--i': index }}>
                    <span>{word}</span>
                  </span>
                ))
                .reduce((acc, word, index) => (index ? [...acc, ' ', word] : [word]), [])}
            </h1>
            <span className="dot-line mt-7 max-w-md text-[#F7F3ED]" aria-hidden="true" />
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#241F1B] sm:text-lg">{t('hero.text')}</p>
            <a
              href={whatsappLink(t('msg.bookGeneral'))}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex min-h-11 items-center bg-[#F7F3ED] px-6 text-sm font-medium text-[#241F1B] transition hover:bg-white"
            >
              {t('cta.bookConsultation')}
            </a>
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
