import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react'
import { useRouter } from 'next/router'
import { getTopicSummary } from '@/lib/curriculum-summary'
import {
  HOURS_START,
  MasteryMap,
  StudentProfile,
  StudentSession,
  clearStoredStudentProfile,
  readStoredStudentProfile,
  writeStoredStudentProfile,
} from '@/lib/student-portal-helpers'

export interface ToastMessage {
  text: string
  type: 'success' | 'error'
}

export interface StudentTeacherNote {
  id: string
  date: string | null
  sessionName: string
  notes: string
}

interface PracticeLimitInfo {
  allowed: boolean
  remainingText?: string
  count: number
}

interface StudentPortalContextValue {
  profile: StudentProfile | null
  hydrated: boolean
  upcoming: StudentSession[]
  completed: StudentSession[]
  courseTotal: number
  masteryMap: MasteryMap
  setMasteryMap: React.Dispatch<React.SetStateAction<MasteryMap>>
  loading: boolean
  rescheduling: string | null
  toastBanner: ToastMessage | null
  dismissToast: () => void
  showToast: (text: string, type?: 'success' | 'error') => void

  // Data operations
  refreshSessions: () => Promise<void>
  handleReschedule: (session: StudentSession) => Promise<void>
  handleRedeemToken: (selectedDateTime: Date) => Promise<void>
  submitTeacherRating: (rating: number, comment: string) => Promise<boolean>
  logout: () => void

  // Class & Account Modals
  showTokenModal: boolean
  setShowTokenModal: React.Dispatch<React.SetStateAction<boolean>>
  calSelectedDate: Date | null
  setCalSelectedDate: React.Dispatch<React.SetStateAction<Date | null>>
  teacherAvail: boolean[][]
  teacherBookedDates: string[]
  redeemMsg: string | null
  openTokenModal: () => Promise<void>

  showScheduleModal: boolean
  setShowScheduleModal: React.Dispatch<React.SetStateAction<boolean>>
  openScheduleModal: () => Promise<void>

  showRateModal: boolean
  setShowRateModal: React.Dispatch<React.SetStateAction<boolean>>
  openRateModal: () => void

  showTeacherNotesModal: boolean
  setShowTeacherNotesModal: React.Dispatch<React.SetStateAction<boolean>>
  teacherNotes: StudentTeacherNote[]
  teacherNotesLoading: boolean
  openTeacherNotesModal: () => Promise<void>

  showIosInstallModal: boolean
  setShowIosInstallModal: React.Dispatch<React.SetStateAction<boolean>>

  // Topic Study Modals (Resumen / Repaso / Trivia / Short Reading)
  selectedTopic: StudentSession | null
  topicModalTab: 'resumen' | 'ia'
  setTopicModalTab: React.Dispatch<React.SetStateAction<'resumen' | 'ia'>>
  practiceDoc: any | null
  practiceLoading: boolean
  revealedSolutions: Record<string, boolean>
  setRevealedSolutions: React.Dispatch<React.SetStateAction<Record<string, boolean>>>
  practiceLimitInfo: PracticeLimitInfo
  practiceLimitNotice: string | null
  showTriviaModal: boolean
  activeTriviaTopic: { order: number; name: string } | null
  activeReadingTopic: { order: number; name: string } | null

  openTopicModal: (session: StudentSession, updateUrl?: boolean, initialTab?: 'resumen' | 'ia') => Promise<void>
  closeTopicModal: () => void
  openPractice: (session: StudentSession) => void
  generatePractice: (topic: StudentSession) => Promise<void>
  openTrivia: (order: number, cleanTitle: string) => void
  closeTrivia: () => void
  openShortReading: (order: number, cleanTitle: string) => void
  closeShortReading: () => void
}

const StudentPortalContext = createContext<StudentPortalContextValue | undefined>(undefined)

