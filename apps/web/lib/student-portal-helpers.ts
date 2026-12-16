export const DAYS_SHORT = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']
export const HOURS = [
  '6am', '7am', '8am', '9am', '10am', '11am', '12pm',
  '1pm', '2pm', '3pm', '4pm', '5pm', '6pm', '7pm', '8pm'
]
export const HOURS_START = 6 // 6am

export interface StudentSession {
  id: string
  date: string
  status: string
  topicId: string | null
  topicName: string | null
  cachedSlides?: any[] | null
  topicOrder: number | null
  isHoliday?: boolean
  holidayConfirmedTeacher?: boolean
  holidayConfirmedStudent?: boolean
}

export interface StudentProfile {
  id: string
  name: string
  email: string
  tokens: number
  classesRemaining?: number
  teacherId: string | null
  teacherName: string | null
  recurrenceDay?: string | null
  recurrenceTime?: string | null
}

export type MasteryMap = Record<number, { tier: number; lastTrainedAt: string }>

export interface MixedPracticeItem {
  itemKey: string
  category: 'pattern' | 'trap' | 'sprint'
  categoryLabel: string
  prompt: string
  hint?: string
  solution: string
  explanation: string
}

export function formatRecurrenceDays(raw?: string | null): string {
  if (!raw) return 'Horario por confirmar'
  const dayMap: Record<string, string> = {
    Lun: 'Lunes',
    Mar: 'Martes',
    Mie: 'Miércoles',
    Mié: 'Miércoles',
    Jue: 'Jueves',
    Vie: 'Viernes',
    Sab: 'Sábado',
    Sáb: 'Sábado',
    Dom: 'Domingo',
  }
  const parts = raw.split(',').map((s) => dayMap[s.trim()] || s.trim()).filter(Boolean)
  if (parts.length === 0) return 'Horario por confirmar'
  if (parts.length === 1) return parts[0]
  if (parts.length === 2) return `${parts[0]} y ${parts[1]}`
  return `${parts.slice(0, -1).join(', ')} y ${parts[parts.length - 1]}`
}

