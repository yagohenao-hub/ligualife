import React from 'react'
import {
  AlertCircle,
  ArrowLeft,
  Award,
  BookOpen,
  Check,
  CircleDot,
  Clock,
  Crown,
  Gem,
  Layers,
  Shield,
  Sparkles,
  Target,
  Trophy,
  X,
  Zap,
} from 'lucide-react'
import styles from '@/styles/StudentDashboard.module.css'
import { useStudentPortal } from '@/context/StudentPortalContext'
import { InfiniteTriviaModal } from '@/components/InfiniteTriviaModal'
import { ShortReadingModal } from '@/components/ShortReadingModal'
import { getTopicSummary } from '@/lib/curriculum-summary'
import { getMixedPracticeItems } from '@/lib/student-portal-helpers'

function getLegoBlockClass(blkText: string) {
  const lower = blkText.toLowerCase()
  if (blkText.includes('🟡') || lower.includes('persona') || lower.includes('sujeto') || lower.includes('protagonista')) {
    return `${styles.legoBlock} ${styles.legoBlockYellow}`
  }
  if (blkText.includes('🔵') || lower.includes('tiempo') || lower.includes('modal') || lower.includes('did') || lower.includes('do')) {
    return `${styles.legoBlock} ${styles.legoBlockBlue}`
  }
  if (blkText.includes('🔴') || lower.includes('acción') || lower.includes('verbo')) {
    return `${styles.legoBlock} ${styles.legoBlockRed}`
  }
  return styles.legoBlock
}

function renderPromptWithBlank(prompt: string) {
  if (!prompt.includes('[___]')) {
    return <span>{prompt}</span>
  }
  const parts = prompt.split('[___]')
  return (
    <span>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && (
            <span className={styles.blankSlotBadge} title="Espacio para responder en tu mente">
              ( ... )
            </span>
          )}
        </span>
      ))}
    </span>
  )
}

export function getTierVisual(tier: number) {
  switch (tier) {
    case 1:
      return { name: 'Bronze', icon: <Award size={13} color="#ea580c" />, class: styles.tier1, desc: 'Streak 5+', color: '#ea580c' }
    case 2:
      return { name: 'Silver', icon: <Shield size={13} color="#94A3B8" />, class: styles.tier2, desc: 'Streak 10+', color: '#94a3b8' }
    case 3:
      return { name: 'Gold', icon: <Trophy size={13} color="#FBBF24" />, class: styles.tier3, desc: 'Streak 15+', color: '#f59e0b' }
    case 4:
      return { name: 'Diamond', icon: <Gem size={13} color="#38BDF8" />, class: styles.tier4, desc: 'Streak 20+', color: '#38bdf8' }
    case 5:
    case 6:
      return { name: 'Platinum', icon: <Crown size={13} color="#34D399" />, class: styles.tier5, desc: 'Streak 25+', color: '#10b981' }
    case 0:
    default:
      return { name: 'Unranked', icon: <CircleDot size={13} color="#64748B" />, class: styles.tier0, desc: 'Sin rango', color: '#475569' }
  }
}

