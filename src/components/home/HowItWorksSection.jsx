import { useLanguage } from '../../i18n/LanguageContext'
import useContent from '../../i18n/useContent'
import BrandIcon from '../BrandIcon'

// Brand guidelines p78: "We scan. We plan. You decide." Paper on Moss, words on the panel beside the photo.
const steps = [
  { key: 'how.1', icon: 'scan' },
  { key: 'how.2', icon: 'plan' },
  { key: 'how.3', icon: 'appointment' },
]

export default function HowItWorksSection() {
  const { t } = useLanguage()
  const { whatsappLink } = useContent()

  return (
    <section className="full-bleed scroll-reveal bg-[#5E6349] text-[#F7F3ED]">
      <div className="grid lg:grid-cols-[1.5fr_1fr]">
        <div className="px-4 py-14 sm:px-6 md:py-20 lg:ps-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pe-14">
          <p className="brand-label text-[#F7F3ED]/80">{t('how.eyebrow')}</p>
          <h2 className="mt-4 max-w-2xl font-heading text-[2.1rem] font-light leading-[1.12] sm:text-5xl">{t('how.title')}</h2>
          <span className="dot-line mt-6 max-w-sm text-[#F7F3ED]" aria-hidden="true" />
          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#F7F3ED]/85 sm:text-lg">{t('how.text')}</p>

          <ol className="scroll-stagger mt-8 grid gap-6 sm:grid-cols-3 md:mt-12">
            {steps.map((step, index) => (
              <li key={step.key} className="stagger-item border-t border-[#F7F3ED]/30 pt-5">
                <div className="flex items-center justify-between">
                  <BrandIcon name={step.icon} className="h-9 w-9 text-[#F7F3ED]" />
                  <span className="font-heading text-sm text-[#F7F3ED]/60">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="mt-4 font-heading text-xl text-[#F7F3ED]">{t(`${step.key}.title`)}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-[#F7F3ED]/80">{t(`${step.key}.text`)}</p>
              </li>
            ))}
          </ol>

          <a
            href={whatsappLink(t('msg.bookGeneral'))}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex min-h-11 items-center bg-[#F7F3ED] px-6 text-sm font-medium text-[#241F1B] transition hover:bg-white"
          >
            {t('cta.bookConsultation')}
          </a>
        </div>

        <div className="relative h-72 overflow-hidden sm:h-96 lg:h-auto">
          <img
            src="/images/ijmc/photos/patient-smile.webp"
            alt={t('how.photoAlt')}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-[48%_40%]"
          />
        </div>
      </div>
    </section>
  )
}
