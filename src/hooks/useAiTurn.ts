import { useEffect } from 'react'
import { chooseMove } from '../game/ai'
import { other } from '../game/types'
import { useGame } from '../store/game'

export const AI_DELAY_MS = 450

/** Vrai quand c'est à l'ordinateur de jouer. */
export function useIsAiTurn(): boolean {
  return useGame((s) => s.settings.mode === 'ai' && !s.result && s.turn === other(s.settings.p1Symbol))
}

/** Fait jouer l'ordinateur après un court délai ; le minuteur est annulé si la partie change. */
export function useAiTurn(): boolean {
  const isAiTurn = useIsAiTurn()
  const moveCount = useGame((s) => s.moves.length)
  const size = useGame((s) => s.settings.size)

  useEffect(() => {
    if (!isAiTurn) return
    const timer = window.setTimeout(() => {
      const s = useGame.getState()
      const ai = other(s.settings.p1Symbol)
      if (s.settings.mode !== 'ai' || s.result || s.turn !== ai) return
      s.play(chooseMove(s.board, s.settings.winLength, ai, s.settings.level))
    }, AI_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [isAiTurn, moveCount, size])

  return isAiTurn
}
