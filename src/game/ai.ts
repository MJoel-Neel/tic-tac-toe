import { emptyCells, evaluate, sizeOf, withMove } from './engine'
import { winLines } from './lines'
import type { Cell, Level, Mark } from './types'
import { other } from './types'

type Rng = () => number

const pick = <T>(arr: readonly T[], rng: Rng): T => arr[Math.floor(rng() * arr.length)] as T

/** Case qui fait gagner `mark` immédiatement, sinon `null`. */
function winningMove(board: readonly Cell[], k: number, mark: Mark): number | null {
  for (const i of emptyCells(board)) {
    if (evaluate(withMove(board, i, mark), k)?.winner === mark) return i
  }
  return null
}

/** Heuristique : somme des lignes encore ouvertes, pondérée par leur remplissage. */
function heuristic(board: readonly Cell[], k: number, me: Mark): number {
  const n = sizeOf(board)
  let score = 0
  for (const line of winLines(n, k)) {
    let mine = 0
    let theirs = 0
    for (const i of line) {
      if (board[i] === me) mine++
      else if (board[i] !== null) theirs++
    }
    if (mine > 0 && theirs > 0) continue
    if (mine > 0) score += 10 ** mine
    else if (theirs > 0) score -= 10 ** theirs
  }
  return score
}

/** Ordre de recherche : cases proches du centre d'abord (meilleur élagage). */
function ordered(board: readonly Cell[]): number[] {
  const n = sizeOf(board)
  const mid = (n - 1) / 2
  return emptyCells(board).sort((a, b) => {
    const da = Math.hypot(Math.floor(a / n) - mid, (a % n) - mid)
    const db = Math.hypot(Math.floor(b / n) - mid, (b % n) - mid)
    return da - db
  })
}

const WIN = 1_000_000

function search(
  board: readonly Cell[],
  k: number,
  me: Mark,
  turn: Mark,
  depth: number,
  alpha: number,
  beta: number,
  maxDepth: number,
): number {
  const result = evaluate(board, k)
  if (result) {
    if (result.winner === me) return WIN - (maxDepth - depth)
    if (result.winner) return -WIN + (maxDepth - depth)
    return 0
  }
  if (depth === 0) return heuristic(board, k, me)

  const maximizing = turn === me
  let best = maximizing ? -Infinity : Infinity
  for (const i of ordered(board)) {
    const score = search(withMove(board, i, turn), k, me, other(turn), depth - 1, alpha, beta, maxDepth)
    if (maximizing) {
      best = Math.max(best, score)
      alpha = Math.max(alpha, best)
    } else {
      best = Math.min(best, score)
      beta = Math.min(beta, best)
    }
    if (beta <= alpha) break
  }
  return best
}

/** Profondeur de recherche des grandes grilles (au-delà de 9 cases libres). */
function searchDepth(board: readonly Cell[]): number {
  return sizeOf(board) === 4 ? 5 : 4
}

const exactCache = new Map<string, number>()

/** Minimax exact avec mémoïsation (au plus 9 cases libres) : score en fonction du nombre de coups restants. */
function solve(board: readonly Cell[], k: number, me: Mark, turn: Mark, ply: number): number {
  const result = evaluate(board, k)
  if (result) return result.winner === me ? WIN - ply : result.winner ? -WIN + ply : 0
  const key = `${k}|${me}|${turn}|${board.map((c) => c ?? '.').join('')}`
  const hit = exactCache.get(key)
  if (hit !== undefined) return hit
  const maximizing = turn === me
  let best = maximizing ? -Infinity : Infinity
  for (const i of emptyCells(board)) {
    const score = solve(withMove(board, i, turn), k, me, other(turn), ply + 1)
    best = maximizing ? Math.max(best, score) : Math.min(best, score)
  }
  exactCache.set(key, best)
  return best
}

function bestMove(board: readonly Cell[], k: number, me: Mark): number {
  if (emptyCells(board).length <= 9) {
    let best: number[] = []
    let bestScore = -Infinity
    for (const i of ordered(board)) {
      const score = solve(withMove(board, i, me), k, me, other(me), 1)
      if (score > bestScore) {
        bestScore = score
        best = [i]
      } else if (score === bestScore) {
        best.push(i)
      }
    }
    return best[0] as number
  }
  const depth = searchDepth(board)
  let best: number[] = []
  let bestScore = -Infinity
  for (const i of ordered(board)) {
    const score = search(withMove(board, i, me), k, me, other(me), depth - 1, -Infinity, Infinity, depth)
    if (score > bestScore) {
      bestScore = score
      best = [i]
    } else if (score === bestScore) {
      best.push(i)
    }
  }
  return best[0] as number
}

/**
 * Choisit la case que joue l'ordinateur. Ne renvoie jamais une case occupée.
 * - easy : joue au hasard, saisit un gain ou un blocage une fois sur deux ;
 * - medium : gagne, bloque, puis choisit une case au hasard parmi les mieux notées ;
 * - high : recherche alpha-bêta (imbattable en 3×3, profondeur limitée au-delà).
 */
export function chooseMove(
  board: readonly Cell[],
  k: number,
  me: Mark,
  level: Level,
  rng: Rng = Math.random,
): number {
  const free = emptyCells(board)
  if (free.length === 0) throw new Error('Aucune case libre')
  if (free.length === 1) return free[0] as number

  const win = winningMove(board, k, me)
  const block = winningMove(board, k, other(me))

  if (level === 'easy') {
    if (win !== null && rng() < 0.5) return win
    if (block !== null && rng() < 0.5) return block
    return pick(free, rng)
  }

  if (level === 'medium') {
    if (win !== null) return win
    if (block !== null) return block
    const scored = free.map((i) => ({ i, s: heuristic(withMove(board, i, me), k, me) }))
    const top = Math.max(...scored.map((x) => x.s))
    return pick(
      scored.filter((x) => x.s === top).map((x) => x.i),
      rng,
    )
  }

  if (win !== null) return win
  if (block !== null && free.length > 9) return block
  return bestMove(board, k, me)
}
