import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'

const philosophyItems = [
  {
    key: 'why.1',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 14C8 14 10 12 12 8C13.2 5.6 15.8 4 19 4C19 8.5 17 12 13 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 20C9.5 16.5 13.5 14.5 20 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: 'why.2',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="6.4" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 3.5C14.5 5.2 16 8.3 16 12C16 15.7 14.5 18.8 12 20.5C9.5 18.8 8 15.7 8 12C8 8.3 9.5 5.2 12 3.5Z" stroke="currentColor" strokeWidth="1.6" />
        <path d="M3.5 12C5.2 9.5 8.3 8 12 8C15.7 8 18.8 9.5 20.5 12C18.8 14.5 15.7 16 12 16C8.3 16 5.2 14.5 3.5 12Z" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    key: 'why.3',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 4C12 7 10 9 7 9C7 6 9 4 12 4Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M20 12C17 12 15 10 15 7C18 7 20 9 20 12Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 20C12 17 14 15 17 15C17 18 15 20 12 20Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M4 12C7 12 9 14 9 17C6 17 4 15 4 12Z" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
]

export default function PhilosophySection() {
  const { t } = useLanguage()

  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-[#eef0e6]">
      <div className="mb-8 flex flex-col gap-5 sm:mb-10 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow-pill bg-white">{t('why.eyebrow')}</p>
          <h2 className="section-heading mt-5 max-w-3xl">
            {t('why.title')}
          </h2>
        </div>
        <div className="max-w-md lg:pb-2">
          <p className="section-lead">
            {t('why.text')}
          </p>
        </div>
      </div>

      <div className="scroll-stagger grid gap-4 md:grid-cols-3">
        {philosophyItems.map((item) => (
          <article key={item.key} className="philosophy-point stagger-item interactive-lift flex flex-col justify-between rounded-[0.85rem] border border-[#d8ddcd] bg-white p-5 shadow-sm sm:p-8 lg:min-h-[340px] lg:p-9">
            <div>
              <span className="mb-4 inline-flex h-12 w-12 sm:mb-6 sm:h-14 sm:w-14 items-center justify-center rounded-xl bg-[#f1f3ea] text-[#5d634a]" aria-hidden="true">
                <span className="philosophy-icon h-7 w-7">{item.icon}</span>
              </span>
              <h3 className="font-heading text-2xl leading-[1.15] text-[#20241d]">{t(`${item.key}.title`)}</h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:mt-4 sm:text-[1.05rem]">{t(`${item.key}.text`)}</p>
            </div>
            <Link
              to="/services"
              className="mt-4 inline-flex py-2 text-xs font-bold uppercase sm:mt-8 tracking-[0.15em] text-[#5d634a] transition-colors hover:text-[#20241d]"
            >
              {t('cta.knowMore')} <span className="dir-arrow ms-2">&rarr;</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
