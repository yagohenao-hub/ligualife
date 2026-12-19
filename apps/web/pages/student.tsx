import React from 'react'
import Head from 'next/head'
import Link from 'next/link'
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Crown,
  Flame,
  RotateCcw,
  Target,
  Ticket,
  Trophy,
  Volume2,
  Zap,
} from 'lucide-react'
import styles from '@/styles/StudentSummary.module.css'
import { StudentAppShell } from '@/components/student/StudentAppShell'
import { getTierVisual } from '@/components/student/TopicStudyModals'
import {
  Badge,
  Button,
  EmptyState,
  ProgressBar,
  Skeleton,
  Tile,
  getButtonClassName,
} from '@/components/ui'
import { useStudentPortal } from '@/context/StudentPortalContext'
import { getFriendlyTopicName } from '@/lib/friendly-topics'
import {
  computeStudentProgress,
  formatCompactSessionDate,
  formatRecurrenceDays,
  getCleanTopicTitle,
  getNextClassBadge,
  getPriorityTopics,
} from '@/lib/student-portal-helpers'

export default function StudentSummaryPage() {
  const {
    profile,
    upcoming,
    completed,
    courseTotal,
    masteryMap,
    loading,
    rescheduling,
    handleReschedule,
    openTokenModal,
    openTopicModal,
    openPractice,
    openTrivia,
    openShortReading,
  } = useStudentPortal()

  const { completedCount, diamondOrPlatinumCount, combinedPct } = computeStudentProgress(
    completed,
    masteryMap,
    courseTotal
  )

  const cycleNumber = Math.floor(completedCount / 8) + 1
  const nextSession = upcoming[0] ?? null
  const nextBadge = nextSession ? getNextClassBadge(nextSession) : null
  const latestTopics = getPriorityTopics(completed, masteryMap, 1)

  const urgencyVariant =
    nextBadge?.variant === 'today'
      ? 'warn'
      : nextBadge?.variant === 'holiday'
        ? 'err'
        : nextBadge?.variant === 'tomorrow'
          ? 'guide'
          : 'neutral'

  const levelBadge =
    combinedPct >= 90
      ? { label: 'Nivel Maestro Platino', variant: 'ok' as const, icon: <Crown size={14} strokeWidth={2.1} /> }
      : combinedPct >= 50
        ? { label: 'Nivel Avanzado', variant: 'guide' as const, icon: <Trophy size={14} strokeWidth={2.1} /> }
        : { label: 'Ruta Activa', variant: 'warn' as const, icon: <Zap size={14} strokeWidth={2.1} /> }

  return (
    <StudentAppShell activeNav="summary">
      <Head>
        <title>LinguaLife — Mi Resumen</title>
        <meta
          name="description"
          content="Resumen ejecutivo de tu progreso, próximas clases y práctica activa en LinguaLife."
        />
      </Head>

      {profile && (
        <div className={styles.stack}>
          {/* 1. Saludo y contexto */}
          <header className={styles.pageHeader}>
            <div>
              <h1 className={styles.pageTitle}>Hola, {profile.name.split(' ')[0]}</h1>
              <div className={styles.contextMeta}>
                {profile.teacherName && <span>Prof. {profile.teacherName}</span>}
                {profile.teacherName && (profile.recurrenceDay || profile.recurrenceTime) && (
                  <span className={styles.metaDot} aria-hidden="true">·</span>
                )}
                {(profile.recurrenceDay || profile.recurrenceTime) && (
                  <span>
                    {formatRecurrenceDays(profile.recurrenceDay)}
                    {profile.recurrenceTime ? ` · ${profile.recurrenceTime}` : ''}
                  </span>
                )}
              </div>
            </div>

            <div className={styles.headerBadges}>
              <Badge variant="ai">Ciclo {cycleNumber}</Badge>
              <Badge variant={levelBadge.variant} icon={levelBadge.icon}>
                {levelBadge.label}
              </Badge>
            </div>
          </header>

          {/* 2. Grid principal 2 columnas (Desktop) / 1 columna (Mobile) */}
          <div className={styles.mainGrid}>
            {/* Columna izquierda: Próxima Clase (featured) + Progreso */}
            <div className={styles.col}>
              <Tile as="section" featured aria-label="Tu próxima clase 1-a-1">
                <div className={styles.cardTopRow}>
                  <span className={styles.kickerGuide}>
                    <Calendar size={15} strokeWidth={2.1} />
                    <span>Tu próxima clase 1-a-1</span>
                  </span>
                  {nextBadge && <Badge variant={urgencyVariant}>{nextBadge.label}</Badge>}
                </div>

                {loading && (
                  <div className={styles.skeletonStack}>
                    <Skeleton height={24} width="65%" radius="sm" />
                    <Skeleton height={16} width="85%" radius="sm" />
                    <Skeleton height={40} width="55%" radius="md" />
                  </div>
                )}

                {!loading && !nextSession && (
                  <EmptyState
                    icon={<Calendar size={24} strokeWidth={2.1} />}
                    title="Aún no tienes clases programadas"
                    description={
                      profile.classesRemaining
                        ? `Tienes ${profile.classesRemaining} clases en tu paquete listas para agendar.`
                        : 'Elige tu horario disponible en la sección de clases.'
                    }
                    action={
                      <Link href="/student/classes" className={getButtonClassName('primary', 'sm')}>
                        <span>Gestionar horario</span>
                        <ArrowRight size={15} strokeWidth={2.1} />
                      </Link>
                    }
                  />
                )}

                {!loading && nextSession && (() => {
                  const isSkipped = Boolean(nextSession.isHoliday && nextSession.status === 'Canceled')
                  return (
                    <>
                      <h2 className={styles.nextDate}>{formatCompactSessionDate(nextSession.date)}</h2>
                      {nextSession.topicName && (
                        <p className={styles.nextTopic}>{nextSession.topicName}</p>
                      )}
                      {isSkipped && (
                        <div className={styles.holidayNote}>
                          <Clock size={15} strokeWidth={2.1} />
                          <span>Día festivo · se reprogramará automáticamente</span>
                        </div>
                      )}

                      <div className={styles.actionRow}>
                        <Link href="/student/classes" className={getButtonClassName('primary', 'sm')}>
                          <span>
                            {upcoming.length > 1
                              ? `Ver agenda (${upcoming.length})`
                              : 'Ver detalle de clase'}
                          </span>
                          <ArrowRight size={15} strokeWidth={2.1} />
                        </Link>

                        {!isSkipped && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleReschedule(nextSession)}
                            disabled={rescheduling === nextSession.id}
                          >
                            <RotateCcw size={15} strokeWidth={2.1} />
                            <span>{rescheduling === nextSession.id ? 'Reagendando...' : 'Reagendar'}</span>
                          </Button>
                        )}
                      </div>

                      {!isSkipped && (
                        <p className={styles.policyHint}>
                          Si avisas con más de 24 horas de anticipación recibes 1 token de reposición.
                        </p>
                      )}
                    </>
                  )
                })()}
              </Tile>

              <Tile as="section" aria-label="Progreso del curso">
                <ProgressBar
                  value={combinedPct}
                  max={100}
                  tone="ai"
                  label="Progreso general del programa"
                  valueLabel={`${combinedPct}%`}
                />
                <div className={styles.metricsStrip}>
                  <span className={styles.metricItem}>
                    <BookOpen size={15} strokeWidth={2.1} color="var(--guide-ink)" />
                    <span className={styles.metricNum}>
                      {completedCount}/{courseTotal}
                    </span>
                    <span>clases vistas</span>
                  </span>
                  <span className={styles.metricItem}>
                    <Crown size={15} strokeWidth={2.1} color="var(--feedback-success-ink)" />
                    <span className={styles.metricNum}>
                      {diamondOrPlatinumCount}/{courseTotal}
                    </span>
                    <span>en Diamond+</span>
                  </span>
                </div>
              </Tile>
            </div>

            {/* Columna derecha: Tokens + Accesos rápidos (solo desktop) */}
            <div className={styles.col}>
              <Tile as="section" aria-label="Tokens de reposición">
                <div className={styles.cardTopRow}>
                  <span className={styles.kickerNeutral}>
                    <Ticket size={15} strokeWidth={2.1} />
                    <span>Tokens de reposición</span>
                  </span>
                  {profile.tokens > 0 && (
                    <Badge variant="ok">Activos</Badge>
                  )}
                </div>

                <div className={styles.tokenRow}>
                  <div className={styles.tokenValueWrap}>
                    <span className={styles.tokenNum}>{profile.tokens}</span>
                    <span className={styles.tokenLabel}>
                      {profile.tokens === 1 ? 'disponible' : 'disponibles'}
                    </span>
                  </div>

                  {profile.tokens > 0 && (
                    <Button variant="ghost" size="sm" onClick={openTokenModal}>
                      <span>Canjear token</span>
                      <ArrowRight size={15} strokeWidth={2.1} />
                    </Button>
                  )}
                </div>

                <p className={styles.tokenDesc}>
                  {profile.tokens > 0
                    ? 'Úsalos para agendar una sesión extra en un horario disponible de tu profesor.'
                    : 'Cuando reagendes una clase con más de 24 horas de aviso, tu token aparecerá aquí.'}
                </p>
              </Tile>

              <div className={styles.desktopQuickGrid} aria-label="Accesos rápidos de escritorio">
                <Link href="/student/classes" className={styles.quickTileLink}>
                  <span className={`${styles.quickIconBox} ${styles.quickIconGuide}`}>
                    <Calendar size={20} strokeWidth={2.1} />
                  </span>
                  <div>
                    <span className={styles.quickTitle}>Clases</span>
                    <span className={styles.quickMeta}>
                      {upcoming.length > 0 ? `${upcoming.length} en agenda` : 'Agenda y horario'}
                    </span>
                  </div>
                </Link>

                <Link href="/student/vocabulary" className={styles.quickTileLink}>
                  <span className={`${styles.quickIconBox} ${styles.quickIconAi}`}>
                    <Target size={20} strokeWidth={2.1} />
                  </span>
                  <div>
                    <span className={styles.quickTitle}>Vocabulario</span>
                    <span className={styles.quickMeta}>6 bancos · CEFR A1–C2</span>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* 3. Continúa practicando */}
          <Tile as="section" aria-label="Continúa practicando">
            <div className={styles.sectionHeader}>
              <div className={styles.sectionTitleWrap}>
                <BookOpen size={18} strokeWidth={2.1} />
                <h2 className={styles.sectionTitle}>Continúa practicando</h2>
              </div>

              <Link href="/student/topics" className={styles.viewAllLink}>
                <span>
                  {completedCount > 0 ? `Ver todos (${completedCount} temas)` : 'Ir al temario'}
                </span>
                <ArrowRight size={15} strokeWidth={2.1} />
              </Link>
            </div>

            {loading && (
              <div className={styles.skeletonStack}>
                <Skeleton height={64} radius="md" />
              </div>
            )}

            {!loading && latestTopics.length === 0 && (
              <EmptyState
                icon={<Target size={24} strokeWidth={2.1} />}
                title="Aún no has completado tu primer tema"
                description="Mientras llega tu primera clase 1-a-1, puedes entrenar en el gimnasio de vocabulario."
                action={
                  <Link href="/student/vocabulary" className={getButtonClassName('cyan', 'sm')}>
                    <span>Explorar Vocabulario</span>
                    <ArrowRight size={15} strokeWidth={2.1} />
                  </Link>
                }
              />
            )}

            {!loading && latestTopics.length > 0 && (
              <div className={styles.skeletonStack}>
                {latestTopics.map((s) => {
                  const order = s.topicOrder ?? 0
                  const currentTier = masteryMap[order]?.tier ?? 0
                  const tierCfg = getTierVisual(currentTier)
                  const cleanTitle = getCleanTopicTitle(s)

                  return (
                    <div key={s.id} className={styles.topicRow}>
                      <div className={styles.topicInfo}>
                        <span className={styles.topicNum}>
                          {s.topicOrder ? String(s.topicOrder).padStart(2, '0') : '–'}
                        </span>
                        <div>
                          <div className={styles.topicName}>
                            {s.topicOrder
                              ? getFriendlyTopicName(s.topicOrder, s.topicName)
                              : s.topicName ?? 'Clase completada'}
                          </div>
                        </div>
                        <Badge variant="neutral" icon={tierCfg.icon}>
                          {tierCfg.name}
                        </Badge>
                      </div>

                      <div className={styles.topicActions}>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openTopicModal(s, true, 'resumen')}
                        >
                          <BookOpen size={15} strokeWidth={2.1} />
                          <span>Resumen</span>
                        </Button>

                        <Button
                          variant="soft"
                          size="sm"
                          onClick={() => openPractice(s)}
                        >
                          <Zap size={15} strokeWidth={2.1} />
                          <span>Repaso</span>
                        </Button>

                        <Button
                          variant="soft"
                          size="sm"
                          onClick={() => openTrivia(order || 1, cleanTitle)}
                        >
                          <Flame size={15} strokeWidth={2.1} />
                          <span>Trivia</span>
                        </Button>

                        <Button
                          variant="soft"
                          size="sm"
                          onClick={() => openShortReading(order || 1, cleanTitle)}
                        >
                          <Volume2 size={15} strokeWidth={2.1} />
                          <span>Lectura</span>
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </Tile>
        </div>
      )}
    </StudentAppShell>
  )
}
