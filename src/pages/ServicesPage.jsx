import { Link } from 'react-router-dom'
import HeroBanner from '../components/HeroBanner'
import SectionTitle from '../components/SectionTitle'
import ContactCtaSection from '../components/home/ContactCtaSection'
import usePageTitle from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/LanguageContext'
import useContent from '../i18n/useContent'

export default function ServicesPage() {
  const { t } = useLanguage()
  const { departments, departmentCategories, servicesIntro } = useContent()
  usePageTitle(t('page.services'))

  return (
    <main className="page-shell flat-shell">
      <section className="section-shell reveal overflow-hidden bg-transparent">
        <HeroBanner
          image="/images/ijmc/photos/patient-chair-smile.webp"
          breadcrumbs={[{ label: t('nav.services') }]}
          eyebrow={t('services.eyebrow')}
          title={t('services.pageTitle')}
          subtitle={servicesIntro}
        />
      </section>

      <section className="section-shell reveal overflow-hidden bg-transparent">
        <SectionTitle eyebrow={t('services.departments')} title={t('services.listTitle')} text={t('services.listText')} />

        <div className="grid gap-12">
          {departmentCategories.map((category) => (
            <div key={category.key}>
              <div className="mb-5 flex items-center gap-4">
                <h3 className="font-heading text-2xl text-[#241F1B]">{category.label}</h3>
                <span className="h-px flex-1 bg-[#E2DBD0]" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {departments
                  .filter((department) => department.category === category.key)
                  .map((department) => (
                    <Link
                      key={department.slug}
                      to={`/services/${department.slug}`}
                      className="group interactive-lift flex flex-col overflow-hidden border border-[#E2DBD0] bg-white"
                    >
                      <div className="aspect-[16/9] overflow-hidden bg-[#EFE9DF]">
                        <img
                          src={department.image}
                          alt={department.name}
                          loading="lazy"
                          className="h-full w-full object-cover object-[50%_30%] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <h4 className="font-heading text-2xl text-[#241F1B]">{department.name}</h4>
                        <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-[#4D4742]">{department.summary}</p>
                        <span className="mt-5 inline-flex items-center gap-2 brand-label text-[#5E6349] transition-colors group-hover:text-[#241F1B]">
                          {t('cta.viewDepartment')} <span className="dir-arrow" aria-hidden="true">&rarr;</span>
                        </span>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <ContactCtaSection />
    </main>
  )
}
