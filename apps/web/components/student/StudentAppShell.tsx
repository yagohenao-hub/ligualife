import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import {
  BookOpen,
  Calendar,
  Clock,
  Download,
  FileText,
  Home,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Star,
  Target,
  X,
} from 'lucide-react'
import { LinguaLifeLogo } from '@/components/LinguaLifeLogo'
import { ThemeToggle } from '@/components/ThemeToggle'
import { useStudentPortal } from '@/context/StudentPortalContext'
import { usePwaInstall } from '@/hooks/usePwaInstall'
import { TopicStudyModals } from '@/components/student/TopicStudyModals'
import { ClassActionModals } from '@/components/student/ClassActionModals'
import styles from '@/styles/StudentAppShell.module.css'

export type StudentNavKey = 'summary' | 'classes' | 'topics' | 'vocabulary'

interface StudentAppShellProps {
  activeNav: StudentNavKey
  requireAuth?: boolean
  children: React.ReactNode
}

interface NavItemConfig {
  key: StudentNavKey
  label: string
  shortLabel: string
  href: string
  icon: React.ReactNode
}

// Future scalable modules can be added here and will automatically appear in the Desktop Sidebar & Mobile Drawer
interface ExtraModuleConfig {
  id: string
  label: string
  href: string
  icon: React.ReactNode
  badge?: string
}

const EXTRA_SIDEBAR_MODULES: ExtraModuleConfig[] = []

