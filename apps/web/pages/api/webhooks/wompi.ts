import crypto from 'crypto'
import type { NextApiRequest, NextApiResponse } from 'next'
import { supabase } from '@/lib/supabaseClient'

const PLAN_CLASSES_MAP: Array<{ minCop: number; classes: number; label: string }> = [
  { minCop: 1_100_000, classes: 24, label: 'Fast-Track / Trimestral (24 clases)' },
  { minCop: 750_000, classes: 16, label: 'Intensivo Acelerado (16 clases)' },
  { minCop: 420_000, classes: 8, label: 'Plan Regular Mensual (8 clases)' },
]

function resolvePlanByAmount(amountInCents: number): { classes: number; label: string } {
  const cop = Math.floor(amountInCents / 100)
  for (const tier of PLAN_CLASSES_MAP) {
    if (cop >= tier.minCop) return { classes: tier.classes, label: tier.label }
  }
  return { classes: 8, label: 'Plan Regular Mensual (8 clases)' }
}

function verifyWompiChecksum(body: any, secret: string): boolean {
  const props = body?.signature?.properties as string[] | undefined
  const checksum = body?.signature?.checksum as string | undefined
  const timestamp = body?.timestamp
  if (!props || !checksum || !timestamp) return false

  const values = props.map((path) => {
    const parts = path.split('.')
    let cur: any = body?.data
    for (const p of parts) cur = cur?.[p]
    return String(cur ?? '')
  })

  const raw = `${values.join('')}${timestamp}${secret}`
  const expected = crypto.createHash('sha256').update(raw).digest('hex')
  return expected.toLowerCase() === checksum.toLowerCase()
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const secret = process.env.WOMPI_EVENT_SECRET
  if (secret && !verifyWompiChecksum(req.body, secret)) {
    return res.status(401).json({ error: 'Firma de Wompi inválida' })
  }

  const event = req.body?.event
  const tx = req.body?.data?.transaction
  if (event !== 'transaction.updated' || !tx) {
    return res.status(200).json({ ok: true, ignored: true })
  }

  if (tx.status !== 'APPROVED') {
    return res.status(200).json({ ok: true, status: tx.status })
  }

  const email = String(tx.customer_email || '').trim().toLowerCase()
  const amountInCents = Number(tx.amount_in_cents || 0)
  if (!email) {
    return res.status(400).json({ error: 'customer_email requerido en transacción' })
  }

  try {
    const { data: student, error } = await supabase
      .from('students')
      .select('id, "Classes Remaining", "Notes"')
      .ilike('Email', email)
      .maybeSingle()

    if (error || !student) {
      return res.status(404).json({ error: 'Estudiante no encontrado para activar plan', email })
    }

    const plan = resolvePlanByAmount(amountInCents)
    const currentClasses = parseInt(String(student['Classes Remaining'] || '0'), 10) || 0
    const nextClasses = currentClasses + plan.classes

    await supabase
      .from('students')
      .update({
        Status: 'Active',
        'Pocket Coach Status': 'Active',
        'Classes Remaining': String(nextClasses),
        Notes: `${student.Notes ? student.Notes + '\n' : ''}[Wompi ${tx.id}] +${plan.classes} clases (${plan.label})`,
      })
      .eq('id', student.id)

    return res.status(200).json({
      ok: true,
      studentId: student.id,
      addedClasses: plan.classes,
      totalClasses: nextClasses,
    })
  } catch (err: any) {
    return res.status(500).json({ error: 'Error procesando webhook Wompi', detail: err.message })
  }
}
