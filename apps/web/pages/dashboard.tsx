import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import {
  AlertCircle,
  AlertTriangle,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  DollarSign,
  FileText,
  Filter,
  Folder,
  Save,
  TrendingUp,
  Users,
  X,
  Zap,
} from 'lucide-react'
import { useRequireAuth } from '@/hooks/useRequireAuth'
import { useAppContext } from '@/context/AppContext'
import { SessionCard } from '@/components/SessionCard'
import { LinguaLifeLogo } from '@/components/LinguaLifeLogo'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Toast } from '@/components/ui'
import type { Session } from '@/types'
import type { StudioData, StudioStudent } from './api/studio'
import styles from '@/styles/Dashboard.module.css'

type Tab = 'agenda' | 'studio'

const DAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
const HOURS = ['6am', '7am', '8am', '9am', '10am', '11am', '12pm', '1pm', '2pm', '3pm', '4pm', '5pm', '6pm', '7pm', '8pm']

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

function formatCOP(amount: number) {
  if (amount >= 1000000) return `$${(amount / 1000000).toFixed(1)}M`
  if (amount >= 1000) return `$${Math.round(amount / 1000)}K`
  return `$${amount}`
}

export default function DashboardPage() {
  const session = useRequireAuth()
  const router = useRouter()
  const { setAppState } = useAppContext()

  const [tab, setTab] = useState<Tab>('agenda')
  const [sessions, setSessions] = useState<Session[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [isSearchExpanded, setIsSearchExpanded] = useState(false)
  const [toast, setToast] = useState<{ msg: string; tone: 'neutral' | 'ok' | 'err' } | null>(null)
  const showToast = (msg: string, tone: 'neutral' | 'ok' | 'err' = 'neutral') => {
    setToast({ msg, tone })
    setTimeout(() => setToast(prev => (prev?.msg === msg ? null : prev)), 4000)
  }

  // Studio state
  const [studioData, setStudioData] = useState<StudioData | null>(null)
  const [studioLoading, setStudioLoading] = useState(false)
  const [availability, setAvailability] = useState<boolean[][]>(
    () => Array.from({ length: HOURS.length }, () => Array(DAYS.length).fill(false))
  )
  const [isDragging, setIsDragging] = useState(false)
  const [dragValue, setDragValue] = useState(false)
  const [savingAvail, setSavingAvail] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')

  // SS state
  const [showSSModal, setShowSSModal] = useState(false)
  const [ssDocUrl, setSsDocUrl] = useState('')
  const [ssExpiryDate, setSsExpiryDate] = useState('')
  const [ssLoading, setSsLoading] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')

  useEffect(() => {
    const handleUp = () => setIsDragging(false)
    window.addEventListener('mouseup', handleUp)
    return () => window.removeEventListener('mouseup', handleUp)
  }, [])

  useEffect(() => {
    if (!session) return
    loadSessions()
  }, [session])

  useEffect(() => {
    if (tab === 'studio' && !studioData && session) loadStudio()
  }, [tab, session])

  async function loadSessions() {
    setLoading(true)
    setError(null)
    const today = new Date().toISOString().slice(0, 10)
    try {
      const res = await fetch(`/api/sessions?teacherId=${session!.teacherId}&teacherName=${encodeURIComponent(session!.name)}&date=${today}`)
      const data = await res.json()
      if (!res.ok) { setError(data.error || 'Error al cargar sesiones'); return }
      setSessions(data)
    } catch {
      setError('Error de conexión')
    } finally {
      setLoading(false)
    }
  }

  async function handleConfirmHoliday(s: Session) {
    try {
      const res = await fetch('/api/confirm-holiday', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: s.id, role: 'teacher' }),
      })
      if (!res.ok) throw new Error('Error')
      loadSessions()
    } catch {
      showToast('Error al confirmar clase en festivo', 'err')
    }
  }

  async function loadStudio() {
    setStudioLoading(true)
    try {
      const res = await fetch(`/api/studio?teacherName=${encodeURIComponent(session!.name)}&teacherId=${session!.teacherId}`)
      const data = await res.json()
      if (res.ok) {
        setStudioData(data)
        if (data.availability) {
          try {
            setAvailability(JSON.parse(data.availability))
          } catch (e) {
            console.error('Error parsing availability', e)
          }
        }
        // Pre-fill SS modal fields if already set
        if (data.ssExpiryDate) setSsExpiryDate(data.ssExpiryDate)
        if (data.ssDocumentUrl) setSsDocUrl(data.ssDocumentUrl)
      }
    } finally {
      setStudioLoading(false)
    }
  }

  function handleSessionClick(s: Session) {
    setAppState({ currentSession: s })
    router.push(`/classroom?sessionId=${s.id}`)
  }

  async function handleReschedule(s: Session) {
    if (!confirm('¿Seguro que deseas reagendar esta sesión? Esta acción la cancelará y moverá el progreso curricular a la próxima clase agendada de este estudiante.')) return

    try {
      setLoading(true)
      const res = await fetch('/api/reschedule-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: s.id }),
      })
      if (!res.ok) throw new Error('Error al reagendar')
      showToast('Clase reagendada correctamente.', 'ok')
      loadSessions()
    } catch (e) {
      showToast('Hubo un error al reagendar', 'err')
      setLoading(false)
    }
  }

  function handleLogout() {
    sessionStorage.removeItem('lingualife_session')
    router.replace('/')
  }

  function updateCell(row: number, col: number, value: boolean) {
    setAvailability(prev => {
      if (prev[row][col] === value) return prev
      const next = prev.map(r => [...r])
      next[row][col] = value
      return next
    })
  }

  function handleMouseDown(row: number, col: number, currentStatus: string | null) {
    if (currentStatus === 'booked' || currentStatus === 'extra') return
    const newValue = !availability[row][col]
    setDragValue(newValue)
    setIsDragging(true)
    updateCell(row, col, newValue)
  }

  function handleMouseEnter(row: number, col: number, currentStatus: string | null) {
    if (isDragging && currentStatus !== 'booked' && currentStatus !== 'extra') {
      updateCell(row, col, dragValue)
    }
  }

  async function saveAvailability() {
    if (!session) return
    setSavingAvail('saving')
    try {
      const res = await fetch('/api/teacher/availability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          teacherId: session.teacherId,
          availability: JSON.stringify(availability),
        }),
      })
      setSavingAvail(res.ok ? 'saved' : 'error')
    } catch {
      setSavingAvail('error')
    } finally {
      setTimeout(() => setSavingAvail('idle'), 2500)
    }
  }

  async function saveSSDocument() {
    if (!session) return
    setSsLoading('saving')
    try {
      const res = await fetch('/api/teacher/update-ss', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          teacherId: session.teacherId,
          ssDocumentUrl: ssDocUrl || undefined,
          ssExpiryDate: ssExpiryDate || undefined,
        }),
      })
      if (res.ok) {
        setSsLoading('saved')
        // Update local state so banner refreshes
        setStudioData((prev: any) => prev ? {
          ...prev,
          ssDocumentUrl: ssDocUrl || prev.ssDocumentUrl,
          ssExpiryDate: ssExpiryDate || prev.ssExpiryDate,
          ssLastUpdated: new Date().toISOString().split('T')[0],
        } : prev)
        setTimeout(() => { setSsLoading('idle'); setShowSSModal(false) }, 1500)
      } else {
        setSsLoading('error')
        setTimeout(() => setSsLoading('idle'), 2500)
      }
    } catch {
      setSsLoading('error')
      setTimeout(() => setSsLoading('idle'), 2500)
    }
  }

  function getSSStatus(expiryDate: string | null): 'ok' | 'warning' | 'expired' | 'missing' {
    if (!expiryDate) return 'missing'
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const expiry = new Date(expiryDate)
    expiry.setHours(0, 0, 0, 0)
    const diffMs = expiry.getTime() - today.getTime()
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))
    if (diffDays < 0) return 'expired'
    if (diffDays <= 3) return 'warning'
    return 'ok'
  }

  function getRelativeDateLabel(dateStr: string) {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const target = new Date(dateStr)
    target.setHours(0, 0, 0, 0)
    
    const diffTime = target.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays === 0) return 'Hoy'
    if (diffDays === 1) return 'Mañana'
    
    const monthName = target.toLocaleDateString('es-ES', { month: 'long' })
    const dayNum = target.getDate()
    const capitalizedMonth = monthName.charAt(0).toUpperCase() + monthName.slice(1)
    return `${capitalizedMonth} ${dayNum}`
  }

  if (!session) return null

  const filteredSessions = sessions.filter(s => {
    const search = searchTerm.toLowerCase()
    return (
      (s.sessionName || '').toLowerCase().includes(search) ||
      (s.date || '').toLowerCase().includes(search)
    )
  })

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <LinguaLifeLogo size="sm" />
          <h1 className={styles.greeting}>Bienvenido, {session.name?.split(' ')[0] ?? 'Profesor'}</h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <ThemeToggle />
          <button className={styles.logoutBtn} onClick={handleLogout}>Salir ↗</button>
        </div>
      </div>

      {/* Tabs */}
      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${tab === 'agenda' ? styles.tabActive : ''}`}
          onClick={() => setTab('agenda')}
        >
          <Calendar className={`${styles.tabIcon} ${styles.iconBlue}`} size={16} strokeWidth={2.1} aria-hidden="true" />
          Agenda
        </button>
        <button
          className={`${styles.tab} ${tab === 'studio' ? styles.tabActive : ''}`}
          onClick={() => setTab('studio')}
        >
          <Folder className={`${styles.tabIcon} ${styles.iconPurple}`} size={16} strokeWidth={2.1} aria-hidden="true" />
          Mi Studio
        </button>
      </div>

      {/* Agenda Tab */}
      {tab === 'agenda' && (
        <>
          <div className={styles.agendaHeaderMinimal}>
            <div className={styles.filterBarMinimal}>
              <div className={`${styles.searchInputWrapMinimal} ${isSearchExpanded ? styles.expanded : ''}`}>
                <button 
                  className={styles.searchToggleBtn} 
                  onClick={() => setIsSearchExpanded(!isSearchExpanded)}
                  title="Filtrar clases"
                >
                  <Filter size={18} strokeWidth={2.1} aria-hidden="true" />
                </button>
                <input 
                  type="text" 
                  placeholder="Filtrar por nombre o fecha..." 
                  className={styles.searchInputMinimal}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  autoFocus={isSearchExpanded}
                />
                {searchTerm && (
                  <button type="button" className={styles.clearSearchMinimal} onClick={() => setSearchTerm('')} aria-label="Limpiar búsqueda">
                    <X size={15} strokeWidth={2.1} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {loading && <div className="spinner" />}
          {error && <div className="error-message">{error}</div>}
          {!loading && !error && (
            <div className={styles.sessionGrid}>
              {filteredSessions.length === 0 ? (
                <p className={styles.emptyState}>
                  {searchTerm ? 'No se encontraron clases con ese filtro.' : 'No tienes sesiones programadas para hoy.'}
                </p>
              ) : (
                filteredSessions.map((s) => (
                  <div key={s.id} className={styles.sessionCardWrapper}>
                    <SessionCard 
                      session={{
                        ...s,
                        time: `${getRelativeDateLabel(s.date)} — ${s.time}`,
                        topicName: s.topicName // Explicitly ensuring it's passed
                      }} 
                      onClick={handleSessionClick} 
                      onReschedule={handleReschedule} 
                      onConfirmHoliday={handleConfirmHoliday}
                      role="teacher"
                    />
                  </div>
                ))
              )}
            </div>
          )}
        </>
      )}

      {/* Mi Studio Tab */}
      {tab === 'studio' && (
        <div className={styles.studioContent}>
          {studioLoading && <div className="spinner" />}

          {!studioLoading && studioData && (
            <>
              {/* === SS Notification Banner === */}
              {(() => {
                const status = getSSStatus(studioData.ssExpiryDate)
                if (status === 'ok') return null
                const isExpired = status === 'expired'
                const isMissing = status === 'missing'
                const bgColor = isExpired || isMissing ? 'var(--feedback-danger-bg)' : 'var(--feedback-warn-bg)'
                const borderColor = isExpired || isMissing ? 'color-mix(in srgb, var(--feedback-danger) 35%, transparent)' : 'color-mix(in srgb, var(--yellow) 40%, transparent)'
                const textColor = isExpired || isMissing ? 'var(--feedback-danger-ink)' : 'var(--feedback-warn-ink)'
                const expiry = studioData.ssExpiryDate ? new Date(studioData.ssExpiryDate).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' }) : null
                const msg = isMissing
                  ? 'No tienes documentación de Seguridad Social registrada. Es obligatoria para dar clases.'
                  : isExpired
                  ? `Tu Seguridad Social venció el ${expiry}. Debes renovarla para continuar dando clases.`
                  : `Tu Seguridad Social vence el ${expiry}. Renuévala en los próximos días.`
                return (
                  <div style={{ background: bgColor, border: `1.5px solid ${borderColor}`, borderRadius: 'var(--r-lg)', padding: 'var(--s-4)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--s-4)', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-3)' }}>
                      <AlertTriangle size={20} strokeWidth={2.1} color={textColor} style={{ flexShrink: 0 }} />
                      <div>
                        <div style={{ fontWeight: 700, color: textColor, fontSize: '0.9rem' }}>
                          {isMissing ? 'SS Sin Registrar' : isExpired ? 'SS Vencida' : 'SS Próxima a Vencer'}
                        </div>
                        <div style={{ fontSize: '0.84rem', color: 'var(--ink-2)', marginTop: 2 }}>{msg}</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      className={isExpired || isMissing ? 'll-btn ll-btn--danger ll-btn--sm' : 'll-btn ll-btn--sm'}
                      onClick={() => setShowSSModal(true)}
                    >
                      <FileText size={15} strokeWidth={2.1} />
                      <span>Actualizar SS</span>
                    </button>
                  </div>
                )
              })()}
              {/* Stats row */}
              <div className={styles.statsRow}>
                <div className={`${styles.statCard} ${styles.statGreen}`}>
                  <div className={styles.statLabel}>
                    <CheckCircle2 className={`${styles.statIcon} ${styles.iconGreen}`} size={14} strokeWidth={2.1} aria-hidden="true" />
                    CLASES EXITOSAS
                  </div>
                  <div className={styles.statValue}>{studioData.completedCount}</div>
                  <div className={styles.statSub}>marcadas como "Seen" este mes</div>
                </div>
                <div className={`${styles.statCard} ${styles.statAmber}`}>
                  <div className={styles.statLabel}>
                    <DollarSign className={`${styles.statIcon} ${styles.iconAmber}`} size={14} strokeWidth={2.1} aria-hidden="true" />
                    INGRESOS GANADOS
                  </div>
                  <div className={`${styles.statValue} ${styles.statAmberVal}`}>
                    {formatCOP(studioData.earnedCOP)}
                  </div>
                  <div className={styles.statSub}>COP (clases completadas)</div>
                </div>
                <div className={`${styles.statCard} ${styles.statPurple}`}>
                  <div className={styles.statLabel}>
                    <TrendingUp className={`${styles.statIcon} ${styles.iconPurple}`} size={14} strokeWidth={2.1} aria-hidden="true" />
                    PROYECCIÓN FIN DE MES
                  </div>
                  <div className={`${styles.statValue} ${styles.statPurpleVal}`}>
                    {formatCOP(studioData.projectedCOP)}
                  </div>
                  <div className={styles.statSub}>COP si completas todo</div>
                </div>
              </div>

              {/* Tokens + Students row */}
              <div className={styles.midRow}>
                <div className={styles.midCard}>
                  <div className={styles.midCardLabel}>
                    <AlertCircle className={`${styles.statIcon} ${styles.iconRed}`} size={14} strokeWidth={2.1} aria-hidden="true" />
                    ALUMNOS CON TOKEN DE REPOSICIÓN
                  </div>
                  <div className={styles.studentList}>
                    {studioData.students.filter((s: any) => (s.tokens || 0) > 0).length === 0 ? (
                      <div className={styles.tokensEmpty}>
                        <Check className={styles.iconGreen} size={14} strokeWidth={2.1} aria-hidden="true" style={{ marginRight: '10px', verticalAlign: 'middle' }} />
                        Ningún alumno con tokens pendientes
                      </div>
                    ) : (
                      studioData.students.filter((s: any) => (s.tokens || 0) > 0).map((s: any) => (
                        <div key={s.id} className={styles.studentRow}>
                          <div className={styles.studentAvatar} style={{ background: 'var(--feedback-danger-ink)' }}>{getInitials(s.name)}</div>
                          <div>
                            <div className={styles.studentName}>{s.name}</div>
                            <div className={styles.studentSub} style={{ color: 'var(--feedback-danger-ink)', fontWeight: 600 }}>
                              {s.tokens} {s.tokens === 1 ? 'Token pendiente' : 'Tokens pendientes'}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className={styles.midCard}>
                  <div className={styles.midCardLabel}>
                    <Users className={`${styles.statIcon} ${styles.iconCyan}`} size={14} strokeWidth={2.1} aria-hidden="true" />
                    MIS ALUMNOS
                  </div>
                  <div className={styles.studentList}>
                    {studioData.students.map((s: StudioStudent) => (
                      <div key={s.id} className={styles.studentRow}>
                        <div className={styles.studentAvatar}>{getInitials(s.name)}</div>
                        <div>
                          <div className={styles.studentName}>{s.name}</div>
                          <div className={styles.studentSub}>{s.level ?? s.vertical ?? 'General'}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Weekly availability */}
              <div className={styles.availCard}>
                <div className={styles.availHeader}>
                  <div>
                    <div className={styles.midCardLabel}>
                      <Calendar className={`${styles.statIcon} ${styles.iconBlue}`} size={14} strokeWidth={2.1} aria-hidden="true" />
                      DISPONIBILIDAD SEMANAL
                    </div>
                    <div className={styles.availSub}>Gestiona tus horas y visualiza clases agendadas.</div>
                    
                    {(() => {
                      let availableCount = 0;
                      for (let row = 0; row < HOURS.length; row++) {
                        for (let col = 0; col < DAYS.length; col++) {
                          if (!availability[row]?.[col]) continue;
                          const h = 6 + row;
                          const isBooked = studioData?.sessions?.some(s => {
                            const d = new Date(s.date);
                            const dayIdx = d.getDay() === 0 ? 6 : d.getDay() - 1;
                            return dayIdx === col && d.getHours() === h;
                          });
                          if (!isBooked) availableCount++;
                        }
                      }
                      
                      if (availableCount > 0) {
                        const potentialExtra = availableCount * 4 * 30000;
                        const totalPotential = (studioData?.projectedCOP ?? 0) + potentialExtra;
                        return (
                          <div className={styles.availSub} style={{ marginTop: '10px', color: 'var(--feedback-success-ink)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Zap className={styles.iconGreen} size={18} strokeWidth={2.1} aria-hidden="true" style={{ flexShrink: 0 }} />
                            <span>Tu salario proyectado sería de {formatCOP(totalPotential)} COP cuando se agenden estas horas disponibles.</span>
                          </div>
                        );
                      }
                      return null;
                    })()}

                    <div className={styles.availLegend}>
                      <div className={styles.legendItem}><div className={`${styles.legendBox} ${styles.boxAvail}`} /> Disponible</div>
                      <div className={styles.legendItem}><div className={`${styles.legendBox} ${styles.boxBooked}`} /> Clase Agendada</div>
                      <div className={styles.legendItem}><div className={`${styles.legendBox} ${styles.boxExtra}`} /> Clase Extra (Token)</div>
                    </div>

                    {/* SS Update Button (always visible) */}
                    <div style={{ marginTop: 'var(--s-5)', paddingTop: 'var(--s-4)', borderTop: '1px solid var(--line)' }}>
                      <div style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--ink-2)', marginBottom: 'var(--s-2)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <FileText size={14} strokeWidth={2.1} />
                        SEGURIDAD SOCIAL
                      </div>
                      {studioData.ssExpiryDate && (
                        <div style={{ fontSize: '0.82rem', color: getSSStatus(studioData.ssExpiryDate) === 'ok' ? 'var(--feedback-success-ink)' : 'var(--feedback-warn-ink)', marginBottom: 'var(--s-2)' }}>
                          Vence: {new Date(studioData.ssExpiryDate).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })}
                          {studioData.ssLastUpdated && <span style={{ color: 'var(--ink-2)', marginLeft: '0.5rem' }}>· Actualizado: {new Date(studioData.ssLastUpdated).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' })}</span>}
                        </div>
                      )}
                      <button
                        type="button"
                        className="ll-btn ll-btn--ghost ll-btn--sm"
                        onClick={() => setShowSSModal(true)}
                      >
                        <FileText size={15} strokeWidth={2.1} />
                        <span>Actualizar SS</span>
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className={savingAvail === 'saved' ? 'll-btn ll-btn--jade' : savingAvail === 'error' ? 'll-btn ll-btn--danger' : 'll-btn'}
                    onClick={saveAvailability}
                    disabled={savingAvail === 'saving'}
                  >
                    {savingAvail === 'saving' && <><Clock size={16} strokeWidth={2.1} /><span>Guardando...</span></>}
                    {savingAvail === 'saved' && <><Check size={16} strokeWidth={2.1} /><span>Guardado</span></>}
                    {savingAvail === 'error' && <><AlertTriangle size={16} strokeWidth={2.1} /><span>Error al guardar</span></>}
                    {savingAvail === 'idle' && <><Save size={16} strokeWidth={2.1} /><span>Guardar disponibilidad</span></>}
                  </button>
                </div>

                <div className={styles.availGrid}>
                  <div className={styles.availDayRow}>
                    <div className={styles.availHourLabel} />
                    {DAYS.map(d => (
                      <div key={d} className={styles.availDayLabel}>{d}</div>
                    ))}
                  </div>
                  {HOURS.map((hour, row) => (
                    <div key={hour} className={styles.availDayRow}>
                      <div className={styles.availHourLabel}>{hour}</div>
                      {DAYS.map((_, col) => {
                        const status = (() => {
                          const isAvail = availability[row]?.[col]
                          const h = 6 + row
                          // Check if any session matches this day/hour
                          const sess = studioData?.sessions?.find(s => {
                            const d = new Date(s.date)
                            const dayIdx = d.getDay() === 0 ? 6 : d.getDay() - 1 // 0-based Mon-Sun
                            return dayIdx === col && d.getHours() === h
                          })
                          if (sess) return sess.isExtra ? 'extra' : 'booked'
                          return isAvail ? 'avail' : null
                        })()

                        return (
                          <button
                            key={col}
                            className={`${styles.availCell} ${
                              status === 'extra' ? styles.availCellExtra :
                              status === 'booked' ? styles.availCellBooked :
                              status === 'avail' ? styles.availCellAvailable : ''
                            }`}
                            onMouseDown={() => handleMouseDown(row, col, status)}
                            onMouseEnter={() => handleMouseEnter(row, col, status)}
                            title={
                              status === 'extra' ? 'Clase Extraordinaria' :
                              status === 'booked' ? 'Clase Programada' : undefined
                            }
                          />
                        )
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* === SS Update Modal (Nivel 1 sobre backdrop oscuro) === */}
          {showSSModal && (
            <div className="ll-dialog-backdrop" role="dialog" aria-modal="true" aria-labelledby="ss-modal-title" onClick={() => setShowSSModal(false)}>
              <div className="ll-dialog" style={{ maxWidth: 480 }} onClick={e => e.stopPropagation()}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--s-5)' }}>
                  <div>
                    <h2 id="ss-modal-title" style={{ margin: 0, fontFamily: 'var(--f-ui)', fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <FileText size={18} strokeWidth={2.1} />
                      <span>Seguridad Social</span>
                    </h2>
                    <p style={{ margin: '4px 0 0', fontSize: '0.84rem', color: 'var(--ink-2)' }}>Actualiza tu documentación mensual</p>
                  </div>
                  <button type="button" className="ll-btn ll-btn--ghost ll-btn--icon" onClick={() => setShowSSModal(false)} aria-label="Cerrar modal">
                    <X size={18} strokeWidth={2.1} />
                  </button>
                </div>

                <div style={{ marginBottom: 'var(--s-4)' }}>
                  <label htmlFor="ss-doc-url" className="ll-label">URL del documento (Google Drive, etc.)</label>
                  <input
                    id="ss-doc-url"
                    type="url"
                    className="ll-field"
                    value={ssDocUrl}
                    onChange={e => setSsDocUrl(e.target.value)}
                    placeholder="https://drive.google.com/file/d/..."
                  />
                </div>

                <div style={{ marginBottom: 'var(--s-5)' }}>
                  <label htmlFor="ss-expiry" className="ll-label">Fecha de vencimiento</label>
                  <input
                    id="ss-expiry"
                    type="date"
                    className="ll-field"
                    value={ssExpiryDate}
                    onChange={e => setSsExpiryDate(e.target.value)}
                  />
                  <p className="ll-help" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Calendar size={14} strokeWidth={2.1} />
                    <span>Recibirás un aviso 3 días antes de que venza.</span>
                  </p>
                </div>

                <div style={{ display: 'flex', gap: 'var(--s-3)', justifyContent: 'flex-end' }}>
                  <button type="button" className="ll-btn ll-btn--ghost" onClick={() => setShowSSModal(false)}>Cancelar</button>
                  <button
                    type="button"
                    onClick={saveSSDocument}
                    disabled={ssLoading === 'saving' || (!ssDocUrl && !ssExpiryDate)}
                    className={ssLoading === 'saved' ? 'll-btn ll-btn--jade' : ssLoading === 'error' ? 'll-btn ll-btn--danger' : 'll-btn'}
                  >
                    {ssLoading === 'saving' && <><Clock size={16} strokeWidth={2.1} /><span>Guardando...</span></>}
                    {ssLoading === 'saved' && <><Check size={16} strokeWidth={2.1} /><span>Guardado</span></>}
                    {ssLoading === 'error' && <><AlertTriangle size={16} strokeWidth={2.1} /><span>Error</span></>}
                    {ssLoading === 'idle' && <><Save size={16} strokeWidth={2.1} /><span>Guardar SS</span></>}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      <Toast message={toast?.msg ?? null} tone={toast?.tone ?? 'neutral'} />
    </div>
  )
}