export function StudentPortalProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()

  const [profile, setProfile] = useState<StudentProfile | null>(null)
  const [hydrated, setHydrated] = useState(false)
  const [upcoming, setUpcoming] = useState<StudentSession[]>([])
  const [completed, setCompleted] = useState<StudentSession[]>([])
  const [courseTotal, setCourseTotal] = useState(60)
  const [masteryMap, setMasteryMap] = useState<MasteryMap>({})
  const [loading, setLoading] = useState(false)
  const [rescheduling, setRescheduling] = useState<string | null>(null)
  const [toastBanner, setToastBanner] = useState<ToastMessage | null>(null)

  // Class Modals
  const [showTokenModal, setShowTokenModal] = useState(false)
  const [calSelectedDate, setCalSelectedDate] = useState<Date | null>(null)
  const [teacherAvail, setTeacherAvail] = useState<boolean[][]>([])
  const [teacherBookedDates, setTeacherBookedDates] = useState<string[]>([])
  const [redeemMsg, setRedeemMsg] = useState<string | null>(null)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [showRateModal, setShowRateModal] = useState(false)
  const [showTeacherNotesModal, setShowTeacherNotesModal] = useState(false)
  const [teacherNotes, setTeacherNotes] = useState<StudentTeacherNote[]>([])
  const [teacherNotesLoading, setTeacherNotesLoading] = useState(false)
  const [showIosInstallModal, setShowIosInstallModal] = useState(false)

  const openTeacherNotesModal = useCallback(async () => {
    setShowTeacherNotesModal(true)
    if (!profile?.id) return
    setTeacherNotesLoading(true)
    try {
      const res = await fetch(`/api/student/teacher-notes?studentId=${encodeURIComponent(profile.id)}`)
      const data = await res.json()
      if (res.ok && Array.isArray(data.notes)) {
        setTeacherNotes(data.notes)
      }
    } catch {
      // keep existing state
    } finally {
      setTeacherNotesLoading(false)
    }
  }, [profile?.id])

  // Study Modals
  const [selectedTopic, setSelectedTopic] = useState<StudentSession | null>(null)
  const [topicModalTab, setTopicModalTab] = useState<'resumen' | 'ia'>('resumen')
  const [practiceDoc, setPracticeDoc] = useState<any | null>(null)
  const [practiceLoading, setPracticeLoading] = useState(false)
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({})
  const [practiceLimitInfo, setPracticeLimitInfo] = useState<PracticeLimitInfo>({ allowed: true, count: 0 })
  const [practiceLimitNotice, setPracticeLimitNotice] = useState<string | null>(null)
  const [showTriviaModal, setShowTriviaModal] = useState(false)
  const [activeTriviaTopic, setActiveTriviaTopic] = useState<{ order: number; name: string } | null>(null)
  const [activeReadingTopic, setActiveReadingTopic] = useState<{ order: number; name: string } | null>(null)

  const fetchedStudentIdRef = useRef<string | null>(null)

  const showToast = useCallback((text: string, type: 'success' | 'error' = 'success') => {
    setToastBanner({ text, type })
    setTimeout(() => {
      setToastBanner((prev) => (prev?.text === text ? null : prev))
    }, 4500)
  }, [])

  const dismissToast = useCallback(() => setToastBanner(null), [])

  const checkPracticeLimit = useCallback((): PracticeLimitInfo => {
    if (typeof window === 'undefined') return { allowed: true, count: 0 }
    const key = `ll_practice_uses_${profile?.id || 'guest'}`
    try {
      const raw = localStorage.getItem(key)
      const timestamps: number[] = raw ? JSON.parse(raw) : []
      const now = Date.now()
      const twelveHoursAgo = now - 12 * 60 * 60 * 1000
      const recent = timestamps.filter((t) => t > twelveHoursAgo)
      localStorage.setItem(key, JSON.stringify(recent))

      if (recent.length >= 3) {
        const oldestRecent = Math.min(...recent)
        const nextAvailable = oldestRecent + 12 * 60 * 60 * 1000
        const diffMs = Math.max(0, nextAvailable - now)
        const diffH = Math.floor(diffMs / (1000 * 60 * 60))
        const diffM = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))
        return { allowed: false, remainingText: `${diffH}h ${diffM}m`, count: recent.length }
      }
      return { allowed: true, count: recent.length }
    } catch {
      return { allowed: true, count: 0 }
    }
  }, [profile?.id])

  const recordPracticeUsage = useCallback(() => {
    if (typeof window === 'undefined') return
    const key = `ll_practice_uses_${profile?.id || 'guest'}`
    try {
      const raw = localStorage.getItem(key)
      const timestamps: number[] = raw ? JSON.parse(raw) : []
      timestamps.push(Date.now())
      localStorage.setItem(key, JSON.stringify(timestamps))
      setPracticeLimitInfo(checkPracticeLimit())
    } catch {}
  }, [profile?.id, checkPracticeLimit])

  const loadSessionsForStudent = useCallback(async (sid: string, silent = false) => {
    if (!silent) setLoading(true)
    try {
      const res = await fetch(`/api/student/sessions?studentId=${sid}`)
      if (res.ok) {
        const data = await res.json()
        setUpcoming(data.upcomingSessions ?? [])
        setCompleted(data.completedSessions ?? [])
        if (data.totalTopics) setCourseTotal(data.totalTopics)
        if (data.masteryMap) {
          setMasteryMap(data.masteryMap)
          try {
            localStorage.setItem(`ll_mastery_${sid}`, JSON.stringify(data.masteryMap))
          } catch {}
        }
        if (data.studentProfile) {
          setProfile((prev) => {
            const updated: StudentProfile = { ...(prev || {}), ...data.studentProfile }
            writeStoredStudentProfile(updated)
            return updated
          })
        }
      }
    } catch {
      // keep cached data if offline
    } finally {
      setLoading(false)
    }
  }, [])

  // Hydrate student profile whenever entering /student* routes or login changes
  useEffect(() => {
    const stored = readStoredStudentProfile()
    if (!stored) {
      setProfile(null)
      setHydrated(true)
      return
    }
    setProfile(stored)
    try {
      const cachedMastery = localStorage.getItem(`ll_mastery_${stored.id}`)
      if (cachedMastery) {
        setMasteryMap(JSON.parse(cachedMastery))
      }
    } catch {}
    setHydrated(true)

    if (fetchedStudentIdRef.current !== stored.id) {
      fetchedStudentIdRef.current = stored.id
      loadSessionsForStudent(stored.id)
    }
  }, [router.pathname, loadSessionsForStudent])

  const refreshSessions = useCallback(async () => {
    if (!profile?.id) return
    await loadSessionsForStudent(profile.id, true)
  }, [profile?.id, loadSessionsForStudent])

  const logout = useCallback(() => {
    fetchedStudentIdRef.current = null
    clearStoredStudentProfile()
    setProfile(null)
    setUpcoming([])
    setCompleted([])
    setMasteryMap({})
    router.replace('/')
  }, [router])

  // Lock body scroll when any modal is open
  const isAnyModalOpen = Boolean(
    selectedTopic ||
      showTokenModal ||
      showScheduleModal ||
      showRateModal ||
      showTeacherNotesModal ||
      showTriviaModal ||
      activeReadingTopic ||
      showIosInstallModal
  )

  useEffect(() => {
    if (typeof document === 'undefined') return
    if (isAnyModalOpen) {
      document.body.style.overflow = 'hidden'
      document.body.style.touchAction = 'none'
    } else {
      document.body.style.overflow = ''
      document.body.style.touchAction = ''
    }
    return () => {
      document.body.style.overflow = ''
      document.body.style.touchAction = ''
    }
  }, [isAnyModalOpen])

  const closeTopicModal = useCallback(() => {
    setSelectedTopic(null)
    setPracticeDoc(null)
    setPracticeLimitNotice(null)
    if (router.query.topic) {
      const nextQuery = { ...router.query }
      delete nextQuery.topic
      router.push({ pathname: router.pathname, query: nextQuery }, undefined, { shallow: true })
    }
  }, [router])

  const openTopicModal = useCallback(
    async (session: StudentSession, updateUrl = true, initialTab: 'resumen' | 'ia' = 'resumen') => {
      setSelectedTopic(session)
      setTopicModalTab(initialTab)
      setPracticeLimitNotice(null)
      setPracticeLimitInfo(checkPracticeLimit())
      const order = session.topicOrder ?? 0

      try {
        const cacheKey = `ll_practice_v2_${profile?.id || 'anon'}_${order}`
        const cachedDoc =
          sessionStorage.getItem(cacheKey) ||
          localStorage.getItem(cacheKey) ||
          sessionStorage.getItem(`ll_practice_${order}`) ||
          localStorage.getItem(`ll_practice_${order}`)
        setPracticeDoc(cachedDoc ? JSON.parse(cachedDoc) : null)
      } catch {
        setPracticeDoc(null)
      }

      if (updateUrl && order && router.query.topic !== String(order)) {
        router.push(
          { pathname: router.pathname, query: { ...router.query, topic: order } },
          undefined,
          { shallow: true }
        )
      }

      if (!profile || !order) return

      try {
        const res = await fetch('/api/student/topic-mastery', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ studentId: profile.id, topicOrder: order }),
        })
        const data = await res.json()
        if (data.ok && data.masteryMap) {
          setMasteryMap((prev) => {
            const merged = { ...prev }
            for (const [key, val] of Object.entries(data.masteryMap as MasteryMap)) {
              const k = Number(key)
              const prevTier = merged[k]?.tier ?? 0
              if ((val?.tier ?? 0) >= prevTier) {
                merged[k] = val
              }
            }
            try {
              localStorage.setItem(`ll_mastery_${profile.id}`, JSON.stringify(merged))
            } catch {}
            return merged
          })
        }
      } catch {}
    },
    [profile, router, checkPracticeLimit]
  )

  const generatePractice = useCallback(
    async (topic: StudentSession) => {
      const order = topic.topicOrder ?? 0
      const summary = getTopicSummary(order, topic.topicName)
      const cacheKey = `ll_practice_v2_${profile?.id || 'anon'}_${order}`

      try {
        const cached = sessionStorage.getItem(cacheKey) || localStorage.getItem(cacheKey)
        if (cached) {
          setPracticeDoc(JSON.parse(cached))
          return
        }
      } catch {}

      const limit = checkPracticeLimit()
      if (!limit.allowed) {
        setPracticeLimitNotice(
          `Has alcanzado el límite de 3 guías de estudio cada 12 horas. Tu próximo ciclo se renovará en ${limit.remainingText}.`
        )
        return
      }
      setPracticeLimitNotice(null)
      setPracticeLoading(true)
      setRevealedSolutions({})

      try {
        const res = await fetch('/api/student/generate-practice', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            studentName: profile?.name,
            topicOrder: order,
            topicName: topic.topicName,
            ldsFormula: summary.correctMethod,
            level: summary.level,
            commonMistake: summary.commonMistake?.explanation,
          }),
        })
        const data = await res.json()
        if (data.activities) {
          setPracticeDoc(data)
          try {
            sessionStorage.setItem(cacheKey, JSON.stringify(data))
            localStorage.setItem(cacheKey, JSON.stringify(data))
          } catch {}
          recordPracticeUsage()
        }
      } catch {
        showToast('No se pudo cargar la guía de repaso en este momento.', 'error')
      } finally {
        setPracticeLoading(false)
      }
    },
    [profile?.id, profile?.name, checkPracticeLimit, recordPracticeUsage, showToast]
  )

  const openPractice = useCallback(
    (session: StudentSession) => {
      openTopicModal(session, true, 'ia')
      const order = session.topicOrder ?? 0
      const cacheKey = `ll_practice_v2_${profile?.id || 'anon'}_${order}`
      let hasCached = false
      try {
        const cached =
          sessionStorage.getItem(cacheKey) ||
          localStorage.getItem(cacheKey) ||
          sessionStorage.getItem(`ll_practice_${order}`) ||
          localStorage.getItem(`ll_practice_${order}`)
        if (cached) hasCached = true
      } catch {}
      if (!hasCached) {
        generatePractice(session)
      }
    },
    [openTopicModal, generatePractice, profile?.id]
  )

  const openTrivia = useCallback(
    (order: number, cleanTitle: string) => {
      setActiveTriviaTopic({ order: order || 1, name: cleanTitle })
      setShowTriviaModal(true)
      if (router.query.trivia !== '1') {
        router.push(
          { pathname: router.pathname, query: { ...router.query, topic: order, trivia: '1' } },
          undefined,
          { shallow: true }
        )
      }
    },
    [router]
  )

  const closeTrivia = useCallback(() => {
    setShowTriviaModal(false)
    if (router.query.trivia || router.query.topic) {
      const nextQuery = { ...router.query }
      delete nextQuery.trivia
      delete nextQuery.topic
      router.push({ pathname: router.pathname, query: nextQuery }, undefined, { shallow: true })
    }
  }, [router])

  const openShortReading = useCallback(
    (order: number, cleanTitle: string) => {
      setActiveReadingTopic({ order, name: cleanTitle })
      if (router.query.reading !== '1' || router.query.topic !== String(order)) {
        router.push(
          { pathname: router.pathname, query: { ...router.query, topic: order, reading: '1' } },
          undefined,
          { shallow: true }
        )
      }
    },
    [router]
  )

  const closeShortReading = useCallback(() => {
    setActiveReadingTopic(null)
    if (router.query.reading || router.query.topic) {
      const nextQuery = { ...router.query }
      delete nextQuery.reading
      delete nextQuery.topic
      router.push({ pathname: router.pathname, query: nextQuery }, undefined, { shallow: true })
    }
  }, [router])

  // Sync modals with browser back/forward button via query params
  useEffect(() => {
    if (!router.isReady) return
    if (!router.pathname.startsWith('/student')) return

    const topicParam = router.query.topic
    const triviaParam = router.query.trivia
    const readingParam = router.query.reading

    if (topicParam) {
      const order = Number(topicParam)
      const found =
        completed.find((s) => s.topicOrder === order) ||
        upcoming.find((s) => s.topicOrder === order)
      const cleanTitle = (found?.topicName || `Tema ${order}`).replace(/\s*\([^)]*\)/g, '').trim()

      if (readingParam !== '1' && triviaParam !== '1') {
        if (found && (!selectedTopic || selectedTopic.topicOrder !== order)) {
          openTopicModal(found, false)
        }
      }

      if (triviaParam === '1') {
        setActiveTriviaTopic({ order, name: cleanTitle })
        setShowTriviaModal(true)
      } else {
        setShowTriviaModal(false)
      }

      if (readingParam === '1') {
        setActiveReadingTopic({ order, name: cleanTitle })
      } else {
        setActiveReadingTopic(null)
      }
    } else {
      setShowTriviaModal(false)
      setActiveReadingTopic(null)
      if (selectedTopic) {
        setSelectedTopic(null)
        setPracticeDoc(null)
        setPracticeLimitNotice(null)
      }
    }
  }, [router.isReady, router.pathname, router.query.topic, router.query.trivia, router.query.reading, completed, upcoming])

  // Close active modal on Escape
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Escape') return
      if (showTriviaModal) closeTrivia()
      else if (activeReadingTopic) closeShortReading()
      else if (selectedTopic) closeTopicModal()
      else if (showTokenModal) setShowTokenModal(false)
      else if (showScheduleModal) setShowScheduleModal(false)
      else if (showRateModal) setShowRateModal(false)
      else if (showIosInstallModal) setShowIosInstallModal(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [
    showTriviaModal,
    activeReadingTopic,
    selectedTopic,
    showTokenModal,
    showScheduleModal,
    showRateModal,
    showIosInstallModal,
    closeTrivia,
    closeShortReading,
    closeTopicModal,
  ])

  const handleReschedule = useCallback(
    async (session: StudentSession) => {
      if (!profile) return
      if (
        !confirm(
          '¿Seguro que quieres reagendar esta clase? Se te asignará un token de reposición y el temario avanzará a la próxima sesión.'
        )
      ) {
        return
      }
      setRescheduling(session.id)
      try {
        const res = await fetch('/api/student/reschedule', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sessionId: session.id,
            studentId: profile.id,
            canceledBy: 'student',
          }),
        })
        const data = await res.json()
        if (!res.ok) {
          showToast(data.error || 'Error al reagendar', 'error')
          return
        }
        const nextTokens = typeof data.newTokens === 'number' ? data.newTokens : profile.tokens + 1
        const updated: StudentProfile = { ...profile, tokens: nextTokens }
        setProfile(updated)
        writeStoredStudentProfile(updated)
        await loadSessionsForStudent(profile.id, true)
        showToast('Clase reagendada. Recibiste +1 token de reposición.', 'success')
      } catch {
        showToast('Error de conexión al reagendar.', 'error')
      } finally {
        setRescheduling(null)
      }
    },
    [profile, loadSessionsForStudent, showToast]
  )

  const openTokenModal = useCallback(async () => {
    if (!profile?.teacherId) {
      showToast('No tienes profesor asignado aún.', 'error')
      return
    }
    setRedeemMsg(null)
    setCalSelectedDate(null)
    const res = await fetch(`/api/student/teacher-availability?teacherId=${profile.teacherId}`)
    if (res.ok) {
      const data = await res.json()
      setTeacherAvail(data.availability ?? [])
      setTeacherBookedDates(data.bookedDates ?? [])
    }
    setShowTokenModal(true)
  }, [profile?.teacherId, showToast])

  const handleRedeemToken = useCallback(
    async (selectedDateTime: Date) => {
      if (!profile) return
      const label = selectedDateTime.toLocaleDateString('es-CO', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      })
      const hourLabel = selectedDateTime.toLocaleTimeString('es-CO', {
        hour: '2-digit',
        minute: '2-digit',
      })
      if (!confirm(`¿Agendar clase el ${label} a las ${hourLabel}? Se usará 1 token.`)) return

      const jsDay = selectedDateTime.getDay()
      const dayIndex = jsDay === 0 ? 6 : jsDay - 1
      const hourIndex = selectedDateTime.getHours() - HOURS_START

      const res = await fetch('/api/student/redeem-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: profile.id,
          teacherId: profile.teacherId,
          dayIndex,
          hourIndex,
          exactDate: selectedDateTime.toISOString(),
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setRedeemMsg(data.error || 'Error al agendar clase')
        return
      }
      const remainingTokens =
        typeof data.remainingTokens === 'number'
          ? data.remainingTokens
          : Math.max(0, profile.tokens - 1)
      const updated = { ...profile, tokens: remainingTokens }
      setProfile(updated)
      writeStoredStudentProfile(updated)
      setShowTokenModal(false)
      setCalSelectedDate(null)
      await loadSessionsForStudent(profile.id, true)
      showToast('¡Clase de reposición agendada exitosamente!', 'success')
    },
    [profile, loadSessionsForStudent, showToast]
  )

  const openScheduleModal = useCallback(async () => {
    if (!profile?.teacherId) {
      showToast('No tienes profesor asignado aún.', 'error')
      return
    }
    const res = await fetch(`/api/student/teacher-availability?teacherId=${profile.teacherId}`)
    if (res.ok) {
      const data = await res.json()
      setTeacherAvail(data.availability ?? [])
      setTeacherBookedDates(data.bookedDates ?? [])
    }
    setShowScheduleModal(true)
  }, [profile?.teacherId, showToast])

  const openRateModal = useCallback(() => {
    if (!profile?.teacherId) {
      showToast('No tienes profesor asignado aún.', 'error')
      return
    }
    setShowRateModal(true)
  }, [profile?.teacherId, showToast])

  const submitTeacherRating = useCallback(
    async (rating: number, comment: string): Promise<boolean> => {
      if (!profile || rating === 0) return false
      const res = await fetch('/api/student/rate-teacher', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: profile.id,
          teacherId: profile.teacherId,
          rating,
          comment,
        }),
      })
      if (res.ok) {
        setShowRateModal(false)
        showToast('¡Gracias! Tu calificación fue guardada.', 'success')
        return true
      }
      showToast('Error al enviar la calificación. Intenta de nuevo.', 'error')
      return false
    },
    [profile, showToast]
  )

  return (
    <StudentPortalContext.Provider
      value={{
        profile,
        hydrated,
        upcoming,
        completed,
        courseTotal,
        masteryMap,
        setMasteryMap,
        loading,
        rescheduling,
        toastBanner,
        dismissToast,
        showToast,
        refreshSessions,
        handleReschedule,
        handleRedeemToken,
        submitTeacherRating,
        logout,
        showTokenModal,
        setShowTokenModal,
        calSelectedDate,
        setCalSelectedDate,
        teacherAvail,
        teacherBookedDates,
        redeemMsg,
        openTokenModal,
        showScheduleModal,
        setShowScheduleModal,
        openScheduleModal,
        showRateModal,
        setShowRateModal,
        openRateModal,
        showTeacherNotesModal,
        setShowTeacherNotesModal,
        teacherNotes,
        teacherNotesLoading,
        openTeacherNotesModal,
        showIosInstallModal,
        setShowIosInstallModal,
        selectedTopic,
        topicModalTab,
        setTopicModalTab,
        practiceDoc,
        practiceLoading,
        revealedSolutions,
        setRevealedSolutions,
        practiceLimitInfo,
        practiceLimitNotice,
        showTriviaModal,
        activeTriviaTopic,
        activeReadingTopic,
        openTopicModal,
        closeTopicModal,
        openPractice,
        generatePractice,
        openTrivia,
        closeTrivia,
        openShortReading,
        closeShortReading,
      }}
    >
      {children}
    </StudentPortalContext.Provider>
  )
}

export function useStudentPortal() {
  const ctx = useContext(StudentPortalContext)
  if (!ctx) {
    throw new Error('useStudentPortal debe usarse dentro de StudentPortalProvider')
  }
  return ctx
}
