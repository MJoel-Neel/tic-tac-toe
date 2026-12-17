import { Link } from 'react-router'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useI18n } from '../i18n'

export default function NotFound() {
  const { t } = useI18n()
  useDocumentMeta(t('seo.notFound.title'), t('seo.notFound.description'), true)
  return (
    <section className="py-10">
      <p className="font-display text-7xl text-muted" aria-hidden="true">
        404
      </p>
      <h1 className="mt-2 font-display text-4xl">{t('notFound.title')}</h1>
      <p className="mt-3 text-muted">{t('notFound.text')}</p>
      <Link to="/" className="pill mt-8">
        {t('notFound.back')}
      </Link>
    </section>
  )
}
