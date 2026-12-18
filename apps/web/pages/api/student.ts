import type { NextApiRequest, NextApiResponse } from 'next'
import { fetchAirtableRecord } from '@/lib/airtable'
import type { Student } from '@/types'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' })

  const { id } = req.query as { id?: string }
  if (!id) return res.status(400).json({ error: 'id es requerido' })

  try {
    const record = await fetchAirtableRecord('Students', id)
    if (!record) return res.status(404).json({ error: 'Estudiante no encontrado' })

    const notes = record.fields['Notes'] as string | undefined

    // Interests may be an array (Airtable linked records) or a comma-separated string (Supabase)
    const rawField = record.fields['Interests']
    const rawInterests: string[] = Array.isArray(rawField)
      ? rawField.map((v) => String(v).trim()).filter(Boolean)
      : typeof rawField === 'string'
        ? rawField.split(',').map((v) => v.trim()).filter(Boolean)
        : []

    let interestNames: string[] = []
    if (rawInterests.length > 0 && rawInterests[0].startsWith('rec')) {
      const resolved = await Promise.all(
        rawInterests.map(async (recId) => {
          try {
            const linked = await fetchAirtableRecord('Interests', recId)
            return (linked?.fields['Name'] as string) ?? recId
          } catch {
            return recId
          }
        })
      )
      interestNames = resolved
    } else {
      interestNames = rawInterests
    }
    let interests = interestNames.join(', ') || undefined

    // Fallback: parse interests from Notes field (format: "INTERESTS: val1, val2, ...")
    if (!interests && notes) {
      const match = notes.match(/INTERESTS:\s*(.+)/i)
      if (match) interests = match[1].trim()
    }

    const rawVertical = record.fields['Vertical (Lookup)'] ?? record.fields['Vertical']
    const vertical = Array.isArray(rawVertical)
      ? (rawVertical[0] as string | undefined)
      : typeof rawVertical === 'string'
        ? rawVertical.trim() || undefined
        : undefined

    const rawProgress = record.fields['Student Topic Progress']
    const progressIds = Array.isArray(rawProgress) ? (rawProgress as string[]) : []

    const student: Student = {
      id: record.id,
      name: (record.fields['Full Name'] ?? record.fields['FullName'] ?? record.fields['Name'] ?? 'Alumno') as string,
      level: (record.fields['Level'] as string) || undefined,
      vertical,
      notes,
      interests,
      progressIds,
    }

    return res.status(200).json(student)
  } catch {
    return res.status(500).json({ error: 'Error al obtener estudiante' })
  }
}
