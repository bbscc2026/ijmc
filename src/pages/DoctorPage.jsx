import { Link, useParams } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'
import ContactCtaSection from '../components/home/ContactCtaSection'
import usePageTitle from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/LanguageContext'
import useContent from '../i18n/useContent'
import NotFoundPage from './NotFoundPage'

export default function DoctorPage() {
  const { slug } = useParams()
  const { t } = useLanguage()
  const { specialists, departments, getSpecialist, whatsappLink, contactInfo, telLink } = useContent()
  const doctor = getSpecialist(slug)
  usePageTitle(doctor?.name)

  if (!doctor) return <NotFoundPage />

  const doctorDepartments = departments.filter((department) => department.doctor === doctor.slug)
  const others = specialists.filter((item) => item.slug !== doctor.slug).slice(0, 3)

  return (
    <main className="page-shell flat-shell">
      <section className="section-shell reveal overflow-hidden bg-transparent">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
          <Link to="/" className="py-1 transition hover:text-[#5d634a]">{t('nav.home')}</Link>
          <span aria-hidden="true">/</span>
          <Link to="/specialists" className="py-1 transition hover:text-[#5d634a]">{t('nav.specialists')}</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#20241d]">{doctor.name}</span>
        </nav>

        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative min-h-[380px] overflow-hidden rounded-[0.85rem] bg-[#e9ebe3] shadow-[0_24px_70px_-46px_rgba(32,36,29,0.55)]">
            <img src={doctor.image} alt={doctor.name} className="absolute inset-0 h-full w-full object-cover object-top" />
          </div>

          <article className="surface-panel flex flex-col rounded-[0.85rem] p-6 sm:p-8 lg:p-10">
            <p className="eyebrow-pill">{doctor.focus}</p>
            <h1 className="section-heading mt-5">{doctor.name}</h1>
            <p className="section-lead mt-4">{t('doctorPage.intro', { name: doctor.name, focus: doctor.focus })}</p>

            <div className="mt-8 grid gap-6 border-t border-[#dfe3d4] pt-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">{t('doctorPage.expertise')}</p>
                <ul className="mt-3 grid gap-2 text-[0.98rem] text-slate-700">
                  {doctor.treatments.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8d9271]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              {doctorDepartments.length > 0 && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">{t('doctorPage.departments')}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {doctorDepartments.map((department) => (
                      <Link key={department.slug} to={`/services/${department.slug}`} className="chip-link text-sm font-semibold">
                        {department.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <a
                href={whatsappLink(t('msg.bookDoctor', { name: doctor.name }))}
                target="_blank"
                rel="noreferrer"
                className="btn-primary inline-flex"
              >
                {t('cta.bookWith', { name: doctor.name })}
              </a>
              <a href={telLink(contactInfo.phonePrimary)} dir="ltr" className="btn-secondary inline-flex">
                {contactInfo.phonePrimary}
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="section-shell reveal overflow-hidden bg-transparent">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle eyebrow={t('specialistsPage.listEyebrow')} title={t('doctorPage.other')} />
          <Link to="/specialists" className="btn-secondary mb-8 inline-flex w-fit">
            {t('cta.meetSpecialists')}
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {others.map((item) => (
            <Link
              key={item.slug}
              to={`/specialists/${item.slug}`}
              className="group interactive-lift flex items-center gap-4 rounded-[0.85rem] border border-[#d8ddcd] bg-white p-4"
            >
              <img src={item.image} alt={item.name} loading="lazy" className="h-16 w-16 shrink-0 rounded-full object-cover object-top" />
              <span>
                <span className="block font-heading text-lg text-[#20241d] transition group-hover:text-[#5d634a]">{item.name}</span>
                <span className="block text-sm text-slate-600">{item.focus}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <ContactCtaSection />
    </main>
  )
}
