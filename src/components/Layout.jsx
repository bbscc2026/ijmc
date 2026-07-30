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
    ? 'shrink-0 rounded-lg bg-[#8d9271] px-3 py-2 text-white shadow-[0_12px_28px_-20px_rgba(93,99,74,0.9)] sm:px-4'
    : 'shrink-0 rounded-lg px-3 py-2 text-slate-600 transition hover:bg-[#f1f3ea] hover:text-[#5d634a] sm:px-4'
}

function SocialIcon({ name }) {
  const normalized = name.toLowerCase()

  if (normalized.includes('instagram')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
      </svg>
    )
  }

  if (normalized.includes('facebook')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M13.8 20V12.3H16.3L16.7 9.3H13.8V7.5C13.8 6.6 14.1 6 15.4 6H16.8V3.3C16.5 3.2 15.7 3.1 14.7 3.1C12.5 3.1 11 4.4 11 7V9.3H8.6V12.3H11V20H13.8Z" fill="currentColor" />
      </svg>
    )
  }

  if (normalized.includes('tiktok')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M15.8 4.3C16.2 5.5 17.2 6.8 18.9 7.2V10.1C17.6 10.1 16.5 9.8 15.5 9.2V14.5C15.5 17.2 13.3 19.3 10.7 19.3C8 19.3 5.9 17.2 5.9 14.5C5.9 11.8 8 9.7 10.7 9.7C11 9.7 11.3 9.7 11.6 9.8V12.6C11.3 12.5 11 12.4 10.7 12.4C9.5 12.4 8.6 13.3 8.6 14.5C8.6 15.7 9.5 16.6 10.7 16.6C11.8 16.6 12.8 15.7 12.8 14.5V4.3H15.8Z" fill="currentColor" />
      </svg>
    )
  }

  if (normalized.includes('snapchat')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M12 4.6C14.6 4.6 16.7 6.7 16.7 9.3C16.7 10.2 16.9 11 17.4 11.6C17.8 12.1 18.4 12.5 19.1 12.7C18.8 13.4 18.2 13.9 17.4 14.1C17.2 14.2 17.1 14.4 17 14.6C16.8 15.4 16.1 16 15.3 16.1C14.8 16.2 14.4 16.4 14.1 16.7C13.5 17.2 12.8 17.4 12 17.4C11.2 17.4 10.5 17.2 9.9 16.7C9.6 16.4 9.2 16.2 8.7 16.1C7.9 16 7.2 15.4 7 14.6C6.9 14.4 6.8 14.2 6.6 14.1C5.8 13.9 5.2 13.4 4.9 12.7C5.6 12.5 6.2 12.1 6.6 11.6C7.1 11 7.3 10.2 7.3 9.3C7.3 6.7 9.4 4.6 12 4.6Z" fill="currentColor" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4" fill="currentColor" />
    </svg>
  )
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
    <div className="min-h-screen bg-[#f7f8f3] text-slate-900">
      <header className="sticky left-0 top-0 z-50 w-full bg-white/90 py-2 backdrop-blur-xl md:absolute md:bg-transparent md:py-0 md:backdrop-blur-none">
        <div className="mx-auto max-w-7xl px-3 pt-0 sm:px-6 sm:pt-0 lg:px-8">
          <div className="rounded-[0.85rem] border border-[#dfe3d4] bg-white/92 px-3 py-2 shadow-[0_18px_44px_-34px_rgba(32,36,29,0.42)] backdrop-blur-xl md:py-3 md:shadow-none lg:px-6">
            <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
              <NavLink to="/" className="flex items-center">
                <img src="/images/ijmc/logo-ijmc.png" alt="IJ Medical Center logo" className="h-10 w-auto max-w-[150px] object-contain sm:h-12 sm:max-w-[180px]" />
              </NavLink>
              <nav className="hidden items-center gap-1 rounded-xl border border-[#dfe3d4] bg-[#f5f6f1] p-1 text-sm font-semibold md:flex">
                {links.map((link) => (
                  <NavLink key={link.to} to={link.to} className={navClass} end={link.to === '/'}>
                    {link.label}
                  </NavLink>
                ))}
              </nav>
              <div className="flex items-center gap-2">
                <a
                  href={contactInfo.whatsappUrl}
                  className="hidden rounded-full bg-[#8d9271] px-5 py-2 text-sm font-semibold text-white shadow-[0_16px_30px_-24px_rgba(93,99,74,0.8)] transition hover:-translate-y-0.5 hover:bg-[#5d634a] sm:inline-flex"
                >
                  Book Now
                </a>
                <button
                  type="button"
                  aria-label={isDrawerOpen ? 'Close menu' : 'Open menu'}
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
        <aside className={`fixed right-0 top-0 z-50 h-dvh w-[84vw] max-w-[340px] border-l border-[#dfe3d4] bg-white px-5 py-5 shadow-2xl transition-transform duration-300 md:hidden ${isDrawerOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex items-center justify-between gap-3">
            <img src="/images/ijmc/logo-ijmc.png" alt="IJ Medical Center logo" className="h-11 w-auto max-w-[170px] object-contain" />
            <button
              type="button"
              aria-label="Close menu"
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
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setIsDrawerOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? 'rounded-xl bg-[#8d9271] px-4 py-3 text-white shadow'
                    : 'rounded-xl border border-[#dfe3d4] bg-[#f7f8f3] px-4 py-3 text-slate-700'
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-8 rounded-[0.85rem] border border-[#dfe3d4] bg-[#f7f8f3] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Book Appointment</p>
            <a
              href={contactInfo.whatsappUrl}
              className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-[#8d9271] px-5 py-3 text-sm font-semibold text-white"
              onClick={() => setIsDrawerOpen(false)}
            >
              Book Now
            </a>
            <a href="tel:+971523335809" className="mt-3 block text-center text-sm font-semibold text-[#5d634a]">
              +971 52 333 5809
            </a>
          </div>
        </aside>
      </header>

      <div className="mx-auto max-w-7xl px-4 pb-10 pt-0 sm:px-6 sm:pb-14 lg:px-8">

        <Outlet />

        <footer className="mt-10 rounded-[0.85rem] border border-[#dfe3d4] bg-[#eef0e6] p-5 shadow-[0_24px_70px_-48px_rgba(32,36,29,0.45)] sm:mt-16 sm:p-8 lg:p-10">
          <div className="grid gap-4 border-b border-[#d8ddcd] pb-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <div className="mb-5 flex items-center">
                <img src="/images/ijmc/logo-ijmc.png" alt="IJ Medical Center logo" className="h-12 w-auto max-w-[190px] object-contain" />
              </div>
              <p className="inline-flex rounded-full border border-[#d8ddcd] bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">
                IJ Medical Center
              </p>
              <h3 className="mt-4 font-heading text-4xl leading-[1.05] text-[#20241d] md:text-5xl">
                Let&apos;s plan your next visit.
              </h3>
            </div>

            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a href={contactInfo.whatsappUrl} className="rounded-full bg-[#8d9271] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#5d634a]">
                Book on WhatsApp
              </a>
              <a href={`tel:${contactInfo.phonePrimary.replace(/\s/g, '')}`} className="rounded-full border border-[#8d9271] px-6 py-3 text-sm font-semibold text-[#5d634a] transition hover:-translate-y-0.5 hover:bg-white">
                {contactInfo.phonePrimary}
              </a>
            </div>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            <article className="surface-panel rounded-[0.85rem] p-6">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">Visit Us</p>
              <p className="mt-4 text-[1.02rem] leading-relaxed text-slate-700">{contactInfo.location}</p>
              <div className="mt-5 flex flex-wrap gap-2 text-sm font-medium">
                <a href={`tel:${contactInfo.phonePrimary.replace(/\s/g, '')}`} className="chip-link">{contactInfo.phonePrimary}</a>
                <a href={`tel:${contactInfo.phoneSecondary.replace(/\s/g, '')}`} className="chip-link">{contactInfo.phoneSecondary}</a>
                <a href={`mailto:${contactInfo.email}`} className="chip-link">{contactInfo.email}</a>
              </div>
            </article>

            <article className="surface-panel rounded-[0.85rem] p-6">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">Follow IJMC</p>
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
                <span className="font-bold text-slate-900">{clinicReview.score}</span> based on {clinicReview.basedOn} via {clinicReview.source}
              </a>
            </article>

            <article className="brand-panel rounded-[0.85rem] p-6 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-white/70">Newsletter</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-100">
                To receive updates, provide your email below.
              </p>
              <form className="mt-5 flex gap-2" onSubmit={(event) => event.preventDefault()}>
                <input
                  type="email"
                  placeholder="Your e-mail"
                  className="w-full rounded-[0.65rem] border border-white/25 bg-white/10 px-3 py-2.5 text-sm text-white placeholder:text-white/60"
                />
                <button type="submit" className="rounded-[0.65rem] bg-white px-4 py-2.5 text-sm font-semibold text-[#5d634a] transition hover:bg-[#f1f3ea]">
                  Send
                </button>
              </form>
            </article>
          </div>
        </footer>
      </div>
    </div>
  )
}
