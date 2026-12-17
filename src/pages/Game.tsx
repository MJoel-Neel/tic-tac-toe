import { useState } from 'react'
import { RotateCcw, Settings as SettingsIcon, Undo2 } from 'lucide-react'
import { Board } from '../components/Board'
import { SettingsDialog } from '../components/SettingsDialog'
import { useAiTurn } from '../hooks/useAiTurn'
import { useConfetti } from '../hooks/useConfetti'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useI18n } from '../i18n'
import { currentStats, symbolOf, useGame } from '../store/game'
import type { PlayerId } from '../store/game'

export default function Game() {
  const { t } = useI18n()
  useDocumentMeta(t('seo.game.title'), t('seo.game.description'))

  const board = useGame((s) => s.board)
  const result = useGame((s) => s.result)
  const turn = useGame((s) => s.turn)
  const moves = useGame((s) => s.moves)
  const starter = useGame((s) => s.starter)
  const settings = useGame((s) => s.settings)
  const stats = useGame(currentStats)
  const play = useGame((s) => s.play)
  const undo = useGame((s) => s.undo)
  const newRound = useGame((s) => s.newRound)
  const [open, setOpen] = useState(false)

  const aiThinking = useAiTurn()
  const ai = settings.mode === 'ai'
  useConfetti(result, !ai || result?.winner === settings.p1Symbol)

  const nameOf = (p: PlayerId) =>
    p === 1 ? settings.names.p1 || t('players.p1') : ai ? t('players.computer') : settings.names.p2 || t('players.p2')
  const playerOfMark = (m: typeof turn): PlayerId => (m === settings.p1Symbol ? 1 : 2)

  let status: string
  if (result?.winner) status = t('game.won', { name: nameOf(playerOfMark(result.winner)) })
  else if (result) status = t('game.draw')
  else if (aiThinking) status = t('game.thinking', { name: nameOf(2) })
  else status = t('game.turn', { name: nameOf(playerOfMark(turn)), mark: turn })

  const canUndo = !result && moves.length > 0 && !(ai && starter === 2 && moves.length === 1)
  const opponent = ai ? t('game.vsAi', { level: t(`levels.${settings.level}`).toLowerCase() }) : t('game.vsHuman')
  const total = stats.p1 + stats.p2 + stats.draws

  return (
    <div>
      <h1 className="sr-only">{t('game.title')}</h1>

      <section aria-label={t('game.score')} className="grid grid-cols-[1fr_auto_1fr] items-end gap-4 border-b border-line pb-6">
        {([1, 2] as const).map((p) => (
          <div key={p} className={p === 2 ? 'order-3 text-right' : 'order-1'}>
            <p className="truncate text-sm text-muted">
              {nameOf(p)} · {symbolOf(settings, p)}
            </p>
            <p className="font-display text-6xl leading-none tabular-nums">{p === 1 ? stats.p1 : stats.p2}</p>
          </div>
        ))}
        <div className="order-2 pb-1 text-center text-sm text-muted">
          <p>{t('game.draws')}</p>
          <p className="tabular-nums">{stats.draws}</p>
        </div>
      </section>

      <p role="status" aria-live="polite" className={`mt-8 min-h-8 text-center text-xl ${result?.winner ? 'text-accent' : ''}`}>
        {status}
      </p>

      <div className="mt-4">
        <Board board={board} winLine={result?.line} locked={!!result || aiThinking} onPlay={play} />
      </div>
      <p className="mt-3 text-center text-sm text-muted">
        {t('game.config', { size: settings.size, k: settings.winLength, opponent })}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6">
        <button type="button" className="text-btn" onClick={() => newRound(!!result)}>
          <RotateCcw size={16} aria-hidden="true" />
          {result ? t('game.newRound') : t('game.restart')}
        </button>
        <button type="button" className="text-btn" onClick={undo} disabled={!canUndo}>
          <Undo2 size={16} aria-hidden="true" />
          {t('game.undo')}
        </button>
        <button type="button" className="text-btn" onClick={() => setOpen(true)}>
          <SettingsIcon size={16} aria-hidden="true" />
          {t('game.settings')}
        </button>
      </div>
      <p className="mt-6 hidden text-center text-sm text-muted sm:block">{t('game.keyboard')}</p>

      <details className="mt-10 border-t border-line pt-4">
        <summary className="cursor-pointer py-2">{t('game.stats')}</summary>
        {total === 0 ? (
          <p className="py-2 text-muted">{t('game.noGames')}</p>
        ) : (
          <dl className="grid grid-cols-2 gap-y-1 py-2 sm:grid-cols-[1fr_auto]">
            {(
              [
                [t('game.wins') + ' · ' + nameOf(1), stats.p1],
                [t('game.wins') + ' · ' + nameOf(2), stats.p2],
                [t('game.draws'), stats.draws],
                [t('game.streak'), stats.streak],
                [t('game.best'), stats.best],
              ] as Array<[string, number]>
            ).map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="text-muted">{label}</dt>
                <dd className="text-right tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </details>

      <SettingsDialog open={open} onClose={() => setOpen(false)} />
    </div>
  )
}
