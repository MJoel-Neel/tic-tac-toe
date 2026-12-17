import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { Board } from '../src/components/Board'
import { useGame } from '../src/store/game'
import type { Cell } from '../src/game/types'

const empty3: Cell[] = Array(9).fill(null)

describe('Board (accessibilité)', () => {
  it('expose chaque case comme un bouton nommé', () => {
    useGame.getState().setLang('fr')
    render(<Board board={['X', ...empty3.slice(1)]} locked={false} onPlay={() => {}} />)
    expect(screen.getAllByRole('button')).toHaveLength(9)
    expect(screen.getByRole('button', { name: 'Ligne 1, colonne 1 : croix' })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Ligne 2, colonne 2 : vide' })).toBeTruthy()
    expect(screen.getByRole('group', { name: 'Plateau de jeu, 3 sur 3' })).toBeTruthy()
  })
  it('joue une case libre, ignore une case occupée ou verrouillée', () => {
    useGame.getState().setLang('en')
    const onPlay = vi.fn()
    const { rerender } = render(<Board board={['X', ...empty3.slice(1)]} locked={false} onPlay={onPlay} />)
    fireEvent.click(screen.getByRole('button', { name: 'Row 1, column 1: cross' }))
    expect(onPlay).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Row 2, column 2: empty' }))
    expect(onPlay).toHaveBeenCalledWith(4)
    onPlay.mockClear()
    rerender(<Board board={empty3} locked onPlay={onPlay} />)
    fireEvent.click(screen.getByRole('button', { name: 'Row 3, column 3: empty' }))
    expect(onPlay).not.toHaveBeenCalled()
  })
  it('se déplace aux flèches avec un seul arrêt de tabulation', () => {
    useGame.getState().setLang('en')
    render(<Board board={empty3} locked={false} onPlay={() => {}} />)
    const buttons = screen.getAllByRole('button')
    expect(buttons.filter((b) => b.tabIndex === 0)).toHaveLength(1)
    buttons[0]!.focus()
    fireEvent.keyDown(buttons[0]!, { key: 'ArrowRight' })
    expect(document.activeElement).toBe(buttons[1])
    fireEvent.keyDown(buttons[1]!, { key: 'ArrowDown' })
    expect(document.activeElement).toBe(buttons[4])
    fireEvent.keyDown(buttons[4]!, { key: 'ArrowLeft' })
    fireEvent.keyDown(document.activeElement!, { key: 'ArrowLeft' })
    expect(document.activeElement).toBe(buttons[3])
  })
  it('marque la ligne gagnante', () => {
    useGame.getState().setLang('en')
    render(<Board board={['X', 'X', 'X', null, null, null, null, null, null]} winLine={[0, 1, 2]} locked onPlay={() => {}} />)
    const wins = screen.getAllByRole('button').filter((b) => b.getAttribute('data-win') === 'true')
    expect(wins).toHaveLength(3)
  })
})
