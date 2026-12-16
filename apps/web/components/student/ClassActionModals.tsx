import React, { useState } from 'react'
import { Award, Calendar, Share, Smartphone, Star, X } from 'lucide-react'
import styles from '@/styles/StudentDashboard.module.css'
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

  return (
    <>
      {/* === Token Redemption Modal === */}
      {showTokenModal && (() => {
        const calDays = buildCalendarDays(teacherAvail, teacherBookedDates)
        const selectedDayData = calSelectedDate
          ? calDays.find((d) => d.date.toDateString() === calSelectedDate.toDateString())
          : null

        return (
          <div className={styles.modalOverlay} onClick={() => setShowTokenModal(false)} role="dialog" aria-modal="true">
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
              <div className={styles.modalHeader}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Award size={18} color="var(--accent-amber)" />
                  <span>Agenda tu clase de reposición</span>
                </span>
                <button type="button" className={styles.modalClose} onClick={() => setShowTokenModal(false)} aria-label="Cerrar">
                  <X size={18} />
                </button>
              </div>
              <p className={styles.modalSub}>
                {calSelectedDate ? 'Elige la hora disponible:' : 'Selecciona un día disponible (próximas 2 semanas):'}
              </p>
              {redeemMsg && <div className={styles.redeemError}>{redeemMsg}</div>}

              {!calSelectedDate ? (
                <div className={styles.calGrid}>
                  {calDays.length === 0 && (
                    <p className={styles.empty}>Tu profesor no tiene disponibilidad en las próximas 2 semanas.</p>
                  )}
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
              ) : (
                <div>
                  <button type="button" className={styles.calBackBtn} onClick={() => setCalSelectedDate(null)}>
                    ← Cambiar día
                  </button>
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
                        <button
                          type="button"
                          key={hour}
                          className={styles.calHourBtn}
                          onClick={() => handleRedeemToken(slotDate)}
                        >
                          {label}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )
      })()}

      {/* === Schedule Modal === */}
      {showScheduleModal && profile && (
        <div className={styles.modalOverlay} onClick={() => setShowScheduleModal(false)} role="dialog" aria-modal="true">
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={18} color="var(--accent-primary)" />
                <span>Horarios Disponibles de {profile.teacherName}</span>
              </span>
              <button type="button" className={styles.modalClose} onClick={() => setShowScheduleModal(false)} aria-label="Cerrar">
                <X size={18} />
              </button>
            </div>
            <p className={styles.modalSub}>
              Estos son los espacios que tu profesor tiene habitualmente. Comenta con soporte si deseas hacer un cambio fijo.
            </p>
            <div className={styles.availGridWeekly}>
              <div className={styles.availDayRow}>
                <div />
                {DAYS_SHORT.map((d) => (
                  <div key={d} className={styles.availDayLabel}>{d}</div>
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
                      }`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* === Rate Teacher Modal === */}
      {showRateModal && profile && (
        <div className={styles.modalOverlay} onClick={() => setShowRateModal(false)} role="dialog" aria-modal="true">
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Star size={18} color="var(--accent-amber)" />
                <span>Calificar a {profile.teacherName}</span>
              </span>
              <button type="button" className={styles.modalClose} onClick={() => setShowRateModal(false)} aria-label="Cerrar">
                <X size={18} />
              </button>
            </div>
            <div className={styles.rateBody}>
              <p className={styles.rateTopic}>¿Qué tal tu experiencia general con tu profesor?</p>
              <div className={styles.starsWrap}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    onClick={() => setTeacherRating(star)}
                    className={`${styles.star} ${teacherRating >= star ? styles.starActive : ''}`}
                  >
                    ★
                  </span>
                ))}
              </div>
              <textarea
                className={styles.rateComment}
                placeholder="Escribe un comentario o sugerencia... (opcional)"
                value={teacherComment}
                onChange={(e) => setTeacherComment(e.target.value)}
              />
              <button
                type="button"
                className={styles.submitRatingBtn}
                onClick={handleSubmitRating}
                disabled={ratingLoading || teacherRating === 0}
              >
                {ratingLoading ? 'Enviando...' : 'Enviar Calificación'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* === iOS Safari PWA Install Guide Modal === */}
      {showIosInstallModal && (
        <div className={styles.modalOverlay} onClick={() => setShowIosInstallModal(false)} role="dialog" aria-modal="true">
          <div className={styles.modal} style={{ maxWidth: '460px' }} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Smartphone size={18} color="var(--accent-primary)" />
                <span>Instala LinguaLife en tu iPhone</span>
              </span>
              <button type="button" className={styles.modalClose} onClick={() => setShowIosInstallModal(false)} aria-label="Cerrar">
                <X size={18} />
              </button>
            </div>
            <div style={{ padding: '1.25rem 1.5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
              <p style={{ margin: 0 }}>
                Agrega LinguaLife a tu pantalla de inicio para abrirla a pantalla completa como una app nativa:
              </p>
              <ol style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.65rem', color: 'var(--text-primary)' }}>
                <li>
                  Pulsa el botón <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: 'var(--accent-primary)' }}><Share size={14} /> Compartir</strong> en la barra inferior de Safari.
                </li>
                <li>
                  Desliza y selecciona <strong>&quot;Agregar a pantalla de inicio&quot;</strong>.
                </li>
                <li>
                  Pulsa <strong>&quot;Agregar&quot;</strong> arriba a la derecha. ¡Listo!
                </li>
              </ol>
              <button
                type="button"
                className={styles.redeemBtn}
                style={{ marginTop: '0.35rem' }}
                onClick={() => setShowIosInstallModal(false)}
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
