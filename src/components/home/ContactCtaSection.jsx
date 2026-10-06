import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import useContent from '../../i18n/useContent'

export default function ContactCtaSection() {
  const { t } = useLanguage()
  const { contactInfo, telLink } = useContent()

  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-[#eef0e6]">
      <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="surface-panel rounded-[0.85rem] p-6 sm:p-8 lg:p-10">
          <p className="eyebrow-pill bg-white">{t('cta.eyebrow')}</p>
          <h2 className="section-heading mt-5">{t('cta.title')}</h2>
          <p className="section-lead mt-5 max-w-xl">
            {t('cta.text')}
          </p>
          <dl className="mt-8 grid gap-4 border-t border-[#dfe3d4] pt-6 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">{t('cta.callUs')}</dt>
              <dd className="mt-1.5 text-[0.98rem] text-[#20241d]">
                <a href={telLink(contactInfo.phonePrimary)} dir="ltr" className="inline-block py-1.5 hover:text-[#5d634a]">{contactInfo.phonePrimary}</a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">{t('cta.email')}</dt>
              <dd className="mt-1.5 text-[0.98rem] text-[#20241d]">
                <a href={`mailto:${contactInfo.email}`} className="inline-block py-1.5 hover:text-[#5d634a]">{contactInfo.email}</a>
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">{t('cta.visitUs')}</dt>
              <dd className="mt-1.5 text-[0.98rem] text-[#20241d]">{contactInfo.location}</dd>
            </div>
          </dl>
        </div>

        <div className="brand-panel group relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-[0.85rem] p-6 text-white sm:p-8 lg:p-10">
          <img
            src="/images/ijmc/clinic-exterior-wide.webp"
            alt={t('brand.name')}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 rtl:-scale-x-100 bg-[linear-gradient(124deg,rgba(32,36,29,0.87),rgba(93,99,74,0.64)_56%,rgba(141,146,113,0.2))] transition-colors group-hover:bg-[linear-gradient(124deg,rgba(32,36,29,0.78),rgba(93,99,74,0.48)_58%,rgba(141,146,113,0.17))]" />
          <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.08)_0_1px,transparent_1px_90px)] opacity-20" />
          <div className="relative z-10">
            <p className="text-sm font-semibold uppercase tracking-[0.13em] text-white/70">{t('cta.quickActions')}</p>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-white/84">
              {t('cta.quickText')}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex w-full justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#343827] transition hover:-translate-y-0.5 hover:bg-[#f1f3ea] sm:w-auto">
                {t('cta.getStarted')}
              </Link>
              <a href={telLink(contactInfo.phonePrimary)} dir="ltr" className="inline-flex w-full justify-center rounded-full border border-white/40 bg-white/8 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/14 sm:w-auto">
                {contactInfo.phonePrimary}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
