import { Calendar, Check, Clock, RotateCcw } from 'lucide-react'
import type { Session } from '@/types'
import styles from './SessionCard.module.css'

interface Props {
  session: Session
  onClick: (session: Session) => void
  onReschedule?: (session: Session) => void
  onConfirmHoliday?: (session: Session) => void
  role?: 'teacher' | 'student'
}

export function SessionCard({ session, onClick, onReschedule, onConfirmHoliday, role }: Props) {
  const isConfirmedByMe = role === 'teacher' ? session.holidayConfirmedTeacher : session.holidayConfirmedStudent
  const isHoliday = session.isHoliday
  const isGhost = isHoliday && session.status === 'Canceled'

  return (
    <div
      className={`${styles.card} ${isGhost ? styles.ghost : ''}`}
      onClick={() => !isGhost && onClick(session)}
      onKeyDown={(e) => {
        if (!isGhost && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          onClick(session)
        }
      }}
      role={isGhost ? undefined : 'button'}
      tabIndex={isGhost ? undefined : 0}
    >
      <div className={styles.info}>
        <div className={styles.headerRow}>
          <h4 className={styles.name}>{session.sessionName || 'Sesión'}</h4>
          {isHoliday && (
            <span className="ll-badge ll-badge--err">
              <Calendar size={13} strokeWidth={2.1} />
              <span>Festivo</span>
            </span>
          )}
        </div>
        <div className={styles.meta}>
          <span className={styles.time}>{session.time}</span>
          {session.topicName && <span className={styles.topic}>— {session.topicName}</span>}
        </div>
        {isGhost && (
          <div className={styles.holidayWarning}>
            <div className={styles.ghostStatus}>
              <Clock size={14} strokeWidth={2.1} />
              <span>Sesión en espera de confirmación</span>
            </div>
            <p className={styles.ghostText}>
              Esta clase solo se activará si tú y el {role === 'teacher' ? 'alumno' : 'profesor'} confirman asistencia.
            </p>
            {onConfirmHoliday && (
              <button
                type="button"
                className="ll-btn ll-btn--purple ll-btn--sm"
                onClick={(e) => { e.stopPropagation(); onConfirmHoliday(session) }}
                disabled={isConfirmedByMe}
              >
                {isConfirmedByMe ? (
                  <>
                    <Check size={14} strokeWidth={2.1} />
                    <span>Esperando confirmación</span>
                  </>
                ) : (
                  <span>Confirmar asistencia</span>
                )}
              </button>
            )}
            <div className={styles.statusConfirm}>
              <span className={styles.statusBadgeInline}>
                {session.holidayConfirmedTeacher
                  ? <Check size={13} strokeWidth={2.1} color="var(--feedback-success-ink)" />
                  : <Clock size={13} strokeWidth={2.1} />}
                Prof
              </span>
              <span className={styles.statusBadgeInline}>
                {session.holidayConfirmedStudent
                  ? <Check size={13} strokeWidth={2.1} color="var(--feedback-success-ink)" />
                  : <Clock size={13} strokeWidth={2.1} />}
                Alumno
              </span>
            </div>
          </div>
        )}
      </div>
      <div className={styles.actions}>
        {!isGhost && session.status === 'Scheduled' && onReschedule && (
          <button
            type="button"
            className={styles.rescheduleBtn}
            onClick={(e) => {
              e.stopPropagation()
              onReschedule(session)
            }}
            title="Reagendar sesión"
            aria-label="Reagendar sesión"
          >
            <RotateCcw size={16} strokeWidth={2.1} />
          </button>
        )}
      </div>
    </div>
  )
}
