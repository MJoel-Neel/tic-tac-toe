const cache = new Map<string, number[][]>()

/**
 * Toutes les lignes gagnantes d'une grille n×n pour un alignement de k cases :
 * lignes, colonnes et deux sens de diagonales. Indices de 0 à n²-1.
 */
export function winLines(n: number, k: number = n): number[][] {
  const key = `${n}:${k}`
  const hit = cache.get(key)
  if (hit) return hit

  const lines: number[][] = []
  const dirs: Array<[number, number]> = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ]
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      for (const [dr, dc] of dirs) {
        const endR = r + dr * (k - 1)
        const endC = c + dc * (k - 1)
        if (endR < 0 || endR >= n || endC < 0 || endC >= n) continue
        lines.push(Array.from({ length: k }, (_, i) => (r + dr * i) * n + (c + dc * i)))
      }
    }
  }
  cache.set(key, lines)
  return lines
}
