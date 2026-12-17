import { describe, expect, it } from 'vitest'
import { createBoard, evaluate, isLegal, withMove } from '../src/game/engine'
import { winLines } from '../src/game/lines'
import type { Cell } from '../src/game/types'

describe('winLines', () => {
  it('compte les lignes gagnantes attendues (alignement complet)', () => {
    expect(winLines(3, 3)).toHaveLength(8)
    expect(winLines(4, 4)).toHaveLength(10)
    expect(winLines(5, 5)).toHaveLength(12)
  })
  it('compte les lignes pour un alignement réduit', () => {
    expect(winLines(4, 3)).toHaveLength(24)
    expect(winLines(5, 3)).toHaveLength(48)
  })
  it('ne produit que des indices valides et des lignes de bonne longueur', () => {
    for (const [n, k] of [[3, 3], [4, 3], [4, 4], [5, 3], [5, 4], [5, 5]] as const) {
      for (const line of winLines(n, k)) {
        expect(line).toHaveLength(k)
        expect(line.every((i) => i >= 0 && i < n * n)).toBe(true)
      }
    }
  })
})

/** Référence naïve, écrite indépendamment, pour k = n. */
function naiveWinner(board: Cell[], n: number) {
  const lines: number[][] = []
  for (let r = 0; r < n; r++) lines.push(Array.from({ length: n }, (_, c) => r * n + c))
  for (let c = 0; c < n; c++) lines.push(Array.from({ length: n }, (_, r) => r * n + c))
  lines.push(Array.from({ length: n }, (_, i) => i * n + i))
  lines.push(Array.from({ length: n }, (_, i) => i * n + (n - 1 - i)))
  for (const m of ['X', 'O'] as const) if (lines.some((l) => l.every((i) => board[i] === m))) return m
  return null
}

function naiveBoth(board: Cell[], n: number): boolean {
  const lines: number[][] = []
  for (let r = 0; r < n; r++) lines.push(Array.from({ length: n }, (_, c) => r * n + c))
  for (let c = 0; c < n; c++) lines.push(Array.from({ length: n }, (_, r) => r * n + c))
  lines.push(Array.from({ length: n }, (_, i) => i * n + i))
  lines.push(Array.from({ length: n }, (_, i) => i * n + (n - 1 - i)))
  const w = (m: string) => lines.some((l) => l.every((i) => board[i] === m))
  return w('X') && w('O')
}

describe('evaluate', () => {
  it('coïncide avec une référence naïve sur des grilles aléatoires', () => {
    for (const n of [3, 4, 5]) {
      for (let t = 0; t < 4000; t++) {
        const bias = t % 2 ? 0.45 : 0.2
        const board = Array.from({ length: n * n }, () => {
          const r = Math.random()
          return r < bias ? 'X' : r < 2 * bias ? 'O' : null
        }) as Cell[]
        const both = naiveBoth(board, n)
        if (both) continue // deux gagnants : position impossible en partie réelle
        expect(evaluate(board, n)?.winner ?? null).toBe(naiveWinner(board, n))
      }
    }
  })
  it('détecte la ligne gagnante et l’égalité', () => {
    let b = createBoard(3)
    for (const i of [0, 1, 2]) b = withMove(b, i, 'X')
    expect(evaluate(b, 3)).toEqual({ winner: 'X', line: [0, 1, 2] })
    const draw: Cell[] = ['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X']
    expect(evaluate(draw, 3)).toEqual({ winner: null, line: [] })
    expect(evaluate(createBoard(3), 3)).toBeNull()
  })
  it('gère l’alignement réduit sur 4×4', () => {
    let b = createBoard(4)
    for (const i of [5, 6, 7]) b = withMove(b, i, 'O')
    expect(evaluate(b, 3)?.winner).toBe('O')
    expect(evaluate(b, 4)).toBeNull()
  })
  it('refuse les coups illégaux', () => {
    const b = withMove(createBoard(3), 4, 'X')
    expect(isLegal(b, 4)).toBe(false)
    expect(isLegal(b, -1)).toBe(false)
    expect(isLegal(b, 9)).toBe(false)
    expect(isLegal(b, 0)).toBe(true)
  })
})