export function TopicStudyModals() {
  const {
    profile,
    masteryMap,
    setMasteryMap,
    selectedTopic,
    topicModalTab,
    setTopicModalTab,
    practiceDoc,
    practiceLoading,
    revealedSolutions,
    setRevealedSolutions,
    practiceLimitNotice,
    showTriviaModal,
    activeTriviaTopic,
    activeReadingTopic,
    closeTopicModal,
    generatePractice,
    closeTrivia,
    closeShortReading,
  } = useStudentPortal()

  return (
    <>
      {/* === Modal de Repaso: Diapositiva Única de Concepto Esencial & Repaso Activo === */}
      {selectedTopic && (() => {
        const order = selectedTopic.topicOrder ?? 0
        const currentTier = masteryMap[order]?.tier ?? 0
        const tierCfg = getTierVisual(currentTier)
        const summary = getTopicSummary(order, selectedTopic.topicName, selectedTopic.cachedSlides)
        const cleanTitle = (selectedTopic.topicName || summary.title).replace(/\s*\([^)]*\)/g, '').trim()

        return (
          <div className={styles.modalOverlay} onClick={closeTopicModal} role="dialog" aria-modal="true">
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
              {/* Top Navigation Bar */}
              <div className={styles.modalNavHeader}>
                <button
                  type="button"
                  className={styles.modalBackBtn}
                  onClick={closeTopicModal}
                  aria-label="Volver al temario"
                >
                  <ArrowLeft size={18} />
                  <span>Volver</span>
                </button>

                <div className={styles.modalTitleWrap}>
                  <span className={styles.tierBadge} style={{ borderColor: tierCfg.color, color: tierCfg.color }}>
                    {tierCfg.icon}
                  </span>
                  <div className={styles.modalTitleText}>
                    <span className={styles.modalTopicOrder}>Tema #{order}</span>
                    <span className={styles.modalCleanTitle}>{cleanTitle}</span>
                  </div>
                </div>

                <button
                  type="button"
                  className={styles.modalCloseBtn}
                  onClick={closeTopicModal}
                  aria-label="Cerrar ventana"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Tab Selector: Ficha de Resumen vs Repaso */}
              <div className={styles.modalTabBar}>
                <button
                  type="button"
                  className={`${styles.modalTabBtn} ${topicModalTab === 'resumen' ? styles.modalTabActive : ''}`}
                  onClick={() => setTopicModalTab('resumen')}
                >
                  <BookOpen size={16} />
                  <span>Ficha de Resumen</span>
                </button>

                <button
                  type="button"
                  className={`${styles.modalTabBtn} ${topicModalTab === 'ia' ? styles.modalTabActive : ''}`}
                  onClick={() => {
                    setTopicModalTab('ia')
                    if (!practiceDoc && !practiceLoading) {
                      generatePractice(selectedTopic)
                    }
                  }}
                >
                  <Zap size={16} />
                  <span>Repaso</span>
                </button>
              </div>

              <div className={styles.slidesContainer}>
                {practiceLimitNotice && (
                  <div className={styles.limitNoticeBanner}>
                    <Clock size={16} />
                    <span>{practiceLimitNotice}</span>
                  </div>
                )}

                {/* VISTA 1: REPASO (15 RETOS MEZCLADOS) */}
                {topicModalTab === 'ia' && (
                  <div>
                    {practiceLoading && (
                      <div className={styles.aiLoadingState}>
                        <div className={styles.aiSpinner} />
                        <div className={styles.aiLoadingTitle}>Generando tu Sesión de Repaso...</div>
                        <div className={styles.aiLoadingSub}>
                          Estructurando 15 retos mezclados: Fill the Pattern, Spot the Trap y Reverse Sprint para <b>{cleanTitle}</b>.
                        </div>
                      </div>
                    )}

                    {!practiceLoading && practiceDoc && practiceDoc.activities && (() => {
                      const mixedItems = getMixedPracticeItems(practiceDoc.activities)
                      return (
                        <div className={styles.practiceDoc}>
                          <div className={styles.mentalGymBanner}>
                            <div className={styles.mentalGymHeader}>
                              <Sparkles size={18} color="#c084fc" />
                              <span className={styles.mentalGymTitle}>Gimnasio Mental de Repaso</span>
                            </div>
                            <p className={styles.mentalGymDesc}>
                              <strong>Sin escribir:</strong> Lee cada reto y responde mentalmente en menos de <strong>3 segundos</strong>. Luego pulsa <em>&quot;Ver Solución&quot;</em> para comprobar tu agilidad y reflejo inmediato.
                            </p>
                          </div>

                          <div className={styles.practiceDocHeader}>
                            <div className={styles.docTitleRow}>
                              <Target size={20} color="var(--accent-primary)" />
                              <div>
                                <div className={styles.docTitle}>
                                  {practiceDoc.documentTitle || `Sesión de Repaso: ${cleanTitle}`}
                                </div>
                                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                                  15 retos rápidos mezclados para consolidar agilidad y reflejos automáticos
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className={styles.itemsList}>
                            {mixedItems.map((item, idx) => {
                              const itemKey = item.itemKey
                              const isRevealed = revealedSolutions[itemKey]
                              return (
                                <div key={itemKey} className={styles.itemRow}>
                                  <div className={styles.itemMetaRow}>
                                    <span className={styles.itemNum}>#{idx + 1}</span>
                                    <span
                                      className={`${styles.mixedCategoryBadge} ${
                                        item.category === 'pattern'
                                          ? styles.badgePattern
                                          : item.category === 'trap'
                                            ? styles.badgeTrap
                                            : styles.badgeSprint
                                      }`}
                                    >
                                      {item.category === 'pattern' && <Layers size={12} />}
                                      {item.category === 'trap' && <AlertCircle size={12} />}
                                      {item.category === 'sprint' && <Zap size={12} />}
                                      <span>{item.categoryLabel}</span>
                                    </span>
                                  </div>

                                  <div className={styles.itemPromptRow}>
                                    <span className={styles.itemPromptText}>{renderPromptWithBlank(item.prompt)}</span>
                                  </div>

                                  {item.hint && (
                                    <div className={styles.itemHint}>
                                      <Sparkles size={13} color="var(--accent-amber)" />
                                      <span>Pista: {item.hint}</span>
                                    </div>
                                  )}

                                  <div className={styles.itemActionRow}>
                                    <button
                                      type="button"
                                      className={styles.solutionToggleBtn}
                                      onClick={() =>
                                        setRevealedSolutions((prev) => ({ ...prev, [itemKey]: !prev[itemKey] }))
                                      }
                                    >
                                      {isRevealed ? 'Ocultar Solución' : 'Ver Solución & Explicación'}
                                    </button>
                                  </div>

                                  {isRevealed && (
                                    <div className={styles.solutionRevealBox}>
                                      <div className={styles.solutionCorrect}>
                                        <Check size={16} />
                                        <span>{item.solution}</span>
                                      </div>
                                      <div className={styles.solutionWhy}>{item.explanation}</div>
                                    </div>
                                  )}
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      )
                    })()}

                    {!practiceLoading && !practiceDoc && (
                      <div className={styles.emptyPracticeCard}>
                        <Zap size={34} color="#a855f7" />
                        <h3>Sesión de Repaso Activo</h3>
                        <p>
                          Genera 15 retos rápidos mezclados con pistas y explicaciones para fijar <b>{cleanTitle}</b> en tu memoria.
                        </p>
                        <button
                          type="button"
                          className={styles.ctaPracticeBtn}
                          onClick={() => generatePractice(selectedTopic)}
                        >
                          <Sparkles size={16} />
                          <span>Iniciar Repaso (15 Retos)</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* VISTA 2: FICHA ESENCIAL DE REPASO */}
                {topicModalTab === 'resumen' && (
                  <div>
                    <div className={styles.summarySlideCard}>
                      <div className={styles.summarySlideHeader}>
                        <span className={styles.summaryHeaderTitle}>Ficha Esencial de Repaso</span>
                      </div>

                      <div className={styles.summaryGrid}>
                        <div className={styles.summaryBlock}>
                          <div className={styles.summaryBlockTitle}>
                            <Target size={18} color="#38bdf8" />
                            <span>1. ¿De qué se trata el tema?</span>
                          </div>
                          <p className={styles.summaryBlockDesc}>{summary.concept}</p>
                        </div>

                        <div className={styles.summaryBlock}>
                          <div className={styles.summaryBlockTitle}>
                            <Sparkles size={18} color="#10b981" />
                            <span>2. La Forma Correcta de Hacerlo</span>
                          </div>
                          {summary.structureBlocks.some((b) => b.includes('🟡') || b.includes('🔵') || b.includes('🔴')) && (
                            <div className={styles.tricolorPedagogyBadge}>
                              <span>🇨🇴</span>
                              <span>
                                <strong>Bandera de Colombia:</strong> Persona 🟡 + Palabra de Tiempo 🔵 + Acción 🔴
                              </span>
                            </div>
                          )}
                          <div className={styles.legoBlocksRow}>
                            {summary.structureBlocks.map((blk, i) => (
                              <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                                <span className={getLegoBlockClass(blk)}>{blk}</span>
                                {i < summary.structureBlocks.length - 1 && (
                                  <span className={styles.legoPlus}>+</span>
                                )}
                              </span>
                            ))}
                          </div>
                          <p className={styles.summaryBlockSub}>
                            {summary.correctMethod.includes('—')
                              ? summary.correctMethod.split('—').slice(1).join('—').trim()
                              : summary.correctMethod}
                          </p>
                        </div>

                        <div className={styles.summaryBlock}>
                          <div className={styles.summaryBlockTitle}>
                            <BookOpen size={18} color="#a855f7" />
                            <span>3. Ejemplos en Acción</span>
                          </div>
                          <div className={styles.examplesList}>
                            {summary.examples.map((ex, i) => (
                              <div key={i} className={styles.exampleItem}>
                                <div className={styles.exampleEn}>&quot;{ex.en}&quot;</div>
                                <div className={styles.exampleEs}>→ {ex.es}</div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className={styles.summaryBlock}>
                          <div className={styles.summaryBlockTitle}>
                            <AlertCircle size={18} color="#f59e0b" />
                            <span>4. Errores Comunes a Evitar</span>
                          </div>
                          <div className={styles.mistakeCompareBox}>
                            <div className={styles.mistakeWrong}>
                              <span className={styles.mistakeLabelWrong}>❌ Evita:</span>
                              <span className={styles.mistakeText}>&quot;{summary.commonMistake.wrong}&quot;</span>
                            </div>
                            <div className={styles.mistakeRight}>
                              <span className={styles.mistakeLabelRight}>✅ Lo correcto:</span>
                              <span className={styles.mistakeText}>&quot;{summary.commonMistake.correct}&quot;</span>
                            </div>
                          </div>
                          <p className={styles.summaryBlockSub} style={{ marginTop: '0.65rem' }}>
                            {summary.commonMistake.explanation}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className={styles.resumenBottomCta}>
                      <div>
                        <div className={styles.ctaTitle}>¿Listo para practicar este tema?</div>
                        <div className={styles.ctaSubtitle}>
                          Pon a prueba tus reflejos con 15 ejercicios interactivos y soluciones explicadas.
                        </div>
                      </div>
                      <button
                        type="button"
                        className={styles.ctaPracticeBtn}
                        onClick={() => {
                          setTopicModalTab('ia')
                          if (!practiceDoc && !practiceLoading) {
                            generatePractice(selectedTopic)
                          }
                        }}
                      >
                        <Zap size={16} />
                        <span>Ir a Repaso (15 Retos) →</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )
      })()}

      {/* === Modal Interactivo: Juego de Trivia Infinita === */}
      {showTriviaModal && activeTriviaTopic && (() => {
        const triviaMeta = getTopicSummary(activeTriviaTopic.order, activeTriviaTopic.name)
        return (
          <InfiniteTriviaModal
            isOpen={showTriviaModal}
            onClose={closeTrivia}
            topicOrder={activeTriviaTopic.order}
            topicName={activeTriviaTopic.name}
            ldsFormula={triviaMeta.correctMethod}
            commonMistake={triviaMeta.commonMistake?.explanation}
            grammarFocus={triviaMeta.concept}
            studentProfile={profile}
            onMasteryUpgrade={(updatedMap) => {
              setMasteryMap(updatedMap)
            }}
          />
        )
      })()}

      {/* === Modal Interactivo: Short Reading con Audio TTS & IA === */}
      {activeReadingTopic && (
        <ShortReadingModal
          topicOrder={activeReadingTopic.order}
          topicName={activeReadingTopic.name}
          level={getTopicSummary(activeReadingTopic.order, activeReadingTopic.name).level}
          studentName={profile?.name}
          onClose={closeShortReading}
        />
      )}
    </>
  )
}
