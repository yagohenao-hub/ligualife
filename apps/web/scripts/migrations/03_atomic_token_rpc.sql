-- 03_atomic_token_rpc.sql
-- Función transaccional atómica para descontar 1 token evitando condiciones de carrera

CREATE OR REPLACE FUNCTION public.redeem_student_token_atomic(p_student_id text)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_current integer;
  v_next integer;
BEGIN
  SELECT COALESCE(NULLIF("Tokens de Reposición", '')::integer, 0)
  INTO v_current
  FROM public.students
  WHERE id = p_student_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'STUDENT_NOT_FOUND';
  END IF;

  IF v_current <= 0 THEN
    RAISE EXCEPTION 'INSUFFICIENT_TOKENS';
  END IF;

  v_next := v_current - 1;

  UPDATE public.students
  SET "Tokens de Reposición" = v_next::text
  WHERE id = p_student_id;

  RETURN v_next;
END;
$$;
