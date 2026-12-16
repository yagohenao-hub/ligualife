import React from 'react'
import Head from 'next/head'
import Link from 'next/link'
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Clock,
  Crown,
  Flame,
  Info,
  RotateCcw,
  Target,
  Trophy,
  Volume2,
  Zap,
} from 'lucide-react'
import styles from '@/styles/StudentDashboard.module.css'
import { StudentAppShell } from '@/components/student/StudentAppShell'
import { getTierVisual } from '@/components/student/TopicStudyModals'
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

  return (
    <StudentAppShell activeNav="summary">
      <Head>
        <title>LinguaLife — Mi Resumen</title>
        <meta name="description" content="Resumen ejecutivo de tu progreso, próximas clases y práctica activa en LinguaLife." />
      </Head>

      {profile && (
        <>
          {/* === 1. Saludo Contextual (Sin repetir datos en widgets inferiores) === */}
          <header className={styles.pageHeader}>
            <div>
              <h1 className={styles.pageTitle}>Hola, {profile.name.split(' ')[0]}</h1>
              <div className={styles.contextMetaLine}>
                <span className={styles.metaPillStrong}>Ciclo {cycleNumber}</span>
                {profile.teacherName && (
                  <>
                    <span className={styles.metaDot}>•</span>
                    <span>Prof. {profile.teacherName}</span>
                  </>
                )}
                {(profile.recurrenceDay || profile.recurrenceTime) && (
                  <>
                    <span className={styles.metaDot}>•</span>
                    <span>
                      {formatRecurrenceDays(profile.recurrenceDay)}
                      {profile.recurrenceTime ? ` · ${profile.recurrenceTime}` : ''}
                    </span>
                  </>
                )}
              </div>
            </div>
          </header>

          {/* === 2. COCKPIT UNIFICADO (Progreso + Próxima Clase + Tokens en 1 sola placa) === */}
          <section className={styles.unifiedCockpitCard} aria-label="Resumen general de progreso y clases">
            <div className={styles.progressTopRow}>
              <div className={styles.cockpitStatusBadge}>
                <span className={styles.statusLiveDot} />
                <span>Progreso general</span>
              </div>

              {combinedPct >= 90 ? (
                <span className={styles.badgeGold} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Crown size={14} />
                  <span>Nivel Maestro Platino</span>
                </span>
              ) : combinedPct >= 50 ? (
                <span className={styles.badgeGold} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Trophy size={14} />
                  <span>Nivel Avanzado</span>
                </span>
              ) : (
                <span className={styles.badgeGold} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Zap size={14} />
                  <span>Ruta Activa</span>
                </span>
              )}
            </div>

            {/* Piso Superior: Porcentaje Protagonista + Barra Animada + Desglose Visible */}
            <div className={styles.cockpitHeroBarRow}>
              <div className={styles.cockpitPctInline}>
                {combinedPct}
                <span className={styles.cockpitPctSignInline}>%</span>
              </div>

              <div className={styles.cockpitBarCol}>
                <div className={styles.progressTrackStatic}>
                  <div className={styles.progressFillThick} style={{ width: `${combinedPct}%` }} />
                </div>
                <div className={styles.cockpitMetricsStrip}>
                  <span className={styles.cockpitMetricItem}>
                    <BookOpen size={14} color="var(--accent-primary)" />
                    <strong>{completedCount}/{courseTotal}</strong> clases vistas (60%)
                  </span>
                  <span className={styles.cockpitMetricItem}>
                    <Crown size={14} color="var(--accent-emerald)" />
                    <strong>{diamondOrPlatinumCount}/{courseTotal}</strong> en Diamond+ (40%)
                  </span>
                </div>
              </div>
            </div>

            {/* Piso Inferior Integrado: Próxima Clase + Tokens de Reposición */}
            <div className={styles.cockpitLowerDeck}>
              {/* Próxima Clase */}
              <div className={styles.deckSection}>
                <div className={styles.deckHeaderRow}>
                  <span className={styles.deckLabel}>
                    <Calendar size={14} color="var(--accent-primary)" />
                    <span>Próxima Clase</span>
                  </span>
                  {nextBadge && (
                    <span
                      className={`${styles.urgencyBadge} ${
                        nextBadge.variant === 'today'
                          ? styles.urgencyToday
                          : nextBadge.variant === 'tomorrow'
                            ? styles.urgencyTomorrow
                            : nextBadge.variant === 'holiday'
                              ? styles.urgencyHoliday
                              : styles.urgencyScheduled
                      }`}
                    >
                      {nextBadge.label}
                    </span>
                  )}
                </div>

                {loading && <div className="spinner" />}

                {!loading && !nextSession && (
                  <p className={styles.empty} style={{ margin: 0 }}>
                    No tienes clases programadas próximamente.
                    {profile.classesRemaining ? ` (${profile.classesRemaining} en paquete)` : ''}
                  </p>
                )}

                {!loading && nextSession && (() => {
                  const isSkipped = Boolean(nextSession.isHoliday && nextSession.status === 'Canceled')
                  return (
                    <div className={styles.nextClassBody}>
                      <div style={{ minWidth: 0 }}>
                        <div className={styles.nextClassDate}>{formatCompactSessionDate(nextSession.date)}</div>
                        {nextSession.topicName && (
                          <div className={styles.nextClassTopic}>{nextSession.topicName}</div>
                        )}
                        {isSkipped && (
                          <div className={styles.nextClassTopic} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#f87171' }}>
                            <Clock size={13} />
                            <span>Día festivo · se reprogramará automáticamente</span>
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
                              Si reagendas, recibirás 1 token de reposición y el temario avanzará. Disponible hasta 24h antes.
                            </div>
                          </div>
                          <button
                            type="button"
                            className={styles.rescheduleBtn}
                            onClick={() => handleReschedule(nextSession)}
                            disabled={rescheduling === nextSession.id}
                            title="Reagendar esta clase"
                            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                          >
                            {rescheduling === nextSession.id ? '...' : <RotateCcw size={14} />}
                          </button>
                        </div>
                      )}
                    </div>
                  )
                })()}

                <Link href="/student/classes" className={styles.deckLinkInline}>
                  <span>
                    {upcoming.length > 1 ? `Ver agenda completa (${upcoming.length})` : 'Gestionar clases y horario'}
                  </span>
                  <ArrowRight size={13} />
                </Link>
              </div>

              {/* Tokens de Reposición */}
              <div className={styles.deckSection}>
                <div className={styles.deckHeaderRow}>
                  <span className={styles.deckLabel}>
                    <Award size={14} color="var(--accent-amber)" />
                    <span>Tokens de Reposición</span>
                  </span>
                </div>

                <div className={styles.tokenDeckRow}>
                  <div className={styles.tokenInlineValue}>
                    <span className={styles.tokenInlineNum}>{profile.tokens}</span>
                    <span className={styles.tokenInlineLabel}>
                      {profile.tokens === 1 ? 'disponible' : 'disponibles'}
                    </span>
                  </div>

                  {profile.tokens > 0 && (
                    <button type="button" className={styles.tokenCompactCta} onClick={openTokenModal}>
                      <span>Agendar extra</span>
                      <ArrowRight size={14} />
                    </button>
                  )}
                </div>

                {profile.tokens === 0 && (
                  <p className={styles.empty} style={{ margin: 0, fontSize: '0.78rem' }}>
                    Cuando reagendes una clase con anticipación, tu token aparecerá aquí.
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* === 3. ACCESOS RÁPIDOS POR ÍCONO — SOLO DESKTOP (>= 900px, oculto en móvil) === */}
          <section className={styles.desktopQuickActionsSection} aria-label="Accesos rápidos de escritorio">
            <div className={styles.desktopQuickActionsGrid}>
              <Link href="/student/classes" className={styles.quickIconTile}>
                <span className={`${styles.quickIconSquircle} ${styles.quickIconClasses}`}>
                  <Calendar size={22} />
                </span>
                <div className={styles.quickIconText}>
                  <span className={styles.quickIconTitle}>Clases</span>
                  <span className={styles.quickIconMeta}>
                    {upcoming.length > 0 ? `${upcoming.length} en agenda` : 'Agenda y horario'}
                  </span>
                </div>
                <ArrowRight size={17} className={styles.quickIconArrow} />
              </Link>

              <Link href="/student/vocabulary" className={styles.quickIconTile}>
                <span className={`${styles.quickIconSquircle} ${styles.quickIconVocab}`}>
                  <Target size={22} />
                </span>
                <div className={styles.quickIconText}>
                  <span className={styles.quickIconTitle}>Vocabulario</span>
                  <span className={styles.quickIconMeta}>6 bancos · CEFR A1–C2</span>
                </div>
                <ArrowRight size={17} className={styles.quickIconArrow} />
              </Link>
            </div>
          </section>

          {/* === 4. CONTINÚA PRACTICANDO (Último tema visto + acceso al temario completo) === */}
          <section className={styles.topicsCard} aria-label="Continúa practicando">
            <div className={styles.topicsHeaderWrap} style={{ marginBottom: '1rem', paddingBottom: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <BookOpen size={17} color="var(--accent-primary)" />
                <h2 className={styles.sectionTitle} style={{ margin: 0 }}>
                  Continúa practicando
                </h2>
              </div>

              <Link href="/student/topics" className={styles.viewAllTopicsLink}>
                <span>{completedCount > 0 ? `Ver todos (${completedCount} temas)` : 'Ir al temario'}</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            {loading && <div className="spinner" />}

            {!loading && latestTopics.length === 0 && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                <p className={styles.empty} style={{ margin: 0 }}>
                  Aún no has completado ningún tema. Mientras llega tu primera clase, puedes entrenar en el Hub de Vocabulario.
                </p>
                <Link href="/student/vocabulary" className={styles.viewAllTopicsLink}>
                  <span>Explorar Vocabulario</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            )}

            {!loading && latestTopics.length > 0 && (
              <div className={styles.topicsList} style={{ marginTop: 0 }}>
                {latestTopics.map((s) => {
                  const order = s.topicOrder ?? 0
                  const currentTier = masteryMap[order]?.tier ?? 0
                  const tierCfg = getTierVisual(currentTier)
                  const cleanTitle = getCleanTopicTitle(s)

                  return (
                    <div
                      key={s.id}
                      className={`${styles.topicRowCapsule} ${tierCfg.class}`}
                      style={{ borderColor: tierCfg.color }}
                    >
                      <div className={styles.topicRowInfo}>
                        <span className={styles.tierBadge}>{tierCfg.icon}</span>
                        <span
                          className={styles.topicNum}
                          style={{ borderColor: `${tierCfg.color}77`, color: tierCfg.color }}
                        >
                          {s.topicOrder ? String(s.topicOrder).padStart(2, '0') : '–'}
                        </span>
                        <span className={styles.topicName}>
                          {s.topicOrder ? getFriendlyTopicName(s.topicOrder, s.topicName) : s.topicName ?? 'Clase completada'}
                        </span>
                      </div>

                      <div className={styles.topicRowActions}>
                        <button
                          type="button"
                          className={`${styles.topicActionBtn} ${styles.btnResumen}`}
                          onClick={() => openTopicModal(s, true, 'resumen')}
                          title="Ver diapositiva y resumen del concepto esencial"
                        >
                          <BookOpen size={14} />
                          <span>Resumen</span>
                        </button>

                        <button
                          type="button"
                          className={`${styles.topicActionBtn} ${styles.btnAi}`}
                          onClick={() => openPractice(s)}
                          title="Sesión de repaso mental con 15 ejercicios"
                        >
                          <Zap size={14} />
                          <span>Repaso</span>
                        </button>

                        <button
                          type="button"
                          className={`${styles.topicActionBtn} ${styles.btnTrivia}`}
                          onClick={() => openTrivia(order || 1, cleanTitle)}
                          title="Entrenar con la Trivia Infinita de este tema"
                        >
                          <Flame size={14} color="#fde047" />
                          <span>Trivia</span>
                        </button>

                        <button
                          type="button"
                          className={`${styles.topicActionBtn} ${styles.btnReading}`}
                          onClick={() => openShortReading(order || 1, cleanTitle)}
                          title="Escuchar y leer micro-lectura pedagógica con audio"
                        >
                          <Volume2 size={14} />
                          <span>Short Reading</span>
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </section>
        </>
      )}
    </StudentAppShell>
  )
}
