import React from 'react'
import Head from 'next/head'
import {
  ArrowRight,
  Calendar,
  Clock,
  RotateCcw,
  Star,
  Ticket,
} from 'lucide-react'
import styles from '@/styles/StudentClasses.module.css'
import { StudentAppShell } from '@/components/student/StudentAppShell'
import { Badge, Button, EmptyState, Skeleton, Tile } from '@/components/ui'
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
        <title>Clases y Agenda — LinguaLife</title>
        <meta
          name="description"
          content="Consulta tus próximas clases, horario regular, tokens de reposición y calificación docente."
        />
      </Head>

      {profile && (
        <div className={styles.stack}>
          <header className={styles.pageHeader}>
            <div>
              <h1 className={styles.pageTitle}>Clases y Agenda</h1>
              <div className={styles.contextMeta}>
                <Badge variant="ai">Ciclo {cycleNumber}</Badge>
                <span className={styles.metaDot} aria-hidden="true">·</span>
                <span>{completed.length} vistas</span>
                <span className={styles.metaDot} aria-hidden="true">·</span>
                <span>{upcoming.length} programadas</span>
              </div>
            </div>

            {profile.teacherId && (
              <Button variant="ghost" size="sm" onClick={openScheduleModal}>
                <Calendar size={15} strokeWidth={2.1} />
                <span>Ver horario del profesor</span>
              </Button>
            )}
          </header>

          {/* Tarjeta de Horario Regular */}
          {profile.teacherName && (
            <Tile as="section" aria-label="Horario regular">
              <div className={styles.scheduleRow}>
                <div className={styles.scheduleLeft}>
                  <span className={styles.scheduleIconBox}>
                    <Calendar size={18} strokeWidth={2.1} />
                  </span>
                  <div>
                    <div className={styles.scheduleTitle}>Horario regular</div>
                    <div className={styles.scheduleSub}>
                      {formatRecurrenceDays(profile.recurrenceDay)} —{' '}
                      {profile.recurrenceTime || 'Hora por confirmar'}
                    </div>
                  </div>
                </div>

                <div className={styles.scheduleRight}>
                  <Badge variant="guide">
                    {upcoming.length > 0
                      ? `Próx: ${new Date(upcoming[0].date).toLocaleDateString('es-CO', {
                          weekday: 'short',
                          day: 'numeric',
                          month: 'short',
                        })}`
                      : `${profile.classesRemaining ?? 0} en paquete`}
                  </Badge>
                  <span className={styles.teacherNote}>
                    Profesor: <strong>{profile.teacherName}</strong>
                  </span>
                </div>
              </div>
            </Tile>
          )}

          {/* Próximas Clases */}
          <Tile as="section" aria-label="Próximas clases">
            <div className={styles.sectionHeader}>
              <div className={styles.sectionTitleWrap}>
                <Calendar size={18} strokeWidth={2.1} />
                <h2 className={styles.sectionTitle}>Próximas clases ({upcoming.length})</h2>
              </div>
              <span className={styles.policyHint}>
                Reagenda hasta 24h antes para recibir 1 token de reposición.
              </span>
            </div>

            {loading && (
              <div className={styles.sessionList}>
                <Skeleton height={72} radius="md" />
                <Skeleton height={72} radius="md" />
              </div>
            )}

            {!loading && upcoming.length === 0 && (
              <EmptyState
                icon={<Calendar size={24} strokeWidth={2.1} />}
                title="No tienes clases programadas"
                description="Si tienes tokens disponibles, agenda tu próxima clase de reposición en el horario de tu profesor."
                action={
                  profile.tokens > 0 ? (
                    <Button variant="primary" size="sm" onClick={openTokenModal}>
                      <span>Agendar clase con token</span>
                      <ArrowRight size={15} strokeWidth={2.1} />
                    </Button>
                  ) : undefined
                }
              />
            )}

            {!loading && upcoming.length > 0 && (
              <div className={styles.sessionList}>
                {upcoming.map((s, idx) => {
                  const isSkipped = Boolean(s.isHoliday && s.status === 'Canceled')
                  const badge = getNextClassBadge(s)
                  const badgeVariant =
                    badge.variant === 'today'
                      ? 'warn'
                      : badge.variant === 'holiday'
                        ? 'err'
                        : badge.variant === 'tomorrow'
                          ? 'guide'
                          : 'neutral'

                  return (
                    <div
                      key={s.id}
                      className={`${styles.sessionRow} ${idx === 0 && !isSkipped ? styles.sessionRowFeatured : ''} ${
                        isSkipped ? styles.sessionRowSkipped : ''
                      }`.trim()}
                    >
                      <div className={styles.sessionInfo}>
                        <div className={styles.sessionDateRow}>
                          <span className={styles.sessionDate}>{formatSessionDate(s.date)}</span>
                          {(idx === 0 || badge.variant === 'today' || badge.variant === 'tomorrow' || badge.variant === 'holiday') && (
                            <Badge variant={badgeVariant}>{badge.label}</Badge>
                          )}
                        </div>
                        {s.topicName && <span className={styles.sessionTopic}>{s.topicName}</span>}
                        {isSkipped && (
                          <span className={styles.holidayNote}>
                            <Clock size={14} strokeWidth={2.1} />
                            <span>Día festivo · se reprogramará automáticamente</span>
                          </span>
                        )}
                      </div>

                      {!isSkipped && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleReschedule(s)}
                          disabled={rescheduling === s.id}
                        >
                          <RotateCcw size={15} strokeWidth={2.1} />
                          <span>{rescheduling === s.id ? 'Reagendando...' : 'Reagendar'}</span>
                        </Button>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </Tile>

          {/* Grid 2 cols: Tokens + Calificar Profesor */}
          <div className={styles.bottomGrid}>
            <Tile as="section" className={styles.cardBetween} aria-label="Tokens de reposición">
              <div>
                <div className={styles.sectionTitleWrap}>
                  <Ticket size={17} strokeWidth={2.1} />
                  <h3 className={styles.sectionTitle}>Tokens de reposición</h3>
                </div>
                <div className={styles.tokenBalance}>
                  <span className={styles.tokenCount}>{profile.tokens}</span>
                  <span className={styles.tokenLabel}>
                    {profile.tokens === 1 ? 'token disponible' : 'tokens disponibles'}
                  </span>
                </div>
                <p className={styles.mutedText}>
                  {profile.tokens > 0
                    ? 'Úsalos para agendar una sesión extra en un espacio disponible de tu profesor.'
                    : 'Cuando reagendes una clase con más de 24h de aviso, tu token aparecerá aquí.'}
                </p>
              </div>

              {profile.tokens > 0 && (
                <div>
                  <Button variant="primary" size="sm" onClick={openTokenModal}>
                    <span>Agendar clase extra</span>
                    <ArrowRight size={15} strokeWidth={2.1} />
                  </Button>
                </div>
              )}
            </Tile>

            {profile.teacherId && (
              <Tile as="section" className={styles.cardBetween} aria-label="Calificar profesor">
                <div>
                  <div className={styles.sectionTitleWrap}>
                    <Star size={17} strokeWidth={2.1} />
                    <h3 className={styles.sectionTitle}>
                      Calificar a {profile.teacherName ?? 'tu profesor'}
                    </h3>
                  </div>
                  <p className={styles.mutedText} style={{ marginTop: 'var(--s-3)' }}>
                    Tu opinión nos ayuda a mejorar cada sesión 1-a-1. ¿Cómo te has sentido en tus clases?
                  </p>
                </div>

                <div>
                  <Button variant="ghost" size="sm" onClick={openRateModal}>
                    <Star size={15} strokeWidth={2.1} />
                    <span>Dejar calificación</span>
                  </Button>
                </div>
              </Tile>
            )}
          </div>
        </div>
      )}
    </StudentAppShell>
  )
}
