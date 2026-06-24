import { useEffect, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { clinicReview, contactInfo, socialLinks } from '../data/siteContent'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Specialists', to: '/specialists' },
  { label: 'Contact', to: '/contact' },
]

function navClass({ isActive }) {
  return isActive
    ? 'shrink-0 rounded-lg bg-[#1e3a5f] px-3 py-2 text-white shadow sm:px-4'
    : 'shrink-0 rounded-lg px-3 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:px-4'
}

export default function Layout() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [isDrawerOpen])

  return (
    <div className="min-h-screen bg-[#f6f2ea] text-slate-900">
      <header className="absolute left-0 top-0 z-50 w-full">
        <div className="mx-auto max-w-7xl px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8">
          <div className="rounded-[1.6rem] border border-[#e5dccf] bg-white/92 px-3 py-3 shadow-[0_18px_36px_-30px_rgba(34,24,14,0.42)] backdrop-blur lg:px-6">
            <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
              <NavLink to="/" className="flex items-center">
                <img src="/images/ijmc/logo-ijmc.png" alt="IJ Medical Center logo" className="h-10 w-auto max-w-[150px] object-contain sm:h-12 sm:max-w-[180px]" />
              </NavLink>
              <nav className="hidden items-center gap-1 rounded-xl border border-[#e7ddce] bg-[#f7f2e9] p-1 text-sm font-semibold md:flex">
                {links.map((link) => (
                  <NavLink key={link.to} to={link.to} className={navClass} end={link.to === '/'}>
                    {link.label}
                  </NavLink>
                ))}
              </nav>
              <div className="flex items-center gap-2">
                <a
                  href={contactInfo.whatsappUrl}
                  className="hidden rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 sm:inline-flex"
                >
                  Book Now
                </a>
                <button
                  type="button"
                  aria-label={isDrawerOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={isDrawerOpen}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-sm md:hidden"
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

        <div className={`fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-sm transition-opacity duration-300 md:hidden ${isDrawerOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`} onClick={() => setIsDrawerOpen(false)} />
        <aside className={`fixed right-0 top-0 z-50 h-dvh w-[84vw] max-w-[340px] border-l border-slate-200 bg-white px-5 py-5 shadow-2xl transition-transform duration-300 md:hidden ${isDrawerOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex items-center justify-between gap-3">
            <img src="/images/ijmc/logo-ijmc.png" alt="IJ Medical Center logo" className="h-11 w-auto max-w-[170px] object-contain" />
            <button
              type="button"
              aria-label="Close menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-900"
              onClick={() => setIsDrawerOpen(false)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <nav className="mt-8 grid gap-2 text-base font-semibold">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setIsDrawerOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? 'rounded-xl bg-[#1e3a5f] px-4 py-3 text-white shadow'
                    : 'rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-700'
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-8 rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Book Appointment</p>
            <a
              href={contactInfo.whatsappUrl}
              className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
              onClick={() => setIsDrawerOpen(false)}
            >
              Book Now
            </a>
            <a href="tel:+971523335809" className="mt-3 block text-center text-sm font-semibold text-[#1e3a5f]">
              +971 52 333 5809
            </a>
          </div>
        </aside>
      </header>

      <div className="mx-auto max-w-7xl px-4 pb-10 pt-0 sm:px-6 sm:pb-14 lg:px-8">

        <Outlet />

        <footer className="mt-10 rounded-[1.7rem] border border-[#e5dccf] bg-white p-5 shadow-[0_20px_40px_-34px_rgba(32,24,15,0.35)] sm:mt-16 sm:p-8">
          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-4 flex items-center">
                <img src="/images/ijmc/logo-ijmc.png" alt="IJ Medical Center logo" className="h-12 w-auto max-w-[190px] object-contain" />
              </div>
              <h3 className="font-heading text-3xl text-slate-900">Contact Us</h3>
              <p className="mt-3 text-slate-600">{contactInfo.location}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-sm font-medium">
                <a href="tel:+971523335809" className="chip-link">{contactInfo.phonePrimary}</a>
                <a href="tel:+97165370008" className="chip-link">{contactInfo.phoneSecondary}</a>
                <a href="mailto:info@ijmc.ae" className="chip-link">{contactInfo.email}</a>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Follow IJMC</p>
              <div className="mt-3 flex flex-wrap gap-2 text-sm font-semibold">
                {socialLinks.map((link) => (
                  <a key={link.name} href={link.href} className="chip-link" target="_blank" rel="noreferrer">
                    {link.name}
                  </a>
                ))}
              </div>
              <a
                href={clinicReview.link}
                target="_blank"
                rel="noreferrer"
                className="mt-5 block rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700"
              >
                <span className="font-bold text-slate-900">{clinicReview.score}</span> based on {clinicReview.basedOn} via {clinicReview.source}
              </a>
              <p className="mt-4 text-sm text-slate-500">To receive updates, provide your email below.</p>
              <form className="mt-3 flex gap-2" onSubmit={(event) => event.preventDefault()}>
                <input
                  type="email"
                  placeholder="Your e-mail"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
                <button type="submit" className="btn-primary">Send</button>
              </form>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
