import type { Cell } from '../game/types'

/** Symbole tracé en SVG (animation de tracé, désactivée si le mouvement réduit est demandé). */
export function Mark({ value }: { value: Exclude<Cell, null> }) {
  return (
    <svg className="mark" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      {value === 'X' ? (
        <>
          <path className="stroke" pathLength={1} d="M24 24 L76 76" />
          <path className="stroke" pathLength={1} d="M76 24 L24 76" />
        </>
      ) : (
        <circle className="stroke" pathLength={1} cx="50" cy="50" r="27" />
      )}
    </svg>
  )
}
