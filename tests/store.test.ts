import { beforeEach, describe, expect, it } from 'vitest'
import { STORAGE_KEY, currentStats, useGame } from '../src/store/game'
import { cleanName, importLegacy, sanitizeSettings, sanitizeStats, statsKey, validateName } from '../src/store/settings'

const reset = (patch: Parameters<ReturnType<typeof useGame.getState>['configure']>[0] = {}) => {
  useGame.getState().configure({ mode: 'pvp', size: 3, winLength: 3, p1Symbol: 'X', ...patch })
  useGame.getState().resetStats()
}

describe('partie', () => {
  beforeEach(() => reset())

  it('refuse un coup sur une case occupée sans perdre le tour', () => {
    const g = useGame.getState
    expect(g().play(4)).toBe(true)
    const turn = g().turn
    expect(g().play(4)).toBe(false)
    expect(g().turn).toBe(turn)
    expect(g().moves).toEqual([4])
  })
  it('refuse un indice hors grille', () => {
    expect(useGame.getState().play(9)).toBe(false)
    expect(useGame.getState().play(-1)).toBe(false)
  })
  it('détecte la victoire, bloque les coups suivants et compte une seule fois', () => {
    const g = useGame.getState
    for (const i of [0, 3, 1, 4, 2]) g().play(i)
    expect(g().result?.winner).toBe('X')
    expect(g().play(8)).toBe(false)
    expect(currentStats(g())).toMatchObject({ p1: 1, p2: 0, draws: 0, streak: 1 })
  })
  it('compte les égalités', () => {
    const g = useGame.getState
    for (const i of [0, 1, 2, 4, 3, 5, 7, 6, 8]) g().play(i)
    expect(g().result).toEqual({ winner: null, line: [] })
    expect(currentStats(g()).draws).toBe(1)
  })
  it('alterne le premier joueur à chaque manche et respecte son symbole', () => {
    const g = useGame.getState
    expect(g().turn).toBe('X')
    g().newRound(true)
    expect(g().starter).toBe(2)
    expect(g().turn).toBe('O')
    g().newRound(true)
    expect(g().starter).toBe(1)
    g().newRound(false)
    expect(g().starter).toBe(1)
  })
  it('le joueur 1 qui choisit O commence avec O', () => {
    useGame.getState().configure({ p1Symbol: 'O' })
    expect(useGame.getState().turn).toBe('O')
  })
  it('annule un coup en 2 joueurs', () => {
    const g = useGame.getState
    g().play(0)
    g().play(1)
    expect(g().undo()).toBe(true)
    expect(g().moves).toEqual([0])
    expect(g().turn).toBe('O')
    expect(g().board[1]).toBeNull()
  })
  it('annule le coup de l’ordinateur et le sien en mode ordinateur', () => {
    useGame.getState().configure({ mode: 'ai' })
    const g = useGame.getState
    g().play(0)
    g().play(4)
    expect(g().undo()).toBe(true)
    expect(g().moves).toEqual([])
    expect(g().turn).toBe('X')
  })
  it('n’annule pas après la fin de manche', () => {
    const g = useGame.getState
    for (const i of [0, 3, 1, 4, 2]) g().play(i)
    expect(g().undo()).toBe(false)
  })
  it('relance la manche quand une règle change et garde l’alignement cohérent', () => {
    const g = useGame.getState
    g().play(0)
    g().configure({ size: 5 })
    expect(g().board).toHaveLength(25)
    expect(g().moves).toEqual([])
    expect(g().settings.winLength).toBe(5)
    g().configure({ winLength: 3 })
    expect(g().settings.winLength).toBe(3)
    g().configure({ size: 3, winLength: 4 })
    expect(g().settings.winLength).toBe(3)
  })
  it('change un pseudo sans relancer la manche', () => {
    const g = useGame.getState
    g().play(0)
    expect(g().setName(1, 'Élodie')).toBe(true)
    expect(g().settings.names.p1).toBe('Élodie')
    expect(g().moves).toEqual([0])
    expect(g().setName(1, '<b>')).toBe(false)
  })
})

describe('pseudos', () => {
  it.each(['Élodie', 'Zoé', 'Åsa', 'Noël', 'a', 'Jean-Luc', "O'Neil", 'Ñandú', 'Joueur 1', '李雷'])('accepte %s', (n) => {
    expect(validateName(n)).toBeNull()
  })
  it.each([
    ['', 'empty'],
    ['   ', 'empty'],
    ['x'.repeat(16), 'tooLong'],
    ['<script>', 'invalid'],
    ['-abc', 'invalid'],
  ])('refuse %j', (n, err) => {
    expect(validateName(n)).toBe(err)
  })
  it('nettoie les espaces', () => {
    expect(cleanName('  Jean   Luc ')).toBe('Jean Luc')
  })
})

describe('persistance', () => {
  it('reconstruit des réglages valides à partir de données altérées', () => {
    const s = sanitizeSettings({ size: 7, winLength: 99, mode: 'x', level: 3, names: { p1: { a: 1 }, p2: '<img>' }, theme: 'blue', lang: 'de', p1Symbol: 'Z' })
    expect(s).toMatchObject({ size: 3, winLength: 3, mode: 'ai', level: 'medium', theme: 'system', p1Symbol: 'X' })
    expect(s.names).toEqual({ p1: '', p2: '' })
    expect(['fr', 'en']).toContain(s.lang)
    expect(sanitizeSettings(null).size).toBe(3)
    expect(sanitizeSettings('x').size).toBe(3)
  })
  it('nettoie les statistiques', () => {
    const k = statsKey({ mode: 'ai', level: 'high', size: 4, winLength: 3 })
    const out = sanitizeStats({ [k]: { p1: 3, p2: -1, draws: 'x', streak: 2, best: 4 }, 'bad|key': { p1: 1 } })
    expect(out[k]).toEqual({ p1: 3, p2: 0, draws: 0, streak: 2, best: 4 })
    expect(Object.keys(out)).toEqual([k])
  })
  it('importe l’ancien format sans reprendre les scores', () => {
    const s = importLegacy({
      state: {
        theme: 'light', boardSize: 16, computer: { state: 'off', level: 'high' },
        player: { name: 'léa', prefix: 'O' }, opponent: { name: 'opponent', prefix: 'X' },
        score: { player: 9, opponent: 0, computer: 0, Cplayer: 4 },
      },
    })
    expect(s).toMatchObject({ theme: 'light', size: 4, winLength: 4, mode: 'pvp', level: 'high', p1Symbol: 'O' })
    expect(s?.names).toEqual({ p1: 'léa', p2: '' })
  })
  it('reste utilisable avec un localStorage corrompu', async () => {
    localStorage.setItem(STORAGE_KEY, '{pas du json')
    await useGame.persist.rehydrate()
    expect(useGame.getState().settings.size).toBe(3)
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ state: { settings: { size: 7 } }, version: 2 }))
    await useGame.persist.rehydrate()
    expect(useGame.getState().board).toHaveLength(9)
  })
  it('recharge ce qui a été enregistré', async () => {
    useGame.getState().configure({ size: 4 })
    useGame.getState().setLang('fr')
    const raw = localStorage.getItem(STORAGE_KEY)
    expect(raw).toBeTruthy()
    useGame.getState().configure({ size: 3 })
    localStorage.setItem(STORAGE_KEY, raw as string)
    await useGame.persist.rehydrate()
    expect(useGame.getState().settings.size).toBe(4)
    expect(useGame.getState().board).toHaveLength(16)
  })
})
