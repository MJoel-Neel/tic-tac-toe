import { winLines } from './lines'
import type { Cell, Mark, Result } from './types'

export const sizeOf = (board: readonly Cell[]): number => Math.round(Math.sqrt(board.length))

export function createBoard(size: number): Cell[] {
  return Array<Cell>(size * size).fill(null)
}

/** Renvoie le résultat si la partie est terminée (victoire ou égalité), sinon `null`. */
export function evaluate(board: readonly Cell[], k: number): Result | null {
  const n = sizeOf(board)
  for (const line of winLines(n, k)) {
    const first = board[line[0] as number]
    if (first && line.every((i) => board[i] === first)) {
      return { winner: first, line }
    }
  }
  return board.every((c) => c !== null) ? { winner: null, line: [] } : null
}

export function emptyCells(board: readonly Cell[]): number[] {
  const out: number[] = []
  board.forEach((c, i) => {
    if (c === null) out.push(i)
  })
  return out
}

/** Coup légal : case libre, indice valide. */
export function isLegal(board: readonly Cell[], index: number): boolean {
  return Number.isInteger(index) && index >= 0 && index < board.length && board[index] === null
}

export function withMove(board: readonly Cell[], index: number, mark: Mark): Cell[] {
  const next = board.slice()
  next[index] = mark
  return next
}
