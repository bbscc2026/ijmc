import { useEffect } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

export default function usePageTitle(title) {
  const { t } = useLanguage()

  useEffect(() => {
    document.title = title ? `${title} | ${t('page.siteName')}` : t('page.homeTitle')
  }, [title, t])
}
