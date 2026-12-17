import { describe, expect, it } from 'vitest'
import en from '../src/i18n/en.json'
import fr from '../src/i18n/fr.json'
import { translate } from '../src/i18n'

function keys(node: unknown, prefix = ''): string[] {
  if (Array.isArray(node)) return [`${prefix}[${node.length}]`, ...node.flatMap((n, i) => keys(n, `${prefix}[${i}]`))]
  if (node && typeof node === 'object')
    return Object.entries(node).flatMap(([k, v]) => keys(v, prefix ? `${prefix}.${k}` : k))
  return [prefix]
}

describe('i18n', () => {
  it('FR et EN ont exactement la même structure', () => {
    expect(keys(en).sort()).toEqual(keys(fr).sort())
  })
  it('remplace les variables', () => {
    expect(translate('fr', 'game.turn', { name: 'Zoé', mark: 'X' })).toBe('Au tour de Zoé (X)')
    expect(translate('en', 'game.turn', { name: 'Zoe', mark: 'X' })).toBe('Zoe’s turn (X)')
  })
  it('renvoie la clé si elle est inconnue', () => {
    expect(translate('fr', 'nope.nope')).toBe('nope.nope')
  })
})
