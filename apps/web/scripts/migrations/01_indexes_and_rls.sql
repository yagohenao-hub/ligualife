-- 01_indexes_and_rls.sql
-- Índices de rendimiento y políticas RLS base para producción v1.0

CREATE INDEX IF NOT EXISTS idx_sessions_teacher_status ON public.sessions ("Teacher", "Status");
CREATE INDEX IF NOT EXISTS idx_sessions_scheduled_dt ON public.sessions ("Scheduled Date/Time");
CREATE INDEX IF NOT EXISTS idx_session_participants_session ON public.session_participants ("Session");
CREATE INDEX IF NOT EXISTS idx_students_email ON public.students ("Email");
CREATE INDEX IF NOT EXISTS idx_students_pin ON public.students ("PIN");
CREATE INDEX IF NOT EXISTS idx_curriculum_topics_order ON public.curriculum_topics ("Order");

-- Habilitar RLS (el backend con SERVICE_ROLE_KEY omite RLS; bloquea acceso anónimo directo desde cliente)
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teachers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.session_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.topic_mastery ENABLE ROW LEVEL SECURITY;

-- Lectura pública controlada solo para catálogo curricular
ALTER TABLE public.curriculum_topics ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read curriculum_topics" ON public.curriculum_topics;
CREATE POLICY "Allow public read curriculum_topics"
  ON public.curriculum_topics FOR SELECT
  USING (true);
