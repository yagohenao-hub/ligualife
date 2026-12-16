import React from 'react'
import Head from 'next/head'
import {
  ArrowRight,
  Award,
  Calendar,
  Clock,
  Info,
  RotateCcw,
  Star,
} from 'lucide-react'
import styles from '@/styles/StudentDashboard.module.css'
import { StudentAppShell } from '@/components/student/StudentAppShell'
import { useStudentPortal } from '@/context/StudentPortalContext'
import {
  formatRecurrenceDays,
  formatSessionDate,
  getNextClassBadge,
} from '@/lib/student-portal-helpers'

export default function StudentClassesPage() {
  const {
    profile,
    upcoming,
    completed,
    loading,
    rescheduling,
    handleReschedule,
    openTokenModal,
    openScheduleModal,
    openRateModal,
  } = useStudentPortal()

  const cycleNumber = Math.floor(completed.length / 8) + 1

  return (
    <StudentAppShell activeNav="classes">
      <Head>
        <title>Clases &amp; Agenda — LinguaLife</title>
        <meta name="description" content="Consulta tus próximas clases, horario regular, tokens de reposición y calificación docente." />
      </Head>

      {profile && (
        <>
          <header className={styles.pageHeader}>
            <div>
              <h1 className={styles.pageTitle}>Clases &amp; Agenda</h1>
              <div className={styles.contextMetaLine}>
                <span className={styles.metaPillStrong}>Ciclo {cycleNumber}</span>
                <span className={styles.metaDot}>•</span>
                <span>{completed.length} clases vistas</span>
                <span className={styles.metaDot}>•</span>
                <span>{upcoming.length} programadas</span>
              </div>
            </div>

            {profile.teacherId && (
              <button
                type="button"
                className={styles.headerBtn}
                onClick={openScheduleModal}
                title="Ver disponibilidad regular de tu profesor"
              >
                <Calendar size={14} />
                <span>Ajustar Horario Regular</span>
              </button>
            )}
          </header>

          {/* === Tarjeta de Horario Regular & Profesor === */}
          {profile.teacherName && (
            <div className={styles.regularScheduleCard} style={{ marginBottom: '1.35rem' }}>
              <div className={styles.scheduleDetailGroup}>
                <Calendar size={18} color="#38bdf8" />
                <div>
                  <span style={{ fontWeight: 700 }}>Horario Regular:</span>{' '}
                  <span>
                    {formatRecurrenceDays(profile.recurrenceDay)} —{' '}
                    {profile.recurrenceTime || 'Hora por confirmar'}
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <span className={styles.scheduleCycleTag}>
                  {upcoming.length > 0
                    ? `Próx: ${new Date(upcoming[0].date).toLocaleDateString('es-CO', {
                        weekday: 'short',
                        day: 'numeric',
                        month: 'short',
                      })}`
                    : `${profile.classesRemaining ?? 0} clases en paquete`}
                </span>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Profesor: <strong style={{ color: 'var(--text-primary)' }}>{profile.teacherName}</strong>
                </span>
              </div>
            </div>
          )}

          {/* === Lista Completa de Próximas Clases === */}
          <section className={styles.card} style={{ marginBottom: '1.35rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
              <h2 className={styles.sectionTitle} style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={16} color="var(--accent-primary)" />
                <span>Próximas Clases ({upcoming.length})</span>
              </h2>
            </div>

            {loading && <div className="spinner" />}

            {!loading && upcoming.length === 0 && (
              <p className={styles.empty}>No tienes clases programadas próximamente.</p>
            )}

            {!loading &&
              upcoming.map((s, idx) => {
                const isSkipped = Boolean(s.isHoliday && s.status === 'Canceled')
                const badge = getNextClassBadge(s)

                return (
                  <div key={s.id} className={`${styles.sessionRow} ${isSkipped ? styles.skipped : ''}`}>
                    <div className={styles.sessionDot} />
                    <div className={styles.sessionInfo}>
                      <div className={styles.sessionDateRow}>
                        <div className={styles.sessionDate}>{formatSessionDate(s.date)}</div>
                        {(idx === 0 || badge.variant === 'today' || badge.variant === 'tomorrow' || badge.variant === 'holiday') && (
                          <span
                            className={`${styles.urgencyBadge} ${
                              badge.variant === 'today'
                                ? styles.urgencyToday
                                : badge.variant === 'tomorrow'
                                  ? styles.urgencyTomorrow
                                  : badge.variant === 'holiday'
                                    ? styles.urgencyHoliday
                                    : styles.urgencyScheduled
                            }`}
                          >
                            {badge.label}
                          </span>
                        )}
                      </div>
                      {s.topicName && <div className={styles.sessionTopic}>{s.topicName}</div>}
                      {isSkipped && (
                        <div className={styles.skippedNote} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.25rem', fontSize: '0.78rem', color: '#f87171' }}>
                          <Clock size={14} />
                          <span>Día festivo. Esta clase se reprogramará automáticamente.</span>
                        </div>
                      )}
                    </div>

                    {!isSkipped && (
                      <div className={styles.rescheduleWrap}>
                        <div className={styles.infoTooltipWrap}>
                          <span className={styles.infoIcon} style={{ display: 'inline-flex', alignItems: 'center' }}>
                            <Info size={13} />
                          </span>
                          <div className={styles.tooltipText}>
                            Si reagendas, la sesión se moverá para usar 1 token y el temario avanzará. Disponible hasta 24h antes.
                          </div>
                        </div>
                        <button
                          type="button"
                          className={styles.rescheduleBtn}
                          onClick={() => handleReschedule(s)}
                          disabled={rescheduling === s.id}
                          title="Reagendar esta clase"
                          style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                          {rescheduling === s.id ? '...' : <RotateCcw size={14} />}
                        </button>
                      </div>
                    )}
                  </div>
                )
              })}
          </section>

          {/* === Grid 2 Columnas Equilibrado: Tokens de Reposición + Calificar Profesor === */}
          <div className={styles.grid}>
            <section className={styles.card}>
              <h3 className={styles.sectionTitle} style={{ fontSize: '0.92rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Award size={16} color="var(--accent-amber)" />
                <span>Tokens de Reposición</span>
              </h3>
              <div className={styles.tokenBalance}>
                <span className={styles.tokenCount}>{profile.tokens}</span>
                <span className={styles.tokenLabel}>
                  {profile.tokens === 1 ? 'token disponible' : 'tokens disponibles'}
                </span>
              </div>
              {profile.tokens > 0 ? (
                <button
                  type="button"
                  className={styles.redeemBtn}
                  onClick={openTokenModal}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                >
                  <span>Agendar Clase Extra</span>
                  <ArrowRight size={16} />
                </button>
              ) : (
                <p className={styles.empty}>
                  Cuando reagendes una clase con anticipación, tu token aparecerá aquí para agendar tu sesión de reposición.
                </p>
              )}
            </section>

            {profile.teacherId && (
              <section className={styles.card} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 className={styles.sectionTitle} style={{ fontSize: '0.92rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Star size={16} color="var(--accent-amber)" />
                    <span>Calificar a {profile.teacherName ?? 'tu Profesor'}</span>
                  </h3>
                  <p className={styles.empty}>
                    Tu opinión nos ayuda a mejorar la experiencia de aprendizaje. ¿Cómo te has sentido en tus clases?
                  </p>
                </div>
                <button
                  type="button"
                  className={styles.secondaryActionBtn}
                  style={{ marginTop: '1rem' }}
                  onClick={openRateModal}
                >
                  <Star size={16} />
                  <span>Dejar una Calificación</span>
                </button>
              </section>
            )}
          </div>
        </>
      )}
    </StudentAppShell>
  )
}
