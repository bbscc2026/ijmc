import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/LanguageContext'

export default function NotFoundPage() {
  const { t } = useLanguage()
  usePageTitle(t('page.notFound'))
  return (
    <main className="page-shell flat-shell">
      <section className="section-shell reveal overflow-hidden bg-transparent">
        <div className="surface-panel p-8 text-center">
          <p className="brand-label text-[#5E6349]">404</p>
          <h1 className="mt-2 font-heading text-5xl text-[#241F1B]">{t('notFound.title')}</h1>
          <p className="mx-auto mt-4 max-w-xl text-[#4D4742]">
            {t('notFound.text')}
          </p>
          <Link to="/" className="btn-primary mt-8 inline-flex">
            {t('cta.backHome')}
          </Link>
        </div>
      </section>
    </main>
  )
}
