import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import useContent from '../../i18n/useContent'

export default function FaqSection({ faqs: faqsProp, eyebrow, title, text }) {
  const { t } = useLanguage()
  const content = useContent()
  const faqs = faqsProp ?? content.faqs
  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-transparent">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <div>
          <p className="eyebrow-pill">{eyebrow ?? t('faq.eyebrow')}</p>
          <h2 className="section-heading mt-5">{title ?? t('faq.title')}</h2>
          <p className="section-lead mt-4 max-w-md">{text ?? t('faq.text')}</p>
          <Link to="/contact" className="btn-secondary mt-8 inline-flex">
            {t('cta.contactUs')}
          </Link>
        </div>

        <div className="surface-panel scroll-stagger rounded-[0.85rem] px-5 py-2 sm:px-8 sm:py-3">
          {faqs.map((item, index) => (
            <details
              key={item.question}
              className="faq-item stagger-item border-b border-[#d8ddcd] py-5 last:border-b-0"
              open={index === 0}
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-lg font-semibold text-[#20241d]">
                <span>{item.question}</span>
                <span className="faq-toggle text-xl font-light" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 max-w-2xl pe-12 text-base leading-relaxed text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
