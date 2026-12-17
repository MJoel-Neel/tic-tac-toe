import { useEffect, useId, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { X } from 'lucide-react'
import { BOARD_SIZES, LEVELS, winLengthOptions } from '../game/types'
import type { Mark } from '../game/types'
import { useI18n } from '../i18n'
import { useGame } from '../store/game'
import type { PlayerId } from '../store/game'
import { NAME_MAX, validateName } from '../store/settings'
import type { Lang, ThemePref } from '../store/settings'

interface ChoiceProps<T extends string | number> {
  legend: string
  value: T
  options: ReadonlyArray<{ value: T; label: string }>
  onChange: (v: T) => void
}

function Choice<T extends string | number>({ legend, value, options, onChange }: ChoiceProps<T>) {
  const name = useId()
  return (
    <fieldset className="border-0 p-0">
      <legend className="mb-2 text-sm text-muted">{legend}</legend>
      <div className="flex flex-wrap gap-x-5 gap-y-1">
        {options.map((o) => (
          <label key={String(o.value)} className="cursor-pointer">
            <input
              type="radio"
              className="peer sr-only"
              name={name}
              checked={o.value === value}
              onChange={() => onChange(o.value)}
            />
            <span className="inline-flex min-h-11 items-center border-b border-transparent text-muted peer-checked:border-accent peer-checked:text-fg peer-focus-visible:outline-2 peer-focus-visible:outline-accent">
              {o.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Section({ children }: { children: ReactNode }) {
  return <div className="border-t border-line py-5 first:border-t-0">{children}</div>
}

function NameField({ player }: { player: PlayerId }) {
  const { t } = useI18n()
  const stored = useGame((s) => (player === 1 ? s.settings.names.p1 : s.settings.names.p2))
  const setName = useGame((s) => s.setName)
  const [draft, setDraft] = useState(stored)
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  const id = useId()

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const problem = validateName(draft)
    if (problem) {
      setError(t(`settings.errors.${problem}`))
      setSaved(false)
      return
    }
    setError(null)
    setSaved(setName(player, draft))
  }

  return (
    <form onSubmit={submit} className="mb-4 last:mb-0" noValidate>
      <label htmlFor={id} className="mb-1 block text-sm text-muted">
        {t(player === 1 ? 'settings.name1' : 'settings.name2')}
      </label>
      <div className="flex items-end gap-3">
        <input
          id={id}
          className="field"
          value={draft}
          maxLength={NAME_MAX}
          autoComplete="off"
          placeholder={t(player === 1 ? 'players.p1' : 'players.p2')}
          aria-invalid={error !== null}
          aria-describedby={`${id}-msg`}
          onChange={(e) => {
            setDraft(e.target.value)
            setSaved(false)
          }}
        />
        <button type="submit" className="text-btn shrink-0">
          {t('settings.save')}
        </button>
      </div>
      <p id={`${id}-msg`} role={error ? 'alert' : 'status'} className={`mt-1 min-h-5 text-sm ${error ? 'text-accent' : 'text-muted'}`}>
        {error ?? (saved ? t('settings.saved') : '')}
      </p>
    </form>
  )
}

export function SettingsDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, lang } = useI18n()
  const ref = useRef<HTMLDialogElement>(null)
  const settings = useGame((s) => s.settings)
  const configure = useGame((s) => s.configure)
  const setTheme = useGame((s) => s.setTheme)
  const setLang = useGame((s) => s.setLang)
  const resetStats = useGame((s) => s.resetStats)
  const [confirming, setConfirming] = useState(false)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  const symbols: Array<{ value: Mark; label: string }> = [
    { value: 'X', label: 'X' },
    { value: 'O', label: 'O' },
  ]

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="settings-title"
      onClose={() => {
        setConfirming(false)
        onClose()
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      <div className="flex h-full flex-col overflow-y-auto px-6 pb-10 pt-5">
        <div className="flex items-center justify-between">
          <h2 id="settings-title" className="font-display text-3xl">
            {t('settings.title')}
          </h2>
          <button type="button" className="text-btn" onClick={onClose} aria-label={t('settings.close')}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <p className="mt-2 text-sm text-muted">{t('settings.relaunch')}</p>

        <div className="mt-4">
          <Section>
            <Choice
              legend={t('settings.mode')}
              value={settings.mode}
              options={[
                { value: 'ai', label: t('settings.modeAi') },
                { value: 'pvp', label: t('settings.modePvp') },
              ]}
              onChange={(mode) => configure({ mode })}
            />
          </Section>
          {settings.mode === 'ai' && (
            <Section>
              <Choice
                legend={t('settings.level')}
                value={settings.level}
                options={LEVELS.map((l) => ({ value: l, label: t(`levels.${l}`) }))}
                onChange={(level) => configure({ level })}
              />
            </Section>
          )}
          <Section>
            <Choice
              legend={t('settings.size')}
              value={settings.size}
              options={BOARD_SIZES.map((n) => ({ value: n, label: `${n}×${n}` }))}
              onChange={(size) => configure({ size })}
            />
            {settings.size > 3 && (
              <div className="mt-4">
                <Choice
                  legend={t('settings.winLength')}
                  value={settings.winLength}
                  options={winLengthOptions(settings.size).map((k) => ({ value: k, label: t('settings.winLengthValue', { k }) }))}
                  onChange={(winLength) => configure({ winLength })}
                />
              </div>
            )}
          </Section>
          <Section>
            <Choice legend={t('settings.symbol')} value={settings.p1Symbol} options={symbols} onChange={(p1Symbol) => configure({ p1Symbol })} />
          </Section>
          <Section>
            <p className="mb-3 text-sm text-muted">{t('settings.names')}</p>
            {/* clé = langue : le texte d’exemple suit la langue */}
            <NameField key={`p1-${lang}`} player={1} />
            {settings.mode === 'pvp' && <NameField key={`p2-${lang}`} player={2} />}
          </Section>
          <Section>
            <Choice
              legend={t('settings.theme')}
              value={settings.theme}
              options={(
                [
                  ['system', t('settings.themeSystem')],
                  ['light', t('settings.themeLight')],
                  ['dark', t('settings.themeDark')],
                ] as Array<[ThemePref, string]>
              ).map(([value, label]) => ({ value, label }))}
              onChange={setTheme}
            />
            <div className="mt-4">
              <Choice
                legend={t('settings.language')}
                value={settings.lang}
                options={([['fr', 'Français'], ['en', 'English']] as Array<[Lang, string]>).map(([value, label]) => ({ value, label }))}
                onChange={setLang}
              />
            </div>
          </Section>
          <Section>
            {confirming ? (
              <div role="alertdialog" aria-label={t('settings.confirmReset')}>
                <p className="mb-2">{t('settings.confirmReset')}</p>
                <div className="flex gap-4">
                  <button
                    type="button"
                    className="text-btn text-accent"
                    onClick={() => {
                      resetStats()
                      setConfirming(false)
                    }}
                  >
                    {t('settings.yes')}
                  </button>
                  <button type="button" className="text-btn" onClick={() => setConfirming(false)}>
                    {t('settings.no')}
                  </button>
                </div>
              </div>
            ) : (
              <button type="button" className="text-btn text-left" onClick={() => setConfirming(true)}>
                {t('settings.resetStats')}
              </button>
            )}
          </Section>
        </div>
      </div>
    </dialog>
  )
}
