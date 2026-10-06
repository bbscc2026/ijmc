import { Link } from 'react-router-dom'
import HeroBanner from '../components/HeroBanner'
import SectionTitle from '../components/SectionTitle'
import ContactCtaSection from '../components/home/ContactCtaSection'
import usePageTitle from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/LanguageContext'
import useContent from '../i18n/useContent'

export default function SpecialistsPage() {
  const { t } = useLanguage()
  const { specialists, departments, destinationText, whatsappLink } = useContent()
  usePageTitle(t('page.specialists'))

  return (
    <main className="page-shell flat-shell">
      <section className="section-shell reveal overflow-hidden bg-transparent">
        <HeroBanner
          image="/images/ijmc/clinic-lounge.webp"
          breadcrumbs={[{ label: t('nav.specialists') }]}
          eyebrow={t('specialistsPage.eyebrow')}
          title={t('specialistsPage.title')}
          subtitle={t('specialistsPage.subtitle')}
          heightClass="h-[300px] md:h-[400px]"
        />
      </section>

      <section className="section-shell reveal overflow-hidden bg-transparent">
        <SectionTitle eyebrow={t('specialistsPage.listEyebrow')} title={t('specialistsPage.listTitle')} text={destinationText} />

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {specialists.map((doctor) => {
            const doctorDepartments = departments.filter((department) => department.doctor === doctor.slug)

            return (
              <article key={doctor.slug} className="interactive-lift flex flex-col overflow-hidden rounded-[0.85rem] border border-[#d8ddcd] bg-white">
                <Link to={`/specialists/${doctor.slug}`} className="group block aspect-[4/3.4] overflow-hidden bg-[#e9ebe3]">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">{doctor.focus}</p>
                  <h2 className="mt-2 font-heading text-2xl text-[#20241d]">
                    <Link to={`/specialists/${doctor.slug}`} className="transition hover:text-[#5d634a]">{doctor.name}</Link>
                  </h2>
                  <ul className="mt-4 grid gap-2 border-t border-[#dfe3d4] pt-4 text-[0.95rem] text-slate-600">
                    {doctor.treatments.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8d9271]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  {doctorDepartments.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {doctorDepartments.map((department) => (
                        <Link key={department.slug} to={`/services/${department.slug}`} className="chip-link text-xs font-semibold">
                          {department.name}
                        </Link>
                      ))}
                    </div>
                  )}
                  <div className="mt-auto grid grid-cols-2 gap-2 pt-6">
                    <Link to={`/specialists/${doctor.slug}`} className="btn-secondary inline-flex justify-center px-3 text-center">
                      {t('cta.viewProfile')}
                    </Link>
                    <a
                      href={whatsappLink(t('msg.bookDoctor', { name: doctor.name }))}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary inline-flex justify-center px-3 text-center"
                    >
                      {t('cta.bookNow')}
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <ContactCtaSection />
    </main>
  )
}
