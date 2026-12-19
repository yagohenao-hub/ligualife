import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { LinguaLifeLogo } from '@/components/LinguaLifeLogo'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Button, GlassSurface } from '@/components/ui'
import styles from './domain.module.css'

export interface HeaderNavLink {
  href: string
  label: string
  active?: boolean
}

export interface FloatingHeaderProps {
  links?: HeaderNavLink[]
  ctaHref?: string
  ctaLabel?: string
}

export function FloatingHeader({
  links = [],
  ctaHref = '/login',
  ctaLabel = 'Entrar',
}: FloatingHeaderProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <GlassSurface as="header" className={styles.headerPill}>
        <Link href="/" className={styles.brandLink} aria-label="LinguaLife inicio">
          <LinguaLifeLogo size="sm" />
        </Link>

        {links.length > 0 && (
          <nav className={styles.navPill} aria-label="Navegación principal">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${item.active ? styles.navLinkActive : ''}`.trim()}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        <div className={styles.headerActions}>
          <ThemeToggle compact />
          {ctaHref && (
            <Link
              href={ctaHref}
              className={`ll-btn ll-btn--ghost ll-btn--sm ${styles.desktopCta}`}
            >
              {ctaLabel}
            </Link>
          )}
          {links.length > 0 && (
            <Button
              variant="ghost"
              size="icon"
              className={styles.menuToggle}
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} strokeWidth={2.1} /> : <Menu size={20} strokeWidth={2.1} />}
            </Button>
          )}
        </div>
      </GlassSurface>

      {open && (
        <GlassSurface as="nav" className={styles.mobileDrawer} aria-label="Navegación móvil">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={styles.drawerLink}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          {ctaHref && (
            <div className={styles.drawerAction}>
              <Link
                href={ctaHref}
                className="ll-btn ll-btn--ghost ll-btn--block"
                onClick={() => setOpen(false)}
              >
                {ctaLabel}
              </Link>
            </div>
          )}
        </GlassSurface>
      )}
    </>
  )
}