export function formatSessionDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('es-CO', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatCompactSessionDate(iso: string): string {
  const d = new Date(iso)
  const datePart = d.toLocaleDateString('es-CO', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
  const timePart = d.toLocaleTimeString('es-CO', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
  return `${datePart} · ${timePart}`
}

export function getNextClassBadge(session: StudentSession): {
  label: string
  variant: 'today' | 'tomorrow' | 'scheduled' | 'holiday'
} {
  if (session.isHoliday) {
    return { label: 'Festivo', variant: 'holiday' }
  }
  const sessionDate = new Date(session.date)
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const target = new Date(sessionDate.getFullYear(), sessionDate.getMonth(), sessionDate.getDate())
  const diffDays = Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return { label: 'Hoy', variant: 'today' }
  if (diffDays === 1) return { label: 'Mañana', variant: 'tomorrow' }
  return { label: 'En agenda', variant: 'scheduled' }
}

export function sanitizeItemPrompt(prompt: string, solution?: string): string {
  if (!prompt) return ''
  let cleaned = prompt
  if (solution) {
    const sol = solution.trim()
    const solEscaped = sol.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    cleaned = cleaned.replace(new RegExp(`\\[___\\]\\s+${solEscaped}\\b`, 'gi'), '[___]')

    const words = sol.split(/\s+/).map((w) => w.trim()).filter((w) => w.length >= 2)
    for (const w of words) {
      const wEscaped = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      cleaned = cleaned.replace(new RegExp(`\\[___\\]\\s+${wEscaped}\\b`, 'gi'), '[___]')
    }
  }
  return cleaned
}

export function getMixedPracticeItems(activities: any[]): MixedPracticeItem[] {
  if (!activities || !Array.isArray(activities)) return []

  const actMap: Record<number, { category: 'pattern' | 'trap' | 'sprint'; label: string }> = {
    1: { category: 'pattern', label: 'Deduce la Forma' },
    2: { category: 'trap', label: 'Detecta la Trampa' },
    3: { category: 'sprint', label: 'Traducción Ágil' },
  }

  const itemsByAct = activities.map((act, actIdx) => {
    const actId = act.id || actIdx + 1
    const meta =
      actMap[actId] ||
      (act.title?.toLowerCase().includes('pattern')
        ? actMap[1]
        : act.title?.toLowerCase().includes('trap')
          ? actMap[2]
          : actMap[3] || { category: 'pattern' as const, label: act.title || 'Ejercicio' })
    return (act.items || []).map((it: any, itemIdx: number) => ({
      itemKey: it.id || `act-${actId}-${itemIdx}`,
      category: meta.category,
      categoryLabel: meta.label,
      prompt: sanitizeItemPrompt(it.prompt || '', it.solution || ''),
      hint: it.hint,
      solution: it.solution,
      explanation: it.explanation,
    }))
  })

  const mixed: MixedPracticeItem[] = []
  const maxLen = Math.max(...itemsByAct.map((list) => list.length), 0)

  for (let i = 0; i < maxLen; i++) {
    for (let a = 0; a < itemsByAct.length; a++) {
      if (itemsByAct[a][i]) {
        mixed.push(itemsByAct[a][i])
      }
    }
  }

  return mixed
}

export function computeStudentProgress(
  completed: StudentSession[],
  masteryMap: MasteryMap,
  courseTotal: number
) {
  const completedCount = completed.length
  const classProgress = courseTotal > 0 ? completedCount / courseTotal : 0

  let diamondOrPlatinumCount = 0
  let diamondOrPlatinumScore = 0
  for (let i = 1; i <= courseTotal; i++) {
    const t = masteryMap[i]?.tier || 0
    if (t >= 5) {
      diamondOrPlatinumCount += 1
      diamondOrPlatinumScore += 1.0
    } else if (t === 4) {
      diamondOrPlatinumCount += 1
      diamondOrPlatinumScore += 0.75
    }
  }
  const masteryProgress = courseTotal > 0 ? diamondOrPlatinumScore / courseTotal : 0
  const combinedPct = Math.min(100, Math.round((classProgress * 0.6 + masteryProgress * 0.4) * 100))

  return {
    completedCount,
    diamondOrPlatinumCount,
    combinedPct,
  }
}

/**
 * Selects up to `limit` priority topics for the Summary:
 * 1) Most recently completed topic (highest topicOrder)
 * 2) Remaining slots filled with lowest-tier topics to help boost mastery
 */
export function getPriorityTopics(
  completed: StudentSession[],
  masteryMap: MasteryMap,
  limit = 3
): StudentSession[] {
  if (!completed.length) return []
  const sortedDesc = [...completed].sort((a, b) => (b.topicOrder ?? 0) - (a.topicOrder ?? 0))
  const picked: StudentSession[] = []
  const pickedIds = new Set<string>()

  // 1. Most recent topic
  if (sortedDesc[0]) {
    picked.push(sortedDesc[0])
    pickedIds.add(sortedDesc[0].id)
  }

  // 2. Lowest tier topics (prioritizing recent ones on tie)
  const candidates = sortedDesc
    .filter((s) => !pickedIds.has(s.id))
    .sort((a, b) => {
      const tierA = masteryMap[a.topicOrder ?? 0]?.tier ?? 0
      const tierB = masteryMap[b.topicOrder ?? 0]?.tier ?? 0
      if (tierA !== tierB) return tierA - tierB
      return (b.topicOrder ?? 0) - (a.topicOrder ?? 0)
    })

  for (const item of candidates) {
    if (picked.length >= limit) break
    picked.push(item)
    pickedIds.add(item.id)
  }

  return picked
}

export function buildCalendarDays(
  teacherAvail: boolean[][],
  teacherBookedDates: string[]
): { date: Date; availableHours: { hour: number; label: string }[] }[] {
  const now = new Date()
  const minTime = new Date(now.getTime() + 24 * 60 * 60 * 1000)
  const days: { date: Date; availableHours: { hour: number; label: string }[] }[] = []

  for (let i = 1; i <= 14; i++) {
    const d = new Date(now)
    d.setDate(now.getDate() + i)
    d.setHours(0, 0, 0, 0)

    const jsDay = d.getDay()
    const gridCol = jsDay === 0 ? 6 : jsDay - 1

    const availableHours: { hour: number; label: string }[] = []
    for (let row = 0; row < HOURS.length; row++) {
      if (!teacherAvail[row]?.[gridCol]) continue
      const slotDate = new Date(d)
      slotDate.setHours(HOURS_START + row, 0, 0, 0)
      const isAlreadyBooked = teacherBookedDates.some(
        (bd) => Math.abs(new Date(bd).getTime() - slotDate.getTime()) < 45 * 60 * 1000
      )
      if (slotDate >= minTime && !isAlreadyBooked) {
        availableHours.push({ hour: HOURS_START + row, label: HOURS[row] })
      }
    }
    if (availableHours.length > 0) {
      days.push({ date: d, availableHours })
    }
  }
  return days
}

export function getCleanTopicTitle(session: StudentSession): string {
  const order = session.topicOrder ?? 0
  return (session.topicName || `Tema ${order}`).replace(/\s*\([^)]*\)/g, '').trim()
}

export function readStoredStudentProfile(): StudentProfile | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem('ll_student') || sessionStorage.getItem('ll_student')
    if (!raw) return null
    const parsed = JSON.parse(raw) as StudentProfile
    // Keep both stores synchronized for PWA persistence
    sessionStorage.setItem('ll_student', raw)
    localStorage.setItem('ll_student', raw)
    return parsed
  } catch {
    try {
      sessionStorage.removeItem('ll_student')
      localStorage.removeItem('ll_student')
    } catch {}
    return null
  }
}

export function writeStoredStudentProfile(profile: StudentProfile): void {
  if (typeof window === 'undefined') return
  try {
    const serialized = JSON.stringify(profile)
    sessionStorage.setItem('ll_student', serialized)
    localStorage.setItem('ll_student', serialized)
  } catch {}
}

export function clearStoredStudentProfile(): void {
  if (typeof window === 'undefined') return
  try {
    sessionStorage.removeItem('ll_student')
    localStorage.removeItem('ll_student')
  } catch {}
}
