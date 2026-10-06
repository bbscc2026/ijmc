import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/LanguageContext'

export default function NotFoundPage() {
  const { t } = useLanguage()
  usePageTitle(t('page.notFound'))
  return (
    <main className="page-shell flat-shell">
      <section className="section-shell reveal overflow-hidden bg-transparent">
        <div className="surface-panel rounded-[0.85rem] p-8 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#5d634a]">404</p>
          <h1 className="mt-2 font-heading text-5xl text-[#20241d]">{t('notFound.title')}</h1>
          <p className="mx-auto mt-4 max-w-xl text-slate-600">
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
