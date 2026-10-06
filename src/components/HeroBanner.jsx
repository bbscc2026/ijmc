import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'

export default function HeroBanner({
  image,
  alt = '',
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  heightClass = 'h-[300px] md:h-[420px]',
  children,
}) {
  const { t } = useLanguage()

  return (
    <article className={`group relative overflow-hidden rounded-[0.85rem] shadow-[0_24px_70px_-46px_rgba(32,36,29,0.55)] ${heightClass}`}>
      <img src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" />
      <div className="absolute inset-0 rtl:-scale-x-100 bg-[linear-gradient(120deg,rgba(32,36,29,0.86),rgba(93,99,74,0.6)_58%,rgba(141,146,113,0.26))]" />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.08)_0_1px,transparent_1px_90px)] opacity-20" />
      <div className="relative z-10 flex h-full flex-col justify-end p-6 md:p-10">
        {breadcrumbs && (
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs font-semibold text-white/70">
            <Link to="/" className="py-1 transition hover:text-white">{t('nav.home')}</Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb.label} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {crumb.to ? (
                  <Link to={crumb.to} className="py-1 transition hover:text-white">{crumb.label}</Link>
                ) : (
                  <span className="text-white">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && (
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#eef0e6]">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl font-heading text-3xl leading-tight text-white md:text-5xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-100 md:text-base">{subtitle}</p>}
        {children}
      </div>
    </article>
  )
}
