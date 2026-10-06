import { Suspense, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import useContent from '../i18n/useContent'
import FloatingContact from './FloatingContact'
import SiteFooter from './SiteFooter'
import ScrollProgress from './ScrollProgress'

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
  const { departments, departmentCategories, contactInfo, telLink, whatsappLink } = useContent()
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
                  className="btn-shine hidden rounded-full bg-[#5d634a] px-5 py-2 text-sm font-semibold text-white shadow-[0_16px_30px_-24px_rgba(93,99,74,0.8)] transition hover:-translate-y-0.5 hover:bg-[#343827] sm:inline-flex"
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
      </div>

      <SiteFooter />
      <ScrollProgress />
      <FloatingContact />
    </div>
  )
}
