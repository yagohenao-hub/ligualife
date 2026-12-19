import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export function ThemeToggle({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  const [theme, setTheme] = useState<'dark' | 'light'>('light')
  const [mounted, setMounted] = useState(false)

  const syncThemeMeta = (mode: 'dark' | 'light') => {
    try {
      const meta = document.querySelector('meta[name="theme-color"]')
      if (meta) meta.setAttribute('content', mode === 'dark' ? '#0B0F15' : '#F4F6FB')
    } catch {}
  }

  useEffect(() => {
    setMounted(true)
    try {
      const attr = document.documentElement.getAttribute('data-theme')
      const saved = localStorage.getItem('lingua_theme')
      const prefersDark =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
      const initial: 'dark' | 'light' =
        saved === 'light' || saved === 'dark'
          ? saved
          : attr === 'light' || attr === 'dark'
            ? attr
            : prefersDark
              ? 'dark'
              : 'light'
      setTheme(initial)
      document.documentElement.setAttribute('data-theme', initial)
      if (initial === 'dark') document.documentElement.classList.add('dark')
      else document.documentElement.classList.remove('dark')
      syncThemeMeta(initial)
    } catch {}
  }, [])

  const toggleTheme = () => {
    const next: 'dark' | 'light' = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    if (next === 'dark') document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
    syncThemeMeta(next)
    try {
      localStorage.setItem('lingua_theme', next)
    } catch {}
  }

  const isDark = mounted && theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`ll-btn ll-btn--ghost ll-btn--sm ${compact ? 'll-btn--icon' : ''} ${className}`.trim()}
      aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
    >
      {isDark ? (
        <>
          <Sun size={16} strokeWidth={2.1} aria-hidden="true" />
          {!compact && <span>Claro</span>}
        </>
      ) : (
        <>
          <Moon size={16} strokeWidth={2.1} aria-hidden="true" />
          {!compact && <span>Oscuro</span>}
        </>
      )}
    </button>
  )
}
