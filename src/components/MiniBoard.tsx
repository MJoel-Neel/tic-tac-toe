/** Petite grille 3×3 illustrant une combinaison gagnante (décorative). */
export function MiniBoard({ line }: { line: readonly number[] }) {
  return (
    <div className="grid w-14 grid-cols-3 gap-px bg-line" aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} className={`aspect-square ${line.includes(i) ? 'bg-accent' : 'bg-bg'}`} />
      ))}
    </div>
  )
}