export function StudentAppShell({
  activeNav,
  requireAuth = true,
  children,
}: StudentAppShellProps) {
  const router = useRouter()
  const {
    profile,
    hydrated,
    upcoming,
    completed,
    courseTotal,
    toastBanner,
    dismissToast,
    openScheduleModal,
    openRateModal,
    openTeacherNotesModal,
    setShowIosInstallModal,
    logout,
  } = useStudentPortal()

  const { canInstall, isIOS, isStandalone, promptInstall } = usePwaInstall()

  // Desktop sidebar starts collapsed (76px rail) by default, remembers user preference
  const [sidebarExpanded, setSidebarExpanded] = useState(false)
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('ll_sidebar_expanded')
      if (saved === '1') setSidebarExpanded(true)
    } catch {}
  }, [])

  const toggleDesktopSidebar = () => {
    setSidebarExpanded((prev) => {
      const next = !prev
      try {
        localStorage.setItem('ll_sidebar_expanded', next ? '1' : '0')
      } catch {}
      return next
    })
  }

  // Redirect to login if auth is required and no profile after hydration
  useEffect(() => {
    if (!hydrated) return
    if (requireAuth && !profile) {
      router.replace('/login')
    }
  }, [hydrated, requireAuth, profile, router])

  // Close mobile drawer on route change or Escape
  useEffect(() => {
    const close = () => setMobileDrawerOpen(false)
    router.events.on('routeChangeStart', close)
    return () => {
      router.events.off('routeChangeStart', close)
    }
  }, [router.events])

  useEffect(() => {
    if (!mobileDrawerOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileDrawerOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileDrawerOpen])

  if (requireAuth && (!hydrated || !profile)) {
    return null
  }

  const navItems: NavItemConfig[] = [
    { key: 'summary', label: 'Inicio', shortLabel: 'Inicio', href: '/student', icon: <Home size={20} strokeWidth={2.1} /> },
    { key: 'classes', label: 'Clases', shortLabel: 'Clases', href: '/student/classes', icon: <Calendar size={20} strokeWidth={2.1} /> },
    { key: 'topics', label: 'Temario', shortLabel: 'Temario', href: '/student/topics', icon: <BookOpen size={20} strokeWidth={2.1} /> },
    { key: 'vocabulary', label: 'Vocabulario', shortLabel: 'Vocab.', href: '/student/vocabulary', icon: <Target size={20} strokeWidth={2.1} /> },
  ]

  const firstName = profile?.name?.split(' ')[0] || 'Estudiante'
  const initials = (profile?.name || 'E')
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()
  const cycleNumber = Math.floor(completed.length / 8) + 1
  const showInstallAction = !isStandalone && (canInstall || isIOS)

  const handleInstallClick = async () => {
    setMobileDrawerOpen(false)
    const result = await promptInstall()
    if (result === 'ios') {
      setShowIosInstallModal(true)
    }
  }

  const getBadgeForNav = (key: StudentNavKey) => {
    if (key === 'classes' && upcoming.length > 0) {
      return { text: String(upcoming.length), accent: Boolean(profile && profile.tokens > 0) }
    }
    if (key === 'topics' && completed.length > 0) {
      return { text: `${completed.length}/${courseTotal}`, accent: false }
    }
    return null
  }

  return (
    <div className={styles.shellRoot}>
      {/* ═══ DESKTOP COLLAPSIBLE SIDEBAR (>= 900px) ═══ */}
      <aside
        className={`${styles.sidebarDesktop} ${sidebarExpanded ? styles.sidebarExpanded : ''}`}
        aria-label="Menú principal del portal"
      >
        <div
          className={`${styles.sidebarHeader} ${!sidebarExpanded ? styles.sidebarHeaderCollapsed : ''}`}
        >
          <Link href="/student" className={styles.logoLink} title="LinguaLife — Inicio">
            <LinguaLifeLogo size="sm" showText={sidebarExpanded} />
          </Link>
          <button
            type="button"
            className={styles.collapseToggleBtn}
            onClick={toggleDesktopSidebar}
            title={sidebarExpanded ? 'Colapsar menú' : 'Desplegar menú'}
            aria-label={sidebarExpanded ? 'Colapsar menú' : 'Desplegar menú'}
          >
            {sidebarExpanded ? <PanelLeftClose size={18} strokeWidth={2.1} /> : <PanelLeftOpen size={18} strokeWidth={2.1} />}
          </button>
        </div>

        <nav className={styles.navGroup} aria-label="Secciones principales">
          {sidebarExpanded && <span className={styles.navGroupLabel}>Principal</span>}
          {navItems.map((item) => {
            const isActive = activeNav === item.key
            const badge = getBadgeForNav(item.key)
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`${styles.navItem} ${!sidebarExpanded ? styles.navItemCollapsed : ''} ${
                  isActive ? styles.navItemActive : ''
                }`}
                title={!sidebarExpanded ? item.label : undefined}
              >
                <span className={styles.navIconWrap}>
                  {item.icon}
                  {!sidebarExpanded && item.key === 'classes' && profile && profile.tokens > 0 && (
                    <span className={styles.navDotIndicator} />
                  )}
                </span>
                {sidebarExpanded && <span className={styles.navLabel}>{item.label}</span>}
                {sidebarExpanded && badge && (
                  <span className={`${styles.navBadge} ${badge.accent ? styles.navBadgeAccent : ''}`}>
                    {badge.text}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>

        {EXTRA_SIDEBAR_MODULES.length > 0 && (
          <>
            <div className={styles.navDivider} />
            <nav className={styles.navGroup} aria-label="Explorar">
              {sidebarExpanded && <span className={styles.navGroupLabel}>Explorar</span>}
              {EXTRA_SIDEBAR_MODULES.map((mod) => (
                <Link
                  key={mod.id}
                  href={mod.href}
                  className={`${styles.navItem} ${!sidebarExpanded ? styles.navItemCollapsed : ''}`}
                  title={!sidebarExpanded ? mod.label : undefined}
                >
                  <span className={styles.navIconWrap}>{mod.icon}</span>
                  {sidebarExpanded && <span className={styles.navLabel}>{mod.label}</span>}
                  {sidebarExpanded && mod.badge && <span className={styles.navBadge}>{mod.badge}</span>}
                </Link>
              ))}
            </nav>
          </>
        )}

        {profile?.teacherId && (
          <>
            <div className={styles.navDivider} />
            <div className={styles.navGroup}>
              {sidebarExpanded && <span className={styles.navGroupLabel}>Utilidades</span>}
              <button
                type="button"
                className={`${styles.navItem} ${!sidebarExpanded ? styles.navItemCollapsed : ''}`}
                onClick={openScheduleModal}
                title={!sidebarExpanded ? 'Horario del profesor' : undefined}
              >
                <span className={styles.navIconWrap}><Clock size={19} strokeWidth={2.1} /></span>
                {sidebarExpanded && <span className={styles.navLabel}>Horario Regular</span>}
              </button>
              <button
                type="button"
                className={`${styles.navItem} ${!sidebarExpanded ? styles.navItemCollapsed : ''}`}
                onClick={openTeacherNotesModal}
                title={!sidebarExpanded ? 'Notas del profesor' : undefined}
              >
                <span className={styles.navIconWrap}><FileText size={19} /></span>
                {sidebarExpanded && <span className={styles.navLabel}>Notas del Profesor</span>}
              </button>
              <button
                type="button"
                className={`${styles.navItem} ${!sidebarExpanded ? styles.navItemCollapsed : ''}`}
                onClick={openRateModal}
                title={!sidebarExpanded ? 'Calificar profesor' : undefined}
              >
                <span className={styles.navIconWrap}><Star size={19} strokeWidth={2.1} /></span>
                {sidebarExpanded && <span className={styles.navLabel}>Calificar Profesor</span>}
              </button>
            </div>
          </>
        )}

        <div className={styles.sidebarSpacer} />

        <div className={styles.sidebarFooter}>
          {showInstallAction && (
            <button
              type="button"
              className={styles.installBtn}
              onClick={handleInstallClick}
              title="Instalar LinguaLife como App"
            >
              <Download size={16} strokeWidth={2.1} />
              {sidebarExpanded && <span>Instalar App</span>}
            </button>
          )}

          {profile && (
            <div
              className={`${styles.profileMiniCard} ${
                !sidebarExpanded ? styles.profileMiniCardCollapsed : ''
              }`}
              title={!sidebarExpanded ? `${profile.name} · Ciclo ${cycleNumber}` : undefined}
            >
              <span className={styles.avatarCircle}>{initials}</span>
              {sidebarExpanded && (
                <div className={styles.profileMeta}>
                  <span className={styles.profileName}>{firstName}</span>
                  <span className={styles.profileSub}>Ciclo {cycleNumber}</span>
                </div>
              )}
            </div>
          )}

          <div
            className={`${styles.footerActionsRow} ${
              !sidebarExpanded ? styles.footerActionsCollapsed : ''
            }`}
          >
            <ThemeToggle compact={!sidebarExpanded} />
            {profile && (
              <button
                type="button"
                className={styles.logoutBtn}
                onClick={logout}
                title="Cerrar sesión"
                aria-label="Cerrar sesión"
              >
                <LogOut size={16} strokeWidth={2.1} />
                {sidebarExpanded && <span>Salir</span>}
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* ═══ MOBILE TOP APP BAR (< 900px) ═══ */}
      <header className={styles.mobileTopBar}>
        <div className={styles.mobileTopLeft}>
          <button
            type="button"
            className={styles.menuHamburgerBtn}
            onClick={() => setMobileDrawerOpen(true)}
            aria-label="Abrir menú lateral"
          >
            <Menu size={20} strokeWidth={2.1} />
          </button>
          <Link href="/student" className={styles.logoLink}>
            <LinguaLifeLogo size="sm" />
          </Link>
        </div>

        <div className={styles.mobileTopRight}>
          <ThemeToggle compact />
        </div>
      </header>

      {/* ═══ MOBILE SLIDE-IN SIDEBAR DRAWER (< 900px) ═══ */}
      {mobileDrawerOpen && (
        <div
          className={styles.drawerOverlay}
          onClick={() => setMobileDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
        >
          <div className={styles.drawerPanel} onClick={(e) => e.stopPropagation()}>
            <div className={styles.drawerHeader}>
              <LinguaLifeLogo size="sm" />
              <button
                type="button"
                className={styles.drawerCloseBtn}
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Cerrar menú"
              >
                <X size={18} strokeWidth={2.1} />
              </button>
            </div>

            {profile && (
              <div className={`${styles.profileMiniCard} ${styles.drawerProfile}`}>
                <span className={styles.avatarCircle}>{initials}</span>
                <div className={styles.profileMeta}>
                  <span className={styles.profileName}>{profile.name}</span>
                  <span className={styles.profileSub}>
                    Ciclo {cycleNumber}
                    {profile.teacherName ? ` · Prof. ${profile.teacherName.split(' ')[0]}` : ''}
                  </span>
                </div>
              </div>
            )}

            <nav className={styles.navGroup} aria-label="Secciones principales">
              <span className={styles.navGroupLabel}>Principal</span>
              {navItems.map((item) => {
                const isActive = activeNav === item.key
                const badge = getBadgeForNav(item.key)
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
                    onClick={() => setMobileDrawerOpen(false)}
                  >
                    <span className={styles.navIconWrap}>{item.icon}</span>
                    <span className={styles.navLabel}>{item.label}</span>
                    {badge && (
                      <span className={`${styles.navBadge} ${badge.accent ? styles.navBadgeAccent : ''}`}>
                        {badge.text}
                      </span>
                    )}
                  </Link>
                )
              })}
            </nav>

            {EXTRA_SIDEBAR_MODULES.length > 0 && (
              <>
                <div className={styles.navDivider} />
                <nav className={styles.navGroup} aria-label="Explorar">
                  <span className={styles.navGroupLabel}>Explorar</span>
                  {EXTRA_SIDEBAR_MODULES.map((mod) => (
                    <Link
                      key={mod.id}
                      href={mod.href}
                      className={styles.navItem}
                      onClick={() => setMobileDrawerOpen(false)}
                    >
                      <span className={styles.navIconWrap}>{mod.icon}</span>
                      <span className={styles.navLabel}>{mod.label}</span>
                      {mod.badge && <span className={styles.navBadge}>{mod.badge}</span>}
                    </Link>
                  ))}
                </nav>
              </>
            )}

            {profile?.teacherId && (
              <>
                <div className={styles.navDivider} />
                <div className={styles.navGroup}>
                  <span className={styles.navGroupLabel}>Utilidades</span>
                  <button
                    type="button"
                    className={styles.navItem}
                    onClick={() => {
                      setMobileDrawerOpen(false)
                      openScheduleModal()
                    }}
                  >
                    <span className={styles.navIconWrap}><Clock size={19} strokeWidth={2.1} /></span>
                    <span className={styles.navLabel}>Ajustar Horario Regular</span>
                  </button>
                  <button
                    type="button"
                    className={styles.navItem}
                    onClick={() => {
                      setMobileDrawerOpen(false)
                      openTeacherNotesModal()
                    }}
                  >
                    <span className={styles.navIconWrap}><FileText size={19} /></span>
                    <span className={styles.navLabel}>Notas del Profesor</span>
                  </button>
                  <button
                    type="button"
                    className={styles.navItem}
                    onClick={() => {
                      setMobileDrawerOpen(false)
                      openRateModal()
                    }}
                  >
                    <span className={styles.navIconWrap}><Star size={19} strokeWidth={2.1} /></span>
                    <span className={styles.navLabel}>Calificar a tu Profesor</span>
                  </button>
                </div>
              </>
            )}

            <div className={styles.sidebarSpacer} />

            <div className={styles.sidebarFooter}>
              {showInstallAction && (
                <button type="button" className={styles.installBtn} onClick={handleInstallClick}>
                  <Download size={16} strokeWidth={2.1} />
                  <span>Instalar LinguaLife App</span>
                </button>
              )}

              {profile && (
                <button
                  type="button"
                  className={styles.logoutBtn}
                  onClick={() => {
                    setMobileDrawerOpen(false)
                    logout()
                  }}
                >
                  <LogOut size={16} strokeWidth={2.1} />
                  <span>Cerrar sesión</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ═══ FLOATING GLASS TOAST (Nivel 2 — máx 2 capas) ═══ */}
      {toastBanner && (
        <div
          role="status"
          aria-live="polite"
          className={`ll-glass ${toastBanner.type === 'success' ? 'll-glass--ok' : 'll-glass--err'} ${styles.floatingToast}`}
        >
          <span>{toastBanner.text}</span>
          <button
            type="button"
            className={styles.toastCloseBtn}
            onClick={dismissToast}
            aria-label="Cerrar notificación"
          >
            <X size={16} strokeWidth={2.1} />
          </button>
        </div>
      )}

      {/* ═══ MAIN CONTENT STAGE ═══ */}
      <main className={styles.mainStage}>
        <div className={styles.contentInner}>
          {children}
        </div>
      </main>

      {/* ═══ MOBILE FIXED BOTTOM TAB BAR — ONLY 4 PRIORITY ITEMS (< 900px) ═══ */}
      <nav className={styles.mobileBottomBar} aria-label="Navegación rápida móvil">
        {navItems.map((item) => {
          const isActive = activeNav === item.key
          return (
            <Link
              key={item.key}
              href={item.href}
              className={`${styles.bottomTabItem} ${isActive ? styles.bottomTabActive : ''}`}
            >
              <span className={styles.bottomTabIconWrap}>
                {item.icon}
                {item.key === 'classes' && profile && profile.tokens > 0 && (
                  <span className={styles.navDotIndicator} />
                )}
              </span>
              <span>{item.shortLabel}</span>
            </Link>
          )
        })}
      </nav>

      {/* ═══ SHARED GLOBAL MODALS ═══ */}
      <TopicStudyModals />
      <ClassActionModals />
    </div>
  )
}
