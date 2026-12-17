import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { PersistStorage, StateStorage, StorageValue } from 'zustand/middleware'
import { createBoard, evaluate, isLegal, withMove } from '../game/engine'
import { other } from '../game/types'
import type { Cell, Mark, Result } from '../game/types'
import {
  cleanName,
  defaultSettings,
  emptyStats,
  importLegacy,
  sanitizeSettings,
  sanitizeStats,
  statsKey,
  validateName,
} from './settings'
import type { Settings, Stats } from './settings'

export const STORAGE_KEY = 'tictactoe:v2'
const LEGACY_KEY = 'ticTactoe-storage'

export type PlayerId = 1 | 2

export interface Round {
  board: Cell[]
  moves: number[]
  turn: Mark
  starter: PlayerId
  result: Result | null
}

interface Store extends Round {
  settings: Settings
  stats: Record<string, Stats>
  /** Joue la case `index` pour le joueur courant. Renvoie `false` si le coup est refusé. */
  play: (index: number) => boolean
  undo: () => boolean
  /** Nouvelle manche ; `alternate` donne la main à l'autre joueur. */
  newRound: (alternate?: boolean) => void
  /** Modifie un réglage de règle : la manche en cours est relancée. */
  configure: (patch: Partial<Pick<Settings, 'mode' | 'level' | 'size' | 'winLength' | 'p1Symbol'>>) => void
  setName: (player: PlayerId, name: string) => boolean
  setTheme: (theme: Settings['theme']) => void
  setLang: (lang: Settings['lang']) => void
  resetStats: () => void
}

export const symbolOf = (settings: Settings, player: PlayerId): Mark =>
  player === 1 ? settings.p1Symbol : other(settings.p1Symbol)

export const playerOf = (settings: Settings, mark: Mark): PlayerId => (mark === settings.p1Symbol ? 1 : 2)

function freshRound(settings: Settings, starter: PlayerId): Round {
  return {
    board: createBoard(settings.size),
    moves: [],
    turn: symbolOf(settings, starter),
    starter,
    result: null,
  }
}

function applyResult(stats: Record<string, Stats>, settings: Settings, result: Result): Record<string, Stats> {
  const key = statsKey(settings)
  const cur = { ...(stats[key] ?? emptyStats()) }
  if (result.winner === null) {
    cur.draws += 1
  } else if (result.winner === settings.p1Symbol) {
    cur.p1 += 1
    cur.streak += 1
    cur.best = Math.max(cur.best, cur.streak)
  } else {
    cur.p2 += 1
    cur.streak = 0
  }
  return { ...stats, [key]: cur }
}

/** Stockage tolérant : localStorage indisponible ou corrompu ne doit jamais casser l'appli. */
export const safeStorage: StateStorage = {
  getItem: (name) => {
    try {
      const raw = localStorage.getItem(name)
      if (raw !== null) return raw
      const legacyRaw = localStorage.getItem(LEGACY_KEY)
      if (legacyRaw === null) return null
      const settings = importLegacy(JSON.parse(legacyRaw))
      return settings ? JSON.stringify({ state: { settings, stats: {} }, version: 2 }) : null
    } catch {
      return null
    }
  },
  setItem: (name, value) => {
    try {
      localStorage.setItem(name, value)
    } catch {
      /* quota ou mode privé : la partie continue sans persistance */
    }
  },
  removeItem: (name) => {
    try {
      localStorage.removeItem(name)
    } catch {
      /* ignoré */
    }
  },
}

type Persisted = { settings: Settings; stats: Record<string, Stats> }

const persistStorage: PersistStorage<Persisted> = {
  getItem: (name) => {
    const raw = safeStorage.getItem(name) as string | null
    if (!raw) return null
    try {
      return JSON.parse(raw) as StorageValue<Persisted>
    } catch {
      return null
    }
  },
  setItem: (name, value) => safeStorage.setItem(name, JSON.stringify(value)),
  removeItem: (name) => safeStorage.removeItem(name),
}

export const useGame = create<Store>()(
  persist<Store, [], [], Persisted>(
    (set, get) => {
      const settings = defaultSettings()
      return {
        settings,
        stats: {},
        ...freshRound(settings, 1),

        play: (index) => {
          const s = get()
          if (s.result || !isLegal(s.board, index)) return false
          const board = withMove(s.board, index, s.turn)
          const result = evaluate(board, s.settings.winLength)
          set({
            board,
            moves: [...s.moves, index],
            turn: other(s.turn),
            result,
            stats: result ? applyResult(s.stats, s.settings, result) : s.stats,
          })
          return true
        },

        undo: () => {
          const s = get()
          if (s.result || s.moves.length === 0) return false
          // Face à l'ordinateur, on n'annule pas son seul coup d'ouverture.
          if (s.settings.mode === 'ai' && s.starter === 2 && s.moves.length === 1) return false
          // Face à l'ordinateur, on revient à un moment où c'est au joueur de jouer.
          const humanMark = s.settings.p1Symbol
          const moves = s.moves.slice()
          let board = s.board.slice()
          let turn = s.turn
          do {
            const last = moves.pop() as number
            board[last] = null
            turn = other(turn)
          } while (s.settings.mode === 'ai' && turn !== humanMark && moves.length > 0)
          board = board.slice()
          set({ board, moves, turn })
          return true
        },

        newRound: (alternate = false) => {
          const s = get()
          const starter: PlayerId = alternate ? (s.starter === 1 ? 2 : 1) : s.starter
          set(freshRound(s.settings, starter))
        },

        configure: (patch) => {
          const s = get()
          const merged = sanitizeSettings({ ...s.settings, ...patch })
          if (patch.size !== undefined && patch.winLength === undefined) merged.winLength = merged.size
          set({ settings: merged, ...freshRound(merged, 1) })
        },

        setName: (player, name) => {
          if (validateName(name) !== null) return false
          const s = get().settings
          const names = { ...s.names, [player === 1 ? 'p1' : 'p2']: cleanName(name) }
          set({ settings: { ...s, names } })
          return true
        },

        setTheme: (theme) => set({ settings: { ...get().settings, theme } }),
        setLang: (lang) => set({ settings: { ...get().settings, lang } }),

        resetStats: () => {
          const key = statsKey(get().settings)
          const rest = { ...get().stats }
          delete rest[key]
          set({ stats: rest })
        },
      }
    },
    {
      name: STORAGE_KEY,
      version: 2,
      storage: persistStorage,
      partialize: (s) => ({ settings: s.settings, stats: s.stats }),
      migrate: () => ({ settings: defaultSettings(), stats: {} }),
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as { settings?: unknown; stats?: unknown }
        const settings = sanitizeSettings(p.settings)
        return { ...current, settings, stats: sanitizeStats(p.stats), ...freshRound(settings, 1) }
      },
    },
  ),
)

const NO_STATS: Stats = Object.freeze(emptyStats())

/** Statistiques de la configuration en cours (référence stable quand il n'y en a pas encore). */
export function currentStats(s: Pick<Store, 'settings' | 'stats'>): Stats {
  return s.stats[statsKey(s.settings)] ?? NO_STATS
}
