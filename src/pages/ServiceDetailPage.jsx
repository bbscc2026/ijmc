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
          heightClass="h-[320px] md:h-[420px]"
        >
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={bookingLink} target="_blank" rel="noreferrer" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#343827] transition hover:-translate-y-0.5 hover:bg-[#f1f3ea]">
              {t('cta.bookAppointment')}
            </a>
            <a href={telLink(contactInfo.phonePrimary)} dir="ltr" className="rounded-full border border-white/45 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/16">
              {contactInfo.phonePrimary}
            </a>
          </div>
        </HeroBanner>
      </section>

      <section className="section-shell reveal overflow-hidden bg-transparent">
        <div className="grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start">
          <div className="grid gap-6">
            <article className="surface-panel rounded-[0.85rem] p-6 sm:p-8 lg:p-10">
              <p className="eyebrow-pill">{t('detail.overview')}</p>
              <h2 className="section-heading mt-5">{t('detail.about', { name: department.name })}</h2>
              <div className="mt-5 grid gap-4">
                {department.intro.map((paragraph) => (
                  <p key={paragraph} className="section-lead">{paragraph}</p>
                ))}
              </div>
            </article>

            {department.treatments.length > 0 && (
              <article className="surface-panel rounded-[0.85rem] p-6 sm:p-8 lg:p-10">
                <SectionTitle eyebrow={t('detail.treatments')} title={department.treatmentsTitle ?? t('detail.ourTreatments')} text={department.treatmentsIntro} />
                <div className="grid gap-4 sm:grid-cols-2">
                  {department.treatments.map((treatment, index) => (
                    <div key={treatment.name} className="interactive-lift rounded-[0.85rem] border border-[#d8ddcd] bg-white p-4 sm:p-6">
                      <p className="text-sm font-light text-[#8d9271]">{String(index + 1).padStart(2, '0')}</p>
                      <h3 className="mt-1 font-heading text-lg sm:mt-2 sm:text-xl text-[#20241d]">{treatment.name}</h3>
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-600">{treatment.text}</p>
                      {treatment.note && (
                        <p className="mt-3 inline-flex rounded-full bg-[#f1f3ea] px-3 py-1 text-xs font-semibold text-[#5d634a]">
                          {treatment.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </article>
            )}

            {department.list.length > 0 && (
              <article className="brand-panel rounded-[0.85rem] p-6 text-white sm:p-8 lg:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-white/70">{department.name}</p>
                <h2 className="mt-3 font-heading text-3xl leading-tight md:text-4xl">{department.listTitle}</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {department.list.map((item) => (
                    <li key={item} className="flex items-center gap-3 rounded-[0.65rem] border border-white/20 bg-white/8 px-4 py-3 text-[0.95rem]">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#5d634a]">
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
              <article className="surface-panel grid grid-cols-[104px_1fr] overflow-hidden rounded-[0.85rem] sm:grid-cols-[160px_1fr] lg:block">
                <div className="h-full overflow-hidden bg-[#e9ebe3] lg:aspect-[4/3] lg:h-auto">
                  <img src={doctor.image} alt={doctor.name} className="h-full w-full object-cover object-top" />
                </div>
                <div className="p-4 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">{t('detail.askDoctor')}</p>
                  <h3 className="mt-1 font-heading text-xl text-[#20241d] sm:mt-2 sm:text-2xl">
                    <Link to={`/specialists/${doctor.slug}`} className="transition hover:text-[#5d634a]">{doctor.name}</Link>
                  </h3>
                  <p className="text-sm text-slate-600">{doctor.focus}</p>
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

            <nav aria-label={t('detail.allDepartments')} className="surface-panel hidden rounded-[0.85rem] p-5 lg:block">
              <p className="px-2 text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">{t('detail.allDepartments')}</p>
              <ul className="mt-3 grid gap-1">
                {departments.map((item) => (
                  <li key={item.slug}>
                    <NavLink
                      to={`/services/${item.slug}`}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition ${
                          isActive ? 'bg-[#5d634a] text-white' : 'text-slate-700 hover:bg-[#f1f3ea] hover:text-[#5d634a]'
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

            <article className="brand-panel rounded-[0.85rem] p-6 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-white/70">{t('detail.needHelp')}</p>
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
              <Link to="/contact" className="mt-5 inline-flex text-xs font-bold uppercase tracking-[0.15em] text-white/80 transition hover:text-white">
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
