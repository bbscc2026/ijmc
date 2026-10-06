import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import useContent from '../i18n/useContent'
import SocialIcon from './SocialIcon'

const pageLinks = [
  { labelKey: 'nav.home', to: '/' },
  { labelKey: 'nav.about', to: '/about' },
  { labelKey: 'nav.services', to: '/services' },
  { labelKey: 'nav.specialists', to: '/specialists' },
  { labelKey: 'nav.gallery', to: '/gallery' },
  { labelKey: 'nav.contact', to: '/contact' },
]

function ColumnTitle({ children }) {
  return <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">{children}</h3>
}

const linkClass = 'inline-block py-1 text-sm text-white/70 transition hover:text-white'

export default function SiteFooter() {
  const { t } = useLanguage()
  const { departments, contactInfo, socialLinks, clinicReview, workingHours, telLink, whatsappLink } = useContent()

  return (
    <footer className="bg-[#2c3023] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.3fr_0.7fr_1fr_1.2fr] lg:gap-12 lg:px-8 lg:py-16">
        {/* Brand */}
        <div>
          <Link to="/" className="inline-flex rounded-xl bg-white px-4 py-2.5">
            <img src="/images/ijmc/logo-ijmc.png" alt={t('brand.name')} className="h-10 w-auto" />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">{t('footer.about')}</p>
          <div className="mt-6 flex gap-2">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={link.name}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-white hover:bg-white hover:text-[#2c3023]"
              >
                <SocialIcon name={link.name} />
              </a>
            ))}
          </div>
          <a
            href={clinicReview.link}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 py-1 text-sm text-white/70 transition hover:text-white"
          >
            <span className="tracking-[0.1em] text-[#e9d9a6]">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
            {t('footer.reviewLine', { score: clinicReview.score, count: clinicReview.count })}
          </a>
        </div>

        {/* Pages */}
        <div>
          <ColumnTitle>{t('footer.quickLinks')}</ColumnTitle>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-1">
            {pageLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={linkClass}>{t(link.labelKey)}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Departments */}
        <div>
          <ColumnTitle>{t('footer.departments')}</ColumnTitle>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-1">
            {departments.map((department) => (
              <li key={department.slug}>
                <Link to={`/services/${department.slug}`} className={linkClass}>{department.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <ColumnTitle>{t('footer.contact')}</ColumnTitle>
          <ul className="mt-4 grid gap-4 text-sm text-white/70">
            <li className="leading-relaxed">{contactInfo.location}</li>
            <li className="grid">
              <a href={telLink(contactInfo.phonePrimary)} dir="ltr" className="w-fit py-1 transition hover:text-white">{contactInfo.phonePrimary}</a>
              <a href={telLink(contactInfo.phoneSecondary)} dir="ltr" className="w-fit py-1 transition hover:text-white">{contactInfo.phoneSecondary}</a>
              <a href={`mailto:${contactInfo.email}`} className="w-fit py-1 transition hover:text-white">{contactInfo.email}</a>
            </li>
            <li className="border-t border-white/10 pt-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-white">{t('footer.hours')}</p>
              {workingHours.map((item) => (
                <p key={item.day} className="mt-2 flex justify-between gap-4">
                  <span>{item.day}</span>
                  <span className="text-white">{item.time}</span>
                </p>
              ))}
            </li>
          </ul>
          <a
            href={whatsappLink(t('msg.bookGeneral'))}
            target="_blank"
            rel="noreferrer"
            className="btn-shine mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#2c3023] transition hover:bg-[#f1f3ea]"
          >
            {t('cta.bookAppointment')}
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>&copy; {new Date().getFullYear()} {t('brand.legal')}. {t('footer.rights')}</p>
          <p>{t('brand.city')}</p>
        </div>
      </div>
    </footer>
  )
}
