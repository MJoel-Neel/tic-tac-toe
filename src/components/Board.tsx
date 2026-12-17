import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { sizeOf } from '../game/engine'
import type { Cell } from '../game/types'
import { useI18n } from '../i18n'
import { Mark } from './Mark'

interface BoardProps {
  board: readonly Cell[]
  /** Case(s) de la ligne gagnante, à surligner. */
  winLine?: readonly number[]
  /** Vrai quand la manche est finie ou que ce n'est pas au joueur de jouer. */
  locked: boolean
  onPlay: (index: number) => void
}

export function Board({ board, winLine = [], locked, onPlay }: BoardProps) {
  const { t } = useI18n()
  const n = sizeOf(board)
  const [focusIndex, setFocusIndex] = useState(0)
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const current = Math.min(focusIndex, board.length - 1)

  const moveFocus = (i: number) => {
    setFocusIndex(i)
    refs.current[i]?.focus()
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const row = Math.floor(current / n)
    const col = current % n
    const target: Record<string, number | undefined> = {
      ArrowLeft: col > 0 ? current - 1 : undefined,
      ArrowRight: col < n - 1 ? current + 1 : undefined,
      ArrowUp: row > 0 ? current - n : undefined,
      ArrowDown: row < n - 1 ? current + n : undefined,
      Home: row * n,
      End: row * n + n - 1,
    }
    if (!(e.key in target)) return
    e.preventDefault()
    const next = target[e.key]
    if (next !== undefined) moveFocus(next)
  }

  return (
    <div
      className="board"
      role="group"
      aria-label={t('game.board', { size: n })}
      style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
      onKeyDown={onKeyDown}
    >
      {board.map((value, i) => {
        const state = value ? t(`a11y.mark.${value}`) : t('game.empty')
        const unavailable = locked || value !== null
        return (
          <button
            key={i}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            className="cell"
            tabIndex={i === current ? 0 : -1}
            aria-disabled={unavailable}
            aria-label={t('game.cell', { row: Math.floor(i / n) + 1, col: (i % n) + 1, state })}
            data-win={winLine.includes(i)}
            onFocus={() => setFocusIndex(i)}
            onClick={() => {
              if (!unavailable) onPlay(i)
            }}
          >
            {value && <Mark value={value} />}
          </button>
        )
      })}
    </div>
  )
}
