import React, { useState } from 'react'
import { ArrowLeft, FileText, Share, Star } from 'lucide-react'
import styles from '@/styles/StudentClasses.module.css'
import { Button, EmptyState, ModalDialog, Skeleton, TextareaField } from '@/components/ui'
import { useStudentPortal } from '@/context/StudentPortalContext'
import { DAYS_SHORT, HOURS, buildCalendarDays } from '@/lib/student-portal-helpers'

export function ClassActionModals() {
  const {
    profile,
    showTokenModal,
    setShowTokenModal,
    calSelectedDate,
    setCalSelectedDate,
    teacherAvail,
    teacherBookedDates,
    redeemMsg,
    handleRedeemToken,
    showScheduleModal,
    setShowScheduleModal,
    showRateModal,
    setShowRateModal,
    submitTeacherRating,
    showTeacherNotesModal,
    setShowTeacherNotesModal,
    teacherNotes,
    teacherNotesLoading,
    showIosInstallModal,
    setShowIosInstallModal,
  } = useStudentPortal()

  const [teacherRating, setTeacherRating] = useState(0)
  const [teacherComment, setTeacherComment] = useState('')
  const [ratingLoading, setRatingLoading] = useState(false)

  async function handleSubmitRating() {
    if (teacherRating === 0) return
    setRatingLoading(true)
    const ok = await submitTeacherRating(teacherRating, teacherComment)
    setRatingLoading(false)
    if (ok) {
      setTeacherRating(0)
      setTeacherComment('')
    }
  }

  const calDays = showTokenModal ? buildCalendarDays(teacherAvail, teacherBookedDates) : []
  const selectedDayData = calSelectedDate
    ? calDays.find((d) => d.date.toDateString() === calSelectedDate.toDateString())
    : null

  return (
    <>
      {/* 1. Token Redemption Modal */}
      <ModalDialog
        open={showTokenModal}
        onClose={() => setShowTokenModal(false)}
        title="Agenda tu clase de reposición"
        subtitle={
          calSelectedDate
            ? 'Elige una hora disponible:'
            : 'Selecciona un día disponible en las próximas 2 semanas:'
        }
        size="md"
      >
        {redeemMsg && (
          <div className="error-message" role="alert">
            {redeemMsg}
          </div>
        )}

        {!calSelectedDate ? (
          calDays.length === 0 ? (
            <p className={styles.mutedText}>
              Tu profesor no tiene disponibilidad en las próximas 2 semanas.
            </p>
          ) : (
            <div className={styles.calGrid}>
              {calDays.map(({ date, availableHours }) => {
                const dayName = DAYS_SHORT[date.getDay()]
                const dayNum = date.getDate()
                const month = date.toLocaleDateString('es-CO', { month: 'short' })
                return (
                  <button
                    type="button"
                    key={date.toDateString()}
                    className={styles.calDayBtn}
                    onClick={() => setCalSelectedDate(date)}
                  >
                    <span className={styles.calDayName}>{dayName}</span>
                    <span className={styles.calDayNum}>{dayNum}</span>
                    <span className={styles.calDayMonth}>{month}</span>
                    <span className={styles.calDaySlots}>
                      {availableHours.length} hora{availableHours.length !== 1 ? 's' : ''}
                    </span>
                  </button>
                )
              })}
            </div>
          )
        ) : (
          <div>
            <Button variant="ghost" size="sm" onClick={() => setCalSelectedDate(null)}>
              <ArrowLeft size={15} strokeWidth={2.1} />
              <span>Cambiar día</span>
            </Button>

            <div className={styles.calDateTitle}>
              {calSelectedDate.toLocaleDateString('es-CO', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
              })}
            </div>

            <div className={styles.calHourGrid}>
              {selectedDayData?.availableHours.map(({ hour, label }) => {
                const slotDate = new Date(calSelectedDate)
                slotDate.setHours(hour, 0, 0, 0)
                return (
                  <Button
                    key={hour}
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRedeemToken(slotDate)}
                  >
                    {label}
                  </Button>
                )
              })}
            </div>
          </div>
        )}
      </ModalDialog>

      {/* 2. Teacher Weekly Availability Modal */}
      <ModalDialog
        open={Boolean(showScheduleModal && profile)}
        onClose={() => setShowScheduleModal(false)}
        title={`Horarios de ${profile?.teacherName ?? 'tu profesor'}`}
        subtitle="Espacios habituales disponibles. Escribe a soporte si deseas cambiar tu horario fijo."
        size="md"
      >
        <div className={styles.availGridWrap}>
          <div className={styles.availGridWeekly}>
            <div className={styles.availDayRow}>
              <div />
              {DAYS_SHORT.map((d) => (
                <div key={d} className={styles.availDayLabel}>
                  {d}
                </div>
              ))}
            </div>
            {HOURS.map((hour, r) => (
              <div key={hour} className={styles.availDayRow}>
                <span className={styles.availHourLabel}>{hour}</span>
                {DAYS_SHORT.map((_, c) => (
                  <div
                    key={c}
                    className={`${styles.availCellWeekly} ${
                      teacherAvail[r]?.[c === 0 ? 6 : c - 1] ? styles.availCellActive : ''
                    }`.trim()}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </ModalDialog>

      {/* 3. Rate Teacher Modal */}
      <ModalDialog
        open={Boolean(showRateModal && profile)}
        onClose={() => setShowRateModal(false)}
        title={`Calificar a ${profile?.teacherName ?? 'tu profesor'}`}
        subtitle="¿Qué tal ha sido tu experiencia en las clases 1-a-1?"
        size="sm"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setShowRateModal(false)}>
              Cancelar
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleSubmitRating}
              disabled={ratingLoading || teacherRating === 0}
            >
              {ratingLoading ? 'Enviando...' : 'Enviar calificación'}
            </Button>
          </>
        }
      >
        <div className={styles.starsRow} role="radiogroup" aria-label="Calificación de 1 a 5 estrellas">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={teacherRating === star}
              aria-label={`${star} de 5 estrellas`}
              onClick={() => setTeacherRating(star)}
              className={`${styles.starBtn} ${teacherRating >= star ? styles.starBtnActive : ''}`.trim()}
            >
              <Star
                size={22}
                strokeWidth={2.1}
                fill={teacherRating >= star ? 'currentColor' : 'none'}
              />
            </button>
          ))}
        </div>

        <TextareaField
          label="Comentario o sugerencia (opcional)"
          placeholder="Cuéntanos qué te ha gustado o qué podemos mejorar..."
          rows={3}
          value={teacherComment}
          onChange={(e) => setTeacherComment(e.target.value)}
        />
      </ModalDialog>

      {/* 3b. Teacher Notes Modal */}
      <ModalDialog
        open={Boolean(showTeacherNotesModal && profile)}
        onClose={() => setShowTeacherNotesModal(false)}
        title={`Notas de ${profile?.teacherName || 'tu Profesor'}`}
        subtitle="Observaciones y feedback que tu profesor ha registrado después de tus clases."
        size="md"
        footer={
          <Button variant="ghost" size="sm" onClick={() => setShowTeacherNotesModal(false)}>
            Cerrar
          </Button>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-3)' }}>
          {teacherNotesLoading && (
            <>
              <Skeleton height={76} />
              <Skeleton height={76} />
            </>
          )}
          {!teacherNotesLoading && teacherNotes.length === 0 && (
            <EmptyState
              icon={<FileText size={24} strokeWidth={2.1} />}
              title="Aún no hay notas registradas"
              description="Después de cada sesión verás aquí el feedback y las recomendaciones de tu profesor."
            />
          )}
          {!teacherNotesLoading &&
            teacherNotes.map((item) => (
              <article
                key={item.id}
                style={{
                  padding: 'var(--s-4)',
                  borderRadius: 'var(--r-md)',
                  background: 'var(--surface-2)',
                  border: '1.5px solid var(--line)',
                  borderLeft: '3px solid var(--action-guide)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--s-2)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--s-3)', flexWrap: 'wrap' }}>
                  <strong style={{ fontSize: '0.9rem', color: 'var(--ink)' }}>{item.sessionName}</strong>
                  {item.date && (
                    <span style={{ fontSize: '0.76rem', color: 'var(--ink-3)', fontFamily: 'var(--f-mono)' }}>
                      {new Date(item.date).toLocaleDateString('es-CO', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  )}
                </div>
                <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--ink-2)', whiteSpace: 'pre-wrap' }}>
                  {item.notes}
                </p>
              </article>
            ))}
        </div>
      </ModalDialog>

      {/* 4. iOS Safari PWA Install Guide Modal */}
      <ModalDialog
        open={showIosInstallModal}
        onClose={() => setShowIosInstallModal(false)}
        title="Instala LinguaLife en tu iPhone"
        subtitle="Ábrela a pantalla completa desde tu pantalla de inicio."
        size="sm"
        footer={
          <Button variant="primary" size="sm" onClick={() => setShowIosInstallModal(false)}>
            Entendido
          </Button>
        }
      >
        <ol className={styles.iosList}>
          <li>
            Pulsa el botón{' '}
            <span className={styles.iosShareBadge}>
              <Share size={15} strokeWidth={2.1} />
              Compartir
            </span>{' '}
            en la barra inferior de Safari.
          </li>
          <li>
            Desliza y selecciona <strong>&ldquo;Agregar a pantalla de inicio&rdquo;</strong>.
          </li>
          <li>
            Pulsa <strong>&ldquo;Agregar&rdquo;</strong> arriba a la derecha.
          </li>
        </ol>
      </ModalDialog>
    </>
  )
}
