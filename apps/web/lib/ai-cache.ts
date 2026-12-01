import { supabase } from './supabaseClient'

export async function getAiCache<T>(cacheKey: string): Promise<T | null> {
  try {
    const { data, error } = await supabase
      .from('ai_cache')
      .select('payload, expires_at')
      .eq('cache_key', cacheKey)
      .maybeSingle()

    if (error || !data) return null
    if (data.expires_at && new Date(data.expires_at).getTime() < Date.now()) {
      return null
    }
    return data.payload as T
  } catch {
    return null
  }
}

export async function setAiCache(
  cacheKey: string,
  kind: 'short_reading' | 'trivia' | 'practice',
  topicOrder: number,
  payload: unknown
): Promise<void> {
  try {
    await supabase.from('ai_cache').upsert(
      {
        cache_key: cacheKey,
        kind,
        topic_order: topicOrder,
        payload,
      },
      { onConflict: 'cache_key' }
    )
  } catch {
    // No bloquear flujo si la tabla ai_cache aún no ha sido migrada
  }
}
