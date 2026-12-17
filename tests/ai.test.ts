import { describe, expect, it } from 'vitest'
import { chooseMove } from '../src/game/ai'
import { createBoard, emptyCells, evaluate, withMove } from '../src/game/engine'
import type { Cell, Level, Mark } from '../src/game/types'
import { other } from '../src/game/types'

const board = (s: string): Cell[] => [...s].map((c) => (c === 'X' ? 'X' : c === 'O' ? 'O' : null))

describe('IA : coups légaux', () => {
  it.each([3, 4, 5] as const)('ne joue jamais sur une case occupée (%i×%i)', (n) => {
    for (const level of ['easy', 'medium', 'high'] as Level[]) {
      let b = createBoard(n)
      let turn: Mark = 'X'
      while (!evaluate(b, n)) {
        const m = chooseMove(b, n, turn, level)
        expect(emptyCells(b)).toContain(m)
        b = withMove(b, m, turn)
        turn = other(turn)
      }
    }
  })
})

describe('IA : gagne et bloque', () => {
  it('medium et high saisissent le gain', () => {
    const b = board('XX.OO....')
    expect(chooseMove(b, 3, 'X', 'medium')).toBe(2)
    expect(chooseMove(b, 3, 'X', 'high')).toBe(2)
  })
  it('medium et high bloquent', () => {
    const b = board('XX.O.....')
    expect(chooseMove(b, 3, 'O', 'medium')).toBe(2)
    expect(chooseMove(b, 3, 'O', 'high')).toBe(2)
  })
})

function playGame(level: Level, humanStrategy: 'random' | 'optimal', aiMark: Mark): 'ai' | 'human' | 'draw' {
  let b = createBoard(3)
  let turn: Mark = 'X'
  for (;;) {
    const r = evaluate(b, 3)
    if (r) return r.winner === null ? 'draw' : r.winner === aiMark ? 'ai' : 'human'
    // « optimal » = le même moteur difficile, qui joue sans faute en 3×3
    const m =
      turn === aiMark || humanStrategy === 'optimal'
        ? chooseMove(b, 3, turn, turn === aiMark ? level : 'high')
        : emptyCells(b)[Math.floor(Math.random() * emptyCells(b).length)]!
    b = withMove(b, m, turn)
    turn = other(turn)
  }
}

describe('IA difficile en 3×3', () => {
  it('ne perd jamais, qu’elle commence ou non, face au hasard ou à un jeu parfait', () => {
    for (const aiMark of ['X', 'O'] as Mark[]) {
      for (let i = 0; i < 150; i++) expect(playGame('high', 'random', aiMark)).not.toBe('human')
      for (let i = 0; i < 20; i++) expect(playGame('high', 'optimal', aiMark)).toBe('draw')
    }
  })
  it('bat le hasard bien plus souvent que le niveau facile', () => {
    const wins = (level: Level) => {
      let w = 0
      for (let i = 0; i < 300; i++) if (playGame(level, 'random', 'O') === 'ai') w++
      return w
    }
    expect(wins('high')).toBeGreaterThan(wins('easy'))
  })
})

describe('IA : durée de réflexion', () => {
  it.each([4, 5] as const)('joue en moins de 3 s en %i×%i, grille vide ou presque', (n) => {
    for (const k of [3, n]) {
      const start = performance.now()
      chooseMove(createBoard(n), k, 'X', 'high')
      let b = withMove(createBoard(n), Math.floor((n * n) / 2), 'O')
      b = withMove(b, 0, 'X')
      chooseMove(b, k, 'O', 'high')
      expect(performance.now() - start).toBeLessThan(3000)
    }
  })
})
