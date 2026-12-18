import type { NextApiRequest, NextApiResponse } from 'next'
import { supabase } from '@/lib/supabaseClient'

export interface StudentTeacherNoteItem {
  id: string
  date: string | null
  sessionName: string
  notes: string
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' })

  const { studentId } = req.query as { studentId?: string }
  if (!studentId) return res.status(400).json({ error: 'studentId es requerido' })

  try {
    const { data: participants, error } = await supabase
      .from('session_participants')
      .select('id, "Student", "Session", "Teacher Observations", created_at')
      .ilike('Student', `%${studentId}%`)
      .order('created_at', { ascending: false })
      .limit(50)

    if (error) {
      return res.status(500).json({ error: 'Error al consultar notas del profesor', detail: error.message })
    }

    const withNotes = (participants || []).filter((p: any) => {
      const obs = String(p['Teacher Observations'] ?? '').trim()
      return obs.length > 0
    })

    const sessionIds = Array.from(
      new Set(
        withNotes
          .map((p: any) => {
            const s = p['Session']
            return Array.isArray(s) ? s[0] : typeof s === 'string' ? s.split(',')[0].trim() : null
          })
          .filter(Boolean)
      )
    ) as string[]

    const sessionMap: Record<string, { date: string | null; name: string }> = {}
    if (sessionIds.length > 0) {
      const { data: sessionsData } = await supabase
        .from('sessions')
        .select('id, "Scheduled Date/Time", "Session Name"')
        .in('id', sessionIds)

      for (const s of sessionsData || []) {
        sessionMap[s.id] = {
          date: (s['Scheduled Date/Time'] as string) || null,
          name: (s['Session Name'] as string) || 'Clase',
        }
      }
    }

    const notes: StudentTeacherNoteItem[] = withNotes
      .map((p: any) => {
        const rawSession = p['Session']
        const sId = Array.isArray(rawSession)
          ? rawSession[0]
          : typeof rawSession === 'string'
            ? rawSession.split(',')[0].trim()
            : ''
        const meta = sId ? sessionMap[sId] : undefined
        return {
          id: String(p.id),
          date: meta?.date || (p.created_at as string) || null,
          sessionName: meta?.name || 'Observación de clase',
          notes: String(p['Teacher Observations']).trim(),
        }
      })
      .sort((a, b) => {
        const ta = a.date ? new Date(a.date).getTime() : 0
        const tb = b.date ? new Date(b.date).getTime() : 0
        return tb - ta
      })

    return res.status(200).json({ notes })
  } catch (err: any) {
    return res.status(500).json({ error: 'Error al obtener notas del profesor', detail: err?.message })
  }
}
