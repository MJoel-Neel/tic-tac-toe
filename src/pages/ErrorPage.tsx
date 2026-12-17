import { useI18n } from '../i18n'

/** Écran affiché si le rendu d'une page échoue. Les réglages restent dans le navigateur. */
export default function ErrorPage() {
  const { t } = useI18n()
  return (
    <main className="mx-auto max-w-3xl px-6 py-24" role="alert">
      <h1 className="font-display text-4xl">{t('error.title')}</h1>
      <p className="mt-3 text-muted">{t('error.text')}</p>
      <button type="button" className="pill mt-8" onClick={() => window.location.assign('/')}>
        {t('error.retry')}
      </button>
    </main>
  )
}
