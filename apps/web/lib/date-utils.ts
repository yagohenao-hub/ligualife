/**
 * Utilidades de formato de fecha y zona horaria para estudiantes internacionales.
 */

export function resolveStudentTimezone(preferredTimezone?: string | null): string {
  if (preferredTimezone && preferredTimezone.trim()) {
    try {
      Intl.DateTimeFormat(undefined, { timeZone: preferredTimezone.trim() });
      return preferredTimezone.trim();
    } catch {
      // Fallback al navegador si la zona guardada no es un IANA válido
    }
  }
  if (typeof Intl !== 'undefined') {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Bogota';
  }
  return 'America/Bogota';
}

export function formatSessionDateTime(
  isoDate: string | Date,
  preferredTimezone?: string | null,
  locale = 'es-CO'
): string {
  const date = typeof isoDate === 'string' ? new Date(isoDate) : isoDate;
  if (isNaN(date.getTime())) return '';
  const timeZone = resolveStudentTimezone(preferredTimezone);
  return date.toLocaleString(locale, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone,
    timeZoneName: 'short',
  });
}

export function formatSessionTime(
  isoDate: string | Date,
  preferredTimezone?: string | null,
  locale = 'es-CO'
): string {
  const date = typeof isoDate === 'string' ? new Date(isoDate) : isoDate;
  if (isNaN(date.getTime())) return '';
  const timeZone = resolveStudentTimezone(preferredTimezone);
  return date.toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
    timeZone,
    timeZoneName: 'short',
  });
}
