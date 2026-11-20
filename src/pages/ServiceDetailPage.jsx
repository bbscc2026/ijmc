import { Link, NavLink, useParams } from 'react-router-dom'
import HeroBanner from '../components/HeroBanner'
import SectionTitle from '../components/SectionTitle'
import ContactCtaSection from '../components/home/ContactCtaSection'
import FaqSection from '../components/home/FaqSection'
import { useLanguage } from '../i18n/LanguageContext'
import useContent from '../i18n/useContent'
import NotFoundPage from './NotFoundPage'
import usePageTitle from '../hooks/usePageTitle'

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const { t } = useLanguage()
  const { departments, departmentCategories, getDepartment, getSpecialist, contactInfo, telLink, whatsappLink, workingHours } = useContent()
  const department = getDepartment(slug)
  usePageTitle(department?.name)

  if (!department) return <NotFoundPage />

  const category = departmentCategories.find((item) => item.key === department.category)
  const doctor = getSpecialist(department.doctor)
  const bookingLink = whatsappLink(t('msg.bookDepartment', { name: department.name }))

  return (
    <main className="page-shell flat-shell">
      <section className="section-shell reveal overflow-hidden bg-transparent">
        <HeroBanner
          key={department.slug}
          image={department.image}
          alt={department.name}
          breadcrumbs={[{ label: t('nav.services'), to: '/services' }, { label: department.name }]}
          eyebrow={category?.label}
          title={department.name}
          subtitle={department.summary}
        >
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={bookingLink} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center bg-[#F7F3ED] px-6 text-sm font-medium text-[#241F1B] transition hover:bg-white">
              {t('cta.bookAppointment')}
            </a>
            <a href={telLink(contactInfo.phonePrimary)} dir="ltr" className="inline-flex min-h-11 items-center border border-[#241F1B]/40 px-6 text-sm font-medium text-[#241F1B] transition hover:border-[#241F1B]">
              {contactInfo.phonePrimary}
            </a>
          </div>
        </HeroBanner>
      </section>

      <section className="section-shell reveal overflow-hidden bg-transparent">
        <div className="grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start">
          <div className="grid gap-6">
            <article className="surface-panel p-6 sm:p-8 lg:p-10">
              <p className="eyebrow-pill">{t('detail.overview')}</p>
              <h2 className="section-heading mt-5">{t('detail.about', { name: department.name })}</h2>
              <div className="mt-5 grid gap-4">
                {department.intro.map((paragraph) => (
                  <p key={paragraph} className="section-lead">{paragraph}</p>
                ))}
              </div>
            </article>

            {department.treatments.length > 0 && (
              <article className="surface-panel p-6 sm:p-8 lg:p-10">
                <SectionTitle eyebrow={t('detail.treatments')} title={department.treatmentsTitle ?? t('detail.ourTreatments')} text={department.treatmentsIntro} />
                <div className="grid gap-4 sm:grid-cols-2">
                  {department.treatments.map((treatment, index) => (
                    <div key={treatment.name} className="interactive-lift border border-[#E2DBD0] bg-white p-4 sm:p-6">
                      <p className="text-sm font-light text-[#8D9270]">{String(index + 1).padStart(2, '0')}</p>
                      <h3 className="mt-1 font-heading text-lg sm:mt-2 sm:text-xl text-[#241F1B]">{treatment.name}</h3>
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-[#4D4742]">{treatment.text}</p>
                      {treatment.note && (
                        <p className="mt-3 inline-flex bg-[#EFE9DF] px-3 py-1 text-xs font-semibold text-[#5E6349]">
                          {treatment.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </article>
            )}

            {department.list.length > 0 && (
              <article className="brand-panel p-6 text-white sm:p-8 lg:p-10">
                <p className="brand-label text-white/70">{department.name}</p>
                <h2 className="mt-3 font-heading text-3xl leading-tight md:text-4xl">{department.listTitle}</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {department.list.map((item) => (
                    <li key={item} className="flex items-center gap-3 border border-white/20 bg-white/8 px-4 py-3 text-[0.95rem]">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#5E6349]">
                        <CheckIcon />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            )}
          </div>

          <aside className="grid gap-4 lg:sticky lg:top-28">
            {doctor && (
              <article className="surface-panel grid grid-cols-[104px_1fr] overflow-hidden sm:grid-cols-[160px_1fr] lg:block">
                <div className="h-full overflow-hidden bg-[#EFE9DF] lg:aspect-[4/3] lg:h-auto">
                  <img src={doctor.image} alt={doctor.name} className="h-full w-full object-cover object-top" />
                </div>
                <div className="p-4 sm:p-6">
                  <p className="brand-label text-[#5E6349]">{t('detail.askDoctor')}</p>
                  <h3 className="mt-1 font-heading text-xl text-[#241F1B] sm:mt-2 sm:text-2xl">
                    <Link to={`/specialists/${doctor.slug}`} className="inline-block py-2 transition hover:text-[#5E6349]">{doctor.name}</Link>
                  </h3>
                  <p className="text-sm text-[#4D4742]">{doctor.focus}</p>
                  <a
                    href={whatsappLink(t('msg.bookDoctor', { name: doctor.name }))}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary mt-3 inline-flex w-full justify-center px-3 sm:mt-5"
                  >
                    {t('cta.bookConsultation')}
                  </a>
                </div>
              </article>
            )}

            <nav aria-label={t('detail.allDepartments')} className="surface-panel hidden p-5 lg:block">
              <p className="px-2 brand-label text-[#5E6349]">{t('detail.allDepartments')}</p>
              <ul className="mt-3 grid gap-1">
                {departments.map((item) => (
                  <li key={item.slug}>
                    <NavLink
                      to={`/services/${item.slug}`}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-3 py-2 text-sm font-medium transition ${
                          isActive ? 'bg-[#5E6349] text-white' : 'text-[#4D4742] hover:bg-[#EFE9DF] hover:text-[#5E6349]'
                        }`
                      }
                    >
                      {item.name}
                      <span className="dir-arrow" aria-hidden="true">&rarr;</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <article className="brand-panel p-6 text-white">
              <p className="brand-label text-white/70">{t('detail.needHelp')}</p>
              <a href={telLink(contactInfo.phonePrimary)} dir="ltr" className="mt-3 inline-block font-heading text-2xl">
                {contactInfo.phonePrimary}
              </a>
              <ul className="mt-4 grid gap-2 border-t border-white/15 pt-4 text-sm">
                {workingHours.map((item) => (
                  <li key={item.day} className="flex justify-between gap-3">
                    <span className="text-white/75">{item.day}</span>
                    <span className="font-semibold">{item.time}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="mt-3 inline-flex min-h-11 items-center brand-label text-white/80 transition hover:text-white">
                {t('detail.contactDetails')} <span className="dir-arrow ms-2" aria-hidden="true">&rarr;</span>
              </Link>
            </article>
          </aside>
        </div>
      </section>

      {department.faqs.length > 0 && (
        <FaqSection faqs={department.faqs} eyebrow={t('faq.experts')} title={t('faq.departmentTitle', { name: department.name })} />
      )}

      <ContactCtaSection />
    </main>
  )
}
