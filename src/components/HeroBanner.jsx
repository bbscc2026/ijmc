import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'

// Inner-page banner. Brand rule: words sit on a plain Sage panel beside the photograph, never on it.
// Paper is only used for the display title; smaller text on Sage is Ink.
export default function HeroBanner({ image, alt = '', eyebrow, title, subtitle, breadcrumbs, children }) {
  const { t } = useLanguage()

  return (
    <article className="grid overflow-hidden md:min-h-[380px] md:grid-cols-[1.15fr_1fr]">
      <div className="relative h-52 overflow-hidden sm:h-64 md:order-2 md:h-auto">
        <img src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      </div>

      <div className="flex flex-col justify-center bg-[#8D9270] p-6 sm:p-8 md:p-10 lg:p-12">
        {breadcrumbs && (
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#241F1B]/80">
            <Link to="/" className="inline-block py-2.5 transition hover:text-[#241F1B]">{t('nav.home')}</Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb.label} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {crumb.to ? (
                  <Link to={crumb.to} className="inline-block py-2.5 transition hover:text-[#241F1B]">{crumb.label}</Link>
                ) : (
                  <span className="text-[#241F1B]">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <p className="brand-label mb-3 text-[#241F1B]">{eyebrow}</p>}
        <h1 className="max-w-2xl font-heading text-[2rem] font-light leading-[1.15] text-[#F7F3ED] md:text-[2.9rem]">{title}</h1>
        <span className="dot-line mt-6 max-w-sm text-[#F7F3ED]" aria-hidden="true" />
        {subtitle && <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-[#241F1B] md:text-base">{subtitle}</p>}
        {children}
      </div>
    </article>
  )
}
