import { BOARD_SIZES, LEVELS, winLengthOptions } from '../game/types'
import type { BoardSize, Level, Mark, Mode } from '../game/types'

export type ThemePref = 'system' | 'light' | 'dark'
export type Lang = 'fr' | 'en'

export interface Settings {
  mode: Mode
  level: Level
  size: BoardSize
  winLength: number
  /** Symbole du joueur 1 (le joueur humain face à l'ordinateur). */
  p1Symbol: Mark
  /** Pseudos ; chaîne vide = nom par défaut traduit. */
  names: { p1: string; p2: string }
  theme: ThemePref
  lang: Lang
}

export interface Stats {
  p1: number
  p2: number
  draws: number
  /** Série de victoires en cours du joueur 1. */
  streak: number
  best: number
}

export const NAME_MAX = 15
const NAME_RE = /^[\p{L}\p{N}][\p{L}\p{N} '.\-×]*$/u

export type NameError = 'empty' | 'tooLong' | 'invalid'

/** Nettoie un pseudo saisi : espaces superflus retirés, casse conservée. */
export function cleanName(raw: string): string {
  return raw.trim().replace(/\s{2,}/g, ' ')
}

/** Renvoie `null` si le pseudo est valide, sinon la raison du refus. */
export function validateName(raw: string): NameError | null {
  const name = cleanName(raw)
  if (name.length === 0) return 'empty'
  if ([...name].length > NAME_MAX) return 'tooLong'
  if (!NAME_RE.test(name)) return 'invalid'
  return null
}

export function detectLang(): Lang {
  try {
    return navigator.language?.toLowerCase().startsWith('fr') ? 'fr' : 'en'
  } catch {
    return 'en'
  }
}

export function defaultSettings(): Settings {
  return {
    mode: 'ai',
    level: 'medium',
    size: 3,
    winLength: 3,
    p1Symbol: 'X',
    names: { p1: '', p2: '' },
    theme: 'system',
    lang: detectLang(),
  }
}

export const emptyStats = (): Stats => ({ p1: 0, p2: 0, draws: 0, streak: 0, best: 0 })

export function statsKey(s: Pick<Settings, 'mode' | 'level' | 'size' | 'winLength'>): string {
  return [s.mode, s.size, s.winLength, s.mode === 'ai' ? s.level : '-'].join('|')
}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)
const oneOf = <T,>(v: unknown, allowed: readonly T[], fallback: T): T =>
  allowed.includes(v as T) ? (v as T) : fallback

function sanitizeName(v: unknown): string {
  if (typeof v !== 'string') return ''
  const name = cleanName(v)
  return validateName(name) === null ? name : ''
}

/** Reconstruit des réglages valides à partir de données inconnues (localStorage altéré). */
export function sanitizeSettings(raw: unknown): Settings {
  const d = defaultSettings()
  if (!isObj(raw)) return d
  const size = oneOf<BoardSize>(raw.size, BOARD_SIZES, d.size)
  const allowedK = winLengthOptions(size)
  const names = isObj(raw.names) ? raw.names : {}
  return {
    mode: oneOf<Mode>(raw.mode, ['ai', 'pvp'], d.mode),
    level: oneOf<Level>(raw.level, LEVELS, d.level),
    size,
    winLength: oneOf(raw.winLength, allowedK, size),
    p1Symbol: oneOf<Mark>(raw.p1Symbol, ['X', 'O'], d.p1Symbol),
    names: { p1: sanitizeName(names.p1), p2: sanitizeName(names.p2) },
    theme: oneOf<ThemePref>(raw.theme, ['system', 'light', 'dark'], d.theme),
    lang: oneOf<Lang>(raw.lang, ['fr', 'en'], d.lang),
  }
}

const count = (v: unknown): number => (Number.isInteger(v) && (v as number) >= 0 && (v as number) < 1e9 ? (v as number) : 0)

export function sanitizeStats(raw: unknown): Record<string, Stats> {
  const out: Record<string, Stats> = {}
  if (!isObj(raw)) return out
  for (const [key, value] of Object.entries(raw)) {
    if (!/^(ai|pvp)\|[345]\|[345]\|(easy|medium|high|-)$/.test(key) || !isObj(value)) continue
    out[key] = {
      p1: count(value.p1),
      p2: count(value.p2),
      draws: count(value.draws),
      streak: count(value.streak),
      best: count(value.best),
    }
  }
  return out
}

/**
 * Convertit l'ancien format (clé `ticTactoe-storage`) en réglages valides :
 * thème, taille de grille, pseudos, symbole, mode et niveau sont conservés.
 * Les anciens scores ne sont pas repris (leur sens a changé).
 */
export function importLegacy(raw: unknown): Settings | null {
  if (!isObj(raw) || !isObj(raw.state)) return null
  const s = raw.state
  const player = isObj(s.player) ? s.player : {}
  const opponent = isObj(s.opponent) ? s.opponent : {}
  const computer = isObj(s.computer) ? s.computer : {}
  const sizeNum = typeof s.boardSize === 'number' ? Math.round(Math.sqrt(s.boardSize)) : 3
  const level = computer.level === 'high' ? 'high' : computer.level === 'medium' ? 'medium' : 'easy'
  return sanitizeSettings({
    mode: computer.state === 'off' ? 'pvp' : 'ai',
    level,
    size: sizeNum,
    winLength: sizeNum,
    p1Symbol: player.prefix,
    names: { p1: player.name === 'player' ? '' : player.name, p2: opponent.name === 'opponent' ? '' : opponent.name },
    theme: s.theme === 'light' ? 'light' : s.theme === 'dark' ? 'dark' : 'system',
  })
}
