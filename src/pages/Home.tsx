import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { Mark } from '../components/Mark'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useI18n } from '../i18n'

export default function Home() {
  const { t } = useI18n()
  useDocumentMeta(t('seo.home.title'), t('seo.home.description'))

  return (
    <section className="grid gap-14 py-6 sm:grid-cols-[1fr_auto] sm:items-center sm:py-16">
      <div>
        <h1 className="font-display text-5xl leading-[1.05] tracking-tight sm:text-7xl">{t('home.title')}</h1>
        <p className="mt-6 max-w-xl text-lg text-muted">{t('home.lead')}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-2">
          <Link to="/game" className="pill">
            {t('home.play')}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link to="/guide" className="text-btn underline decoration-line underline-offset-8 hover:decoration-accent">
            {t('home.guide')}
          </Link>
        </div>
      </div>
      <div className="board w-44 sm:w-52" aria-hidden="true" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {(['X', null, 'O', null, 'X', null, 'O', null, 'X'] as const).map((v, i) => (
          <div key={i} className="cell" data-win={i % 4 === 0}>
            {v && <Mark value={v} />}
          </div>
        ))}
      </div>
    </section>
  )
}
