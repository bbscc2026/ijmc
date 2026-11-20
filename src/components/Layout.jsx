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
    ? 'relative shrink-0 px-3 py-2 text-[#241F1B] after:absolute after:bottom-0 after:left-1/2 after:h-1.5 after:w-1.5 after:-translate-x-1/2 after:rounded-full after:bg-[#8D9270]'
    : 'relative shrink-0 px-3 py-2 text-[#4D4742] transition hover:text-[#241F1B]'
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
    <div className="min-h-screen bg-[#F7F3ED] pb-16 text-[#241F1B] md:pb-0">
      <header className={`sticky top-0 z-50 w-full border-b bg-[#F7F3ED]/95 backdrop-blur transition-colors duration-300 ${isScrolled ? 'border-[#E2DBD0]' : 'border-transparent'}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className={`transition-[padding] duration-300 ${isScrolled ? 'py-2' : 'py-2 md:py-4'}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
              <NavLink to="/" className="flex items-center">
                <img src="/images/ijmc/logo-ijmc-sage.png" alt={t('brand.name')} className="h-10 w-auto max-w-[150px] object-contain sm:h-12 sm:max-w-[180px]" />
              </NavLink>
              <nav className="hidden items-center gap-1 text-[0.95rem] font-medium md:flex">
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
                        <div className="grid grid-cols-3 gap-5 border border-[#E2DBD0] bg-white p-5">
                          {departmentCategories.map((category) => (
                            <div key={category.key}>
                              <p className="px-2 brand-label text-[#5E6349]">{category.label}</p>
                              <ul className="mt-2 grid gap-0.5">
                                {departments
                                  .filter((department) => department.category === category.key)
                                  .map((department) => (
                                    <li key={department.slug}>
                                      <Link
                                        to={`/services/${department.slug}`}
                                        className="block px-2 py-1.5 text-sm font-medium text-[#4D4742] transition hover:bg-[#EFE9DF] hover:text-[#5E6349]"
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
                  className="inline-flex h-10 items-center justify-center border border-[#BDB4A7] px-4 text-sm font-medium text-[#241F1B] transition hover:border-[#5E6349] hover:text-[#5E6349]"
                >
                  {t('nav.language')}
                </button>
                <a
                  href={bookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden h-10 items-center bg-[#5E6349] px-5 text-sm font-medium text-[#F7F3ED] transition hover:bg-[#241F1B] sm:inline-flex"
                >
                  {t('cta.bookNow')}
                </a>
                <button
                  type="button"
                  aria-label={isDrawerOpen ? t('nav.closeMenu') : t('nav.openMenu')}
                  aria-expanded={isDrawerOpen}
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#BDB4A7] text-[#241F1B] md:hidden"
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

        <div className={`fixed inset-0 z-40 bg-[#241F1B]/45 backdrop-blur-sm transition-opacity duration-300 md:hidden ${isDrawerOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`} onClick={() => setIsDrawerOpen(false)} />
        <aside className={`fixed end-0 top-0 z-50 h-dvh w-[84vw] max-w-[340px] overflow-y-auto border-s border-[#E2DBD0] bg-white px-5 py-5 transition-transform duration-300 md:hidden ${isDrawerOpen ? 'translate-x-0' : 'translate-x-full rtl:-translate-x-full'}`}>
          <div className="flex items-center justify-between gap-3">
            <img src="/images/ijmc/logo-ijmc-sage.png" alt={t('brand.name')} className="h-11 w-auto max-w-[170px] object-contain" />
            <button
              type="button"
              aria-label={t('nav.closeMenu')}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#BDB4A7] text-[#241F1B]"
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
                          ? 'bg-[#5E6349] px-4 py-3 text-[#F7F3ED]'
                          : 'border border-[#E2DBD0] bg-[#F7F3ED] px-4 py-3 text-[#4D4742]'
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
                      className="inline-flex w-12 items-center justify-center border border-[#E2DBD0] bg-[#F7F3ED] text-[#5E6349]"
                      onClick={() => setIsMobileServicesOpen((current) => !current)}
                    >
                      <svg className={`transition-transform ${isMobileServicesOpen ? 'rotate-180' : ''}`} width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  )}
                </div>
                {link.to === '/services' && isMobileServicesOpen && (
                  <ul className="mt-2 grid gap-1 border-s-2 border-[#E2DBD0] ps-3 text-sm font-medium">
                    {departments.map((department) => (
                      <li key={department.slug}>
                        <NavLink
                          to={`/services/${department.slug}`}
                          className={({ isActive }) =>
                            `block px-3 py-2 ${isActive ? 'bg-[#EFE9DF] text-[#5E6349]' : 'text-[#4D4742]'}`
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

          <div className="mt-8 border border-[#E2DBD0] bg-[#F7F3ED] p-4">
            <p className="brand-label text-[#6B635B]">{t('footer.bookCard')}</p>
            <a
              href={bookUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex w-full items-center justify-center bg-[#5E6349] px-5 py-3 text-sm font-semibold text-white"
              onClick={() => setIsDrawerOpen(false)}
            >
              {t('cta.bookNow')}
            </a>
            <a href={telLink(contactInfo.phonePrimary)} className="mt-2 flex min-h-11 items-center justify-center text-sm font-semibold text-[#5E6349]" dir="ltr">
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
