import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export function ThemeToggle({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [mounted, setMounted] = useState(false)

  const syncThemeMeta = (mode: 'dark' | 'light') => {
    try {
      const meta = document.querySelector('meta[name="theme-color"]')
      if (meta) meta.setAttribute('content', mode === 'dark' ? '#090C10' : '#E8EDF7')
    } catch {}
  }

  useEffect(() => {
    setMounted(true)
    try {
      const attr = document.documentElement.getAttribute('data-theme')
      const saved = localStorage.getItem('lingua_theme')
      const initial: 'dark' | 'light' =
        saved === 'light' || attr === 'light' ? 'light' : 'dark'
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

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`cel-theme-toggle ${className}`}
      aria-label={theme === 'dark' ? 'Cambiar a modo claro Celadon' : 'Cambiar a modo oscuro Obsidian'}
      title={theme === 'dark' ? 'Modo Claro Celadon' : 'Modo Oscuro Obsidian'}
      style={compact ? { padding: '0.45rem', minWidth: '38px', justifyContent: 'center' } : undefined}
    >
      {mounted && theme === 'light' ? (
        <>
          <Moon size={16} style={{ color: 'var(--brand-purple, #8C31C5)', flexShrink: 0 }} />
          {!compact && <span className="cel-theme-toggle-label">Obsidian</span>}
        </>
      ) : (
        <>
          <Sun size={16} style={{ color: 'var(--brand-yellow, #FDBA3B)', flexShrink: 0 }} />
          {!compact && <span className="cel-theme-toggle-label">Celadon</span>}
        </>
      )}
    </button>
  )
}
