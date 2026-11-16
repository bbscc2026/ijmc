import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import useContent from '../../i18n/useContent'
import BrandIcon from '../BrandIcon'

export default function ContactCtaSection() {
  const { t } = useLanguage()
  const { contactInfo, telLink, whatsappLink } = useContent()

  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden">
      <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="surface-panel p-6 sm:p-8 lg:p-10">
          <p className="eyebrow-pill">{t('cta.eyebrow')}</p>
          <h2 className="section-heading mt-5">{t('cta.title')}</h2>
          <p className="section-lead mt-5 max-w-xl">
            {t('cta.text')}
          </p>
          <dl className="mt-8 grid gap-4 border-t border-[#E2DBD0] pt-6 text-sm sm:grid-cols-2">
            <div>
              <dt className="brand-label text-[#5E6349]">{t('cta.callUs')}</dt>
              <dd className="mt-1.5 text-[0.98rem] text-[#241F1B]">
                <a href={telLink(contactInfo.phonePrimary)} dir="ltr" className="inline-block py-1.5 hover:text-[#5E6349]">{contactInfo.phonePrimary}</a>
              </dd>
            </div>
            <div>
              <dt className="brand-label text-[#5E6349]">{t('cta.email')}</dt>
              <dd className="mt-1.5 text-[0.98rem] text-[#241F1B]">
                <a href={`mailto:${contactInfo.email}`} className="inline-block py-1.5 hover:text-[#5E6349]">{contactInfo.email}</a>
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="brand-label text-[#5E6349]">{t('cta.visitUs')}</dt>
              <dd className="mt-1.5 text-[0.98rem] text-[#241F1B]">{contactInfo.location}</dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-col">
          <div className="pattern-wave h-24 sm:h-32" aria-hidden="true" />
          <div className="brand-panel flex flex-1 flex-col justify-center p-6 sm:p-8 lg:p-10">
            <BrandIcon name="message" className="h-9 w-9 text-[#F7F3ED]" />
            <h3 className="mt-5 font-heading text-[1.9rem] font-light leading-tight text-[#F7F3ED]">{t('cta.whatsappTitle')}</h3>
            <span className="dot-line mt-5 max-w-xs text-[#F7F3ED]" aria-hidden="true" />
            <p className="mt-4 max-w-md text-[1rem] leading-relaxed text-[#F7F3ED]/90">{t('cta.whatsappText')}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={whatsappLink(t('msg.bookGeneral'))}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center bg-[#F7F3ED] px-6 text-sm font-medium text-[#241F1B] transition hover:bg-white"
              >
                {t('cta.messageUs')}
              </a>
              <Link to="/contact" className="inline-flex min-h-11 items-center border border-[#F7F3ED]/50 px-6 text-sm font-medium text-[#F7F3ED] transition hover:border-[#F7F3ED]">
                {t('cta.contactUs')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
