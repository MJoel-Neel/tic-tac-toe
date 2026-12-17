export type Mark = 'X' | 'O'
export type Cell = Mark | null
export type Level = 'easy' | 'medium' | 'high'
export type Mode = 'ai' | 'pvp'
export type BoardSize = 3 | 4 | 5

export interface Result {
  /** Gagnant, ou `null` en cas d'égalité. */
  winner: Mark | null
  /** Indices (0 à n²-1) des cases de la ligne gagnante, vide en cas d'égalité. */
  line: number[]
}

export const BOARD_SIZES: readonly BoardSize[] = [3, 4, 5]
export const LEVELS: readonly Level[] = ['easy', 'medium', 'high']

export const other = (m: Mark): Mark => (m === 'X' ? 'O' : 'X')

/** Longueurs d'alignement autorisées pour une taille de grille (3 minimum). */
export function winLengthOptions(size: number): number[] {
  return Array.from({ length: size - 2 }, (_, i) => i + 3)
}
