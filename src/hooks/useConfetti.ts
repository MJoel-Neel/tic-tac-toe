import { useEffect } from 'react'
import type { Result } from '../game/types'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/** Lance les confettis une seule fois par victoire ; chargés à la demande, nettoyés ensuite. */
export function useConfetti(result: Result | null, celebrate: boolean) {
  useEffect(() => {
    if (!result?.winner || !celebrate || prefersReducedMotion()) return
    let cancelled = false
    let destroy: (() => void) | undefined
    let timer = 0
    import('js-confetti').then(({ default: JSConfetti }) => {
      if (cancelled) return
      const confetti = new JSConfetti()
      void confetti.addConfetti({ confettiColors: ['#ff8a5b', '#c2410c', '#f5f5f7', '#a1a1a6'], confettiNumber: 90 })
      destroy = () => confetti.destroyCanvas()
      timer = window.setTimeout(() => destroy?.(), 4000)
    })
    return () => {
      cancelled = true
      window.clearTimeout(timer)
      destroy?.()
    }
  }, [result, celebrate])
}
