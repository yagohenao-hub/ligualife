-- 02_ai_cache_table.sql
-- Tabla de caché compartido para reducir >80% el consumo de Gemini API

CREATE TABLE IF NOT EXISTS public.ai_cache (
  cache_key text PRIMARY KEY,
  kind text NOT NULL, -- 'short_reading' | 'trivia' | 'practice'
  topic_order integer,
  payload jsonb NOT NULL,
  hits integer NOT NULL DEFAULT 0,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  expires_at timestamp with time zone DEFAULT (timezone('utc'::text, now()) + interval '30 days') NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_ai_cache_kind_topic ON public.ai_cache (kind, topic_order);
CREATE INDEX IF NOT EXISTS idx_ai_cache_expires ON public.ai_cache (expires_at);

ALTER TABLE public.ai_cache ENABLE ROW LEVEL SECURITY;
