import type { NextApiRequest, NextApiResponse } from 'next'
import { supabase } from '@/lib/supabaseClient'
import { EvolutionAPI } from '@/lib/evolution'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const status = {
    env: {
      hasSupabaseUrl: !!(process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL),
      hasSupabaseKey: !!(process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
      hasGeminiKey: !!process.env.GEMINI_API_KEY,
      hasEvolutionUrl: !!process.env.EVOLUTION_API_URL,
      nodeVersion: process.version,
    },
    supabaseConnection: 'Unknown',
    whatsappConnection: 'Unknown',
    databaseMode: 'Supabase PostgreSQL',
    error: null as string | null,
  }

  let supabaseOk = false
  try {
    const { data, error } = await supabase
      .from('curriculum_topics')
      .select('id')
      .limit(1)

    if (error) {
      status.supabaseConnection = 'Failed'
      status.error = error.message
    } else {
      supabaseOk = true
      status.supabaseConnection = `Success (${data?.length ?? 0} sample row)`
    }
  } catch (e: any) {
    status.supabaseConnection = 'Failed'
    status.error = e.message
  }

  let whatsappOk = false
  if (process.env.EVOLUTION_API_URL) {
    try {
      const timeout = new Promise<{ connected: false; state: string }>((resolve) =>
        setTimeout(() => resolve({ connected: false, state: 'timeout' }), 3000)
      )
      const conn = await Promise.race([EvolutionAPI.checkConnectionStatus(), timeout])
      whatsappOk = conn.connected
      status.whatsappConnection = conn.connected ? `Connected (${conn.state})` : `Disconnected (${conn.state})`
    } catch {
      status.whatsappConnection = 'Error'
    }
  } else {
    status.whatsappConnection = 'Not configured'
    whatsappOk = true // No bloquear health si no está configurado en entorno local
  }

  const overall = supabaseOk && whatsappOk ? 'GREEN' : supabaseOk ? 'DEGRADED' : 'RED_WARNING'
  const httpStatus = supabaseOk && whatsappOk ? 200 : 503

  return res.status(httpStatus).json({
    status: overall,
    ...status,
  })
}
