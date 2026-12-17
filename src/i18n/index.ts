import { useCallback } from 'react'
import en from './en.json'
import fr from './fr.json'
import { useGame } from '../store/game'
import type { Lang } from '../store/settings'

export const dictionaries = { fr, en } as const

type Vars = Record<string, string | number>

function lookup(dict: unknown, key: string): unknown {
  return key.split('.').reduce<unknown>((node, part) => {
    if (node && typeof node === 'object') return (node as Record<string, unknown>)[part]
    return undefined
  }, dict)
}

/** Texte traduit ; `{nom}` est remplacé par la valeur correspondante. Retombe sur le français puis sur la clé. */
export function translate(lang: Lang, key: string, vars?: Vars): string {
  const raw = lookup(dictionaries[lang], key) ?? lookup(dictionaries.fr, key)
  if (typeof raw !== 'string') return key
  return vars ? raw.replace(/\{(\w+)\}/g, (_, name: string) => String(vars[name] ?? `{${name}}`)) : raw
}

/** Contenu structuré (listes, sections du guide). */
export function content<T>(lang: Lang, key: string): T {
  return (lookup(dictionaries[lang], key) ?? lookup(dictionaries.fr, key)) as T
}

export function useI18n() {
  const lang = useGame((s) => s.settings.lang)
  const t = useCallback((key: string, vars?: Vars) => translate(lang, key, vars), [lang])
  const c = useCallback(<T,>(key: string) => content<T>(lang, key), [lang])
  return { lang, t, c }
}
