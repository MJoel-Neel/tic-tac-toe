import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { Monitor, Moon, Sun } from 'lucide-react'
import { useI18n } from '../i18n'
import { useGame } from '../store/game'
import type { ThemePref } from '../store/settings'

const nextTheme: Record<ThemePref, ThemePref> = { system: 'light', light: 'dark', dark: 'system' }
const themeIcon = { system: Monitor, light: Sun, dark: Moon }

function ThemeButton() {
  const { t } = useI18n()
  const theme = useGame((s) => s.settings.theme)
  const setTheme = useGame((s) => s.setTheme)
  const Icon = themeIcon[theme]
  const label = { system: t('settings.themeSystem'), light: t('settings.themeLight'), dark: t('settings.themeDark') }[theme]
  return (
    <button
      type="button"
      className="text-btn"
      aria-label={`${t('nav.theme')} : ${label}`}
      title={`${t('nav.theme')} : ${label}`}
      onClick={() => setTheme(nextTheme[theme])}
    >
      <Icon size={18} aria-hidden="true" />
    </button>
  )
}

function LangButton() {
  const { lang } = useI18n()
  const setLang = useGame((s) => s.setLang)
  const next = lang === 'fr' ? 'en' : 'fr'
  return (
    <button
      type="button"
      className="text-btn text-sm tracking-wide"
      lang={next}
      aria-label={next === 'fr' ? 'Passer en français' : 'Switch to English'}
      onClick={() => setLang(next)}
    >
      {next.toUpperCase()}
    </button>
  )
}

export default function Layout() {
  const { t, lang } = useI18n()
  const theme = useGame((s) => s.settings.theme)
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const first = useRef(true)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'system') root.removeAttribute('data-theme')
    else root.setAttribute('data-theme', theme)
  }, [theme])

  // Après un changement de page, le focus revient sur le contenu (lecteurs d'écran et clavier).
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    mainRef.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [pathname])

  const link = ({ isActive }: { isActive: boolean }) =>
    `text-btn text-sm ${isActive ? 'underline decoration-accent underline-offset-8' : ''}`

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only-focusable fixed left-4 top-4 z-50 rounded bg-fg px-3 py-2 text-bg">
        {t('nav.skip')}
      </a>
      <header className="border-b border-line">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-4 py-2 sm:px-6">
          <Link to="/" className="font-display text-2xl leading-none">
            {t('app.name')}
          </Link>
          <nav aria-label={t('nav.main')} className="flex items-center gap-2 sm:gap-4">
            <NavLink to="/game" className={link}>
              {t('nav.play')}
            </NavLink>
            <NavLink to="/guide" className={link}>
              {t('nav.guide')}
            </NavLink>
            <LangButton />
            <ThemeButton />
          </nav>
        </div>
      </header>
      <main id="main" ref={mainRef} tabIndex={-1} className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        <Outlet />
      </main>
      <footer className="border-t border-line">
        <p className="mx-auto w-full max-w-3xl px-4 py-6 text-sm text-muted sm:px-6">
          {t('footer.text', { year: new Date().getFullYear() })}
        </p>
      </footer>
    </div>
  )
}
