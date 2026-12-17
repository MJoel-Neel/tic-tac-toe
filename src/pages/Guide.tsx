import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { MiniBoard } from '../components/MiniBoard'
import { winLines } from '../game/lines'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useI18n } from '../i18n'

const COMBOS_3X3 = winLines(3, 3)

interface Section {
  id: string
  title: string
  paragraphs: string[]
  list: string[]
  combos?: boolean
  tipsTitle?: string
  tips?: string[]
}

export default function Guide() {
  const { t, c } = useI18n()
  const { hash } = useLocation()
  useDocumentMeta(t('seo.guide.title'), t('seo.guide.description'))

  const sections = c<Section[]>('guide.sections')
  const terms = c<Array<{ term: string; meaning: string }>>('guide.terms')
  const states = c<Array<{ state: string; meaning: string }>>('guide.states')
  const faq = c<Array<{ q: string; a: string }>>('guide.faq')

  // Les anciens liens (#boardsize3, #faq…) restent valides.
  useEffect(() => {
    if (!hash) return
    document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  const toc = [
    ...sections.map((s) => ({ id: s.id, label: s.title })),
    { id: 'terms', label: t('guide.termsTitle') },
    { id: 'states', label: t('guide.statesTitle') },
    { id: 'faq', label: t('guide.faqTitle') },
  ]

  return (
    <article>
      <h1 className="font-display text-5xl tracking-tight sm:text-6xl">{t('guide.title')}</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">{t('guide.lead')}</p>

      <nav aria-label={t('guide.nav')} className="mt-8 border-y border-line">
        <ul className="flex flex-wrap gap-x-6">
          {toc.map((item) => (
            <li key={item.id}>
              <a className="text-btn text-sm" href={`#${item.id}`}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {sections.map((s) => (
        <section key={s.id} id={s.id} className="scroll-mt-6 pt-12">
          <h2 className="font-display text-3xl">{s.title}</h2>
          {s.paragraphs.map((p) => (
            <p key={p} className="mt-4 max-w-prose">
              {p}
            </p>
          ))}
          <ul className="mt-4 max-w-prose list-disc space-y-1 pl-5 marker:text-muted">
            {s.list.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {s.combos && (
            <div className="mt-6 flex flex-wrap gap-4" role="group" aria-label={`${COMBOS_3X3.length}`}>
              {COMBOS_3X3.map((line) => (
                <MiniBoard key={line.join('-')} line={line} />
              ))}
            </div>
          )}
          {s.tips && (
            <>
              <h3 className="mt-8 text-lg font-medium">{s.tipsTitle}</h3>
              <ul className="mt-2 max-w-prose list-disc space-y-1 pl-5 marker:text-muted">
                {s.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </>
          )}
        </section>
      ))}

      <section id="terms" className="scroll-mt-6 pt-12">
        <h2 className="font-display text-3xl">{t('guide.termsTitle')}</h2>
        <dl className="mt-4 divide-y divide-line border-y border-line">
          {terms.map((x) => (
            <div key={x.term} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
              <dt className="font-medium">{x.term}</dt>
              <dd className="text-muted">{x.meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="states" className="scroll-mt-6 pt-12">
        <h2 className="font-display text-3xl">{t('guide.statesTitle')}</h2>
        <dl className="mt-4 divide-y divide-line border-y border-line">
          {states.map((x) => (
            <div key={x.state} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
              <dt className="font-medium">{x.state}</dt>
              <dd className="text-muted">{x.meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="faq" className="scroll-mt-6 pt-12">
        <h2 className="font-display text-3xl">{t('guide.faqTitle')}</h2>
        <div className="mt-4 divide-y divide-line border-y border-line">
          {faq.map((item) => (
            <details key={item.q} className="py-3">
              <summary className="cursor-pointer font-medium">{item.q}</summary>
              <p className="mt-2 max-w-prose text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </article>
  )
}
