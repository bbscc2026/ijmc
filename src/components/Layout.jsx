import { Suspense, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import useContent from '../i18n/useContent'
import FloatingContact from './FloatingContact'
import SocialIcon from './SocialIcon'

const links = [
  { labelKey: 'nav.home', to: '/' },
  { labelKey: 'nav.about', to: '/about' },
  { labelKey: 'nav.services', to: '/services' },
  { labelKey: 'nav.specialists', to: '/specialists' },
  { labelKey: 'nav.gallery', to: '/gallery' },
  { labelKey: 'nav.contact', to: '/contact' },
]

function navClass({ isActive }) {
  return isActive
    ? 'shrink-0 rounded-lg bg-[#5d634a] px-3 py-2 text-white shadow-[0_12px_28px_-20px_rgba(93,99,74,0.9)] sm:px-4'
    : 'shrink-0 rounded-lg px-3 py-2 text-slate-600 transition hover:bg-[#f1f3ea] hover:text-[#5d634a] sm:px-4'
}

export default function Layout() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const { pathname } = useLocation()
  const { t, toggleLang } = useLanguage()
  const { departments, departmentCategories, contactInfo, socialLinks, clinicReview, workingHours, telLink, whatsappLink } = useContent()
  const bookUrl = whatsappLink(t('msg.bookGeneral'))

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setIsDrawerOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [isDrawerOpen])

  return (
    <div className="min-h-screen bg-[#f7f8f3] pb-16 text-slate-900 md:pb-0">
      <header className={`sticky start-0 top-0 z-50 w-full bg-white/90 py-2 backdrop-blur-xl transition-[padding] duration-300 md:fixed md:inset-x-0 md:bg-transparent md:backdrop-blur-none ${isScrolled ? 'md:py-2' : 'md:py-0'}`}>
        <div className="mx-auto max-w-7xl px-3 pt-0 sm:px-6 sm:pt-0 lg:px-8">
          <div className={`rounded-[0.85rem] border border-[#dfe3d4] bg-white/92 px-3 py-2 shadow-[0_18px_44px_-34px_rgba(32,36,29,0.42)] backdrop-blur-xl transition-[padding,box-shadow,background-color] duration-300 lg:px-6 ${isScrolled ? 'md:bg-white/97 md:py-2 md:shadow-[0_18px_44px_-28px_rgba(32,36,29,0.45)]' : 'md:py-3 md:shadow-none'}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
              <NavLink to="/" className="flex items-center">
                <img src="/images/ijmc/logo-ijmc.png" alt={t('brand.name')} className="h-10 w-auto max-w-[150px] object-contain sm:h-12 sm:max-w-[180px]" />
              </NavLink>
              <nav className="hidden items-center gap-1 rounded-xl border border-[#dfe3d4] bg-[#f5f6f1] p-1 text-sm font-semibold md:flex">
                {links.map((link) =>
                  link.to === '/services' ? (
                    <div key={link.to} className="group relative">
                      <NavLink to={link.to} className={(state) => `${navClass(state)} inline-flex items-center gap-1`}>
                        {t(link.labelKey)}
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </NavLink>
                      <div className="invisible absolute left-1/2 top-full z-50 w-[620px] -translate-x-1/2 pt-3 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                        <div className="grid grid-cols-3 gap-5 rounded-[0.85rem] border border-[#dfe3d4] bg-white p-5 shadow-[0_30px_60px_-30px_rgba(32,36,29,0.45)]">
                          {departmentCategories.map((category) => (
                            <div key={category.key}>
                              <p className="px-2 text-[0.68rem] font-bold uppercase tracking-[0.15em] text-[#8d9271]">{category.label}</p>
                              <ul className="mt-2 grid gap-0.5">
                                {departments
                                  .filter((department) => department.category === category.key)
                                  .map((department) => (
                                    <li key={department.slug}>
                                      <Link
                                        to={`/services/${department.slug}`}
                                        className="block rounded-lg px-2 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-[#f1f3ea] hover:text-[#5d634a]"
                                      >
                                        {department.name}
                                      </Link>
                                    </li>
                                  ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <NavLink key={link.to} to={link.to} className={navClass} end={link.to === '/'}>
                      {t(link.labelKey)}
                    </NavLink>
                  ),
                )}
              </nav>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleLang}
                  aria-label={t('nav.languageLabel')}
                  className="inline-flex h-10 items-center justify-center rounded-full border border-[#dfe3d4] bg-white px-4 text-sm font-semibold text-[#5d634a] transition hover:border-[#8d9271]"
                >
                  {t('nav.language')}
                </button>
                <a
                  href={bookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden rounded-full bg-[#5d634a] px-5 py-2 text-sm font-semibold text-white shadow-[0_16px_30px_-24px_rgba(93,99,74,0.8)] transition hover:-translate-y-0.5 hover:bg-[#343827] sm:inline-flex"
                >
                  {t('cta.bookNow')}
                </a>
                <button
                  type="button"
                  aria-label={isDrawerOpen ? t('nav.closeMenu') : t('nav.openMenu')}
                  aria-expanded={isDrawerOpen}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#dfe3d4] bg-white text-[#343827] shadow-sm md:hidden"
                  onClick={() => setIsDrawerOpen((current) => !current)}
                >
                  <svg className={isDrawerOpen ? 'hidden' : 'block'} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  <svg className={isDrawerOpen ? 'block' : 'hidden'} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className={`fixed inset-0 z-40 bg-[#20241d]/45 backdrop-blur-sm transition-opacity duration-300 md:hidden ${isDrawerOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`} onClick={() => setIsDrawerOpen(false)} />
        <aside className={`fixed end-0 top-0 z-50 h-dvh w-[84vw] max-w-[340px] overflow-y-auto border-s border-[#dfe3d4] bg-white px-5 py-5 shadow-2xl transition-transform duration-300 md:hidden ${isDrawerOpen ? 'translate-x-0' : 'translate-x-full rtl:-translate-x-full'}`}>
          <div className="flex items-center justify-between gap-3">
            <img src="/images/ijmc/logo-ijmc.png" alt={t('brand.name')} className="h-11 w-auto max-w-[170px] object-contain" />
            <button
              type="button"
              aria-label={t('nav.closeMenu')}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#dfe3d4] text-[#343827]"
              onClick={() => setIsDrawerOpen(false)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <nav className="mt-8 grid gap-2 text-base font-semibold">
            {links.map((link) => (
              <div key={link.to}>
                <div className="flex items-stretch gap-2">
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setIsDrawerOpen(false)}
                    className={({ isActive }) =>
                      `flex-1 ${
                        isActive
                          ? 'rounded-xl bg-[#5d634a] px-4 py-3 text-white shadow'
                          : 'rounded-xl border border-[#dfe3d4] bg-[#f7f8f3] px-4 py-3 text-slate-700'
                      }`
                    }
                  >
                    {t(link.labelKey)}
                  </NavLink>
                  {link.to === '/services' && (
                    <button
                      type="button"
                      aria-label={t('nav.toggleDepartments')}
                      aria-expanded={isMobileServicesOpen}
                      className="inline-flex w-12 items-center justify-center rounded-xl border border-[#dfe3d4] bg-[#f7f8f3] text-[#5d634a]"
                      onClick={() => setIsMobileServicesOpen((current) => !current)}
                    >
                      <svg className={`transition-transform ${isMobileServicesOpen ? 'rotate-180' : ''}`} width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  )}
                </div>
                {link.to === '/services' && isMobileServicesOpen && (
                  <ul className="mt-2 grid gap-1 border-s-2 border-[#dfe3d4] ps-3 text-sm font-medium">
                    {departments.map((department) => (
                      <li key={department.slug}>
                        <NavLink
                          to={`/services/${department.slug}`}
                          className={({ isActive }) =>
                            `block rounded-lg px-3 py-2 ${isActive ? 'bg-[#f1f3ea] text-[#5d634a]' : 'text-slate-600'}`
                          }
                        >
                          {department.name}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </nav>

          <div className="mt-8 rounded-[0.85rem] border border-[#dfe3d4] bg-[#f7f8f3] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{t('footer.bookCard')}</p>
            <a
              href={bookUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-[#5d634a] px-5 py-3 text-sm font-semibold text-white"
              onClick={() => setIsDrawerOpen(false)}
            >
              {t('cta.bookNow')}
            </a>
            <a href={telLink(contactInfo.phonePrimary)} className="mt-3 block text-center text-sm font-semibold text-[#5d634a]" dir="ltr">
              {contactInfo.phonePrimary}
            </a>
          </div>
        </aside>
      </header>

      <div className="mx-auto max-w-7xl px-4 pb-10 pt-0 sm:px-6 sm:pb-14 lg:px-8">

        <Suspense fallback={<div className="min-h-[70vh]" aria-busy="true" />}>
          <Outlet />
        </Suspense>

        <footer className="mt-10 rounded-[0.85rem] border border-[#dfe3d4] bg-[#eef0e6] p-5 shadow-[0_24px_70px_-48px_rgba(32,36,29,0.45)] sm:mt-16 sm:p-8 lg:p-10">
          <div className="grid gap-4 border-b border-[#d8ddcd] pb-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <div className="mb-5 flex items-center">
                <img src="/images/ijmc/logo-ijmc.png" alt={t('brand.name')} className="h-12 w-auto max-w-[190px] object-contain" />
              </div>
              <p className="inline-flex rounded-full border border-[#d8ddcd] bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">
                {t('brand.name')}
              </p>
              <h3 className="mt-4 font-heading text-4xl leading-[1.15] text-[#20241d] md:text-5xl">
                {t('footer.tagline')}
              </h3>
            </div>

            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a href={bookUrl} target="_blank" rel="noreferrer" className="rounded-full bg-[#5d634a] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#343827]">
                {t('cta.chatWhatsApp')}
              </a>
              <a href={telLink(contactInfo.phonePrimary)} dir="ltr" className="rounded-full border border-[#8d9271] px-6 py-3 text-sm font-semibold text-[#5d634a] transition hover:-translate-y-0.5 hover:bg-white">
                {contactInfo.phonePrimary}
              </a>
            </div>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            <article className="surface-panel rounded-[0.85rem] p-6">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">{t('footer.visitUs')}</p>
              <p className="mt-4 text-[1.02rem] leading-relaxed text-slate-700">{contactInfo.location}</p>
              <div className="mt-5 flex flex-wrap gap-2 text-sm font-medium">
                <a href={telLink(contactInfo.phonePrimary)} dir="ltr" className="chip-link">{contactInfo.phonePrimary}</a>
                <a href={telLink(contactInfo.phoneSecondary)} dir="ltr" className="chip-link">{contactInfo.phoneSecondary}</a>
                <a href={`mailto:${contactInfo.email}`} className="chip-link">{contactInfo.email}</a>
              </div>
            </article>

            <article className="surface-panel rounded-[0.85rem] p-6">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">{t('footer.follow')}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="inline-flex items-center gap-2 rounded-full border border-[#d8ddcd] bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-[#8d9271] hover:text-[#5d634a]"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <SocialIcon name={link.name} />
                    <span>{link.name}</span>
                  </a>
                ))}
              </div>
              <a
                href={clinicReview.link}
                target="_blank"
                rel="noreferrer"
                className="mt-5 block rounded-[0.7rem] border border-[#dfe3d4] bg-[#f7f8f3] p-4 text-sm leading-relaxed text-slate-700 transition hover:border-[#8d9271]"
              >
                {t('footer.reviewLine', { score: clinicReview.score, count: clinicReview.count })}
              </a>
            </article>

            <article className="brand-panel rounded-[0.85rem] p-6 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-white/70">{t('footer.hours')}</p>
              <ul className="mt-4 grid gap-3 text-sm">
                {workingHours.map((item) => (
                  <li key={item.day} className="flex items-center justify-between gap-4 border-b border-white/15 pb-3 last:border-b-0 last:pb-0">
                    <span className="text-white/80">{item.day}</span>
                    <span className="font-semibold">{item.time}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="mt-5 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#5d634a] transition hover:bg-[#f1f3ea]">
                {t('cta.planVisit')}
              </Link>
            </article>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-[#d8ddcd] pt-8 lg:grid-cols-4">
            {departmentCategories.map((category) => (
              <div key={category.key}>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">{category.label}</p>
                <ul className="mt-2 grid text-sm text-slate-600">
                  {departments
                    .filter((department) => department.category === category.key)
                    .map((department) => (
                      <li key={department.slug}>
                        <Link to={`/services/${department.slug}`} className="inline-block py-1.5 transition hover:text-[#5d634a]">{department.name}</Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">{t('footer.clinic')}</p>
              <ul className="mt-2 grid text-sm text-slate-600">
                {links.slice(1).map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="inline-block py-1.5 transition hover:text-[#5d634a]">{t(link.labelKey)}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-[#d8ddcd] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; {new Date().getFullYear()} {t('brand.legal')}. {t('footer.rights')}</p>
            <p>{t('brand.city')}</p>
          </div>
        </footer>
      </div>

      <FloatingContact />
    </div>
  )
}
