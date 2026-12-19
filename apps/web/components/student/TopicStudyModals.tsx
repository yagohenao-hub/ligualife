import React from 'react'
import {
  AlertCircle,
  ArrowRight,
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
  Zap,
} from 'lucide-react'
import styles from './TopicStudyModals.module.css'
import { Badge, Button, EmptyState, ModalDialog, Skeleton, Tabs } from '@/components/ui'
import { useStudentPortal } from '@/context/StudentPortalContext'
import { InfiniteTriviaModal } from '@/components/InfiniteTriviaModal'
import { ShortReadingModal } from '@/components/ShortReadingModal'
import { getTopicSummary } from '@/lib/curriculum-summary'
import { getMixedPracticeItems } from '@/lib/student-portal-helpers'

function getBlockClass(blkText: string) {
  const lower = blkText.toLowerCase()
  if (blkText.includes('🟡') || lower.includes('persona') || lower.includes('sujeto') || lower.includes('protagonista')) {
    return `${styles.blockChip} ${styles.blockProtagonist}`
  }
  if (blkText.includes('🔵') || lower.includes('tiempo') || lower.includes('modal') || lower.includes('did') || lower.includes('do')) {
    return `${styles.blockChip} ${styles.blockMoment}`
  }
  if (blkText.includes('🔴') || lower.includes('acción') || lower.includes('verbo')) {
    return `${styles.blockChip} ${styles.blockAction}`
  }
  return styles.blockChip
}

function cleanBlockLabel(blkText: string) {
  return blkText.replace(/[🟡🔵🔴]/g, '').trim()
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
            <span className={styles.blankSlot} title="Espacio para responder mentalmente">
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
      return { name: 'Bronze', icon: <Award size={14} strokeWidth={2.1} color="var(--feedback-warn-ink)" />, class: '', desc: 'Racha 5+', color: 'var(--feedback-warn-ink)' }
    case 2:
      return { name: 'Silver', icon: <Shield size={14} strokeWidth={2.1} color="var(--ink-2)" />, class: '', desc: 'Racha 10+', color: 'var(--ink-2)' }
    case 3:
      return { name: 'Gold', icon: <Trophy size={14} strokeWidth={2.1} color="var(--feedback-warn-ink)" />, class: '', desc: 'Racha 15+', color: 'var(--feedback-warn-ink)' }
    case 4:
      return { name: 'Diamond', icon: <Gem size={14} strokeWidth={2.1} color="var(--guide-ink)" />, class: '', desc: 'Racha 20+', color: 'var(--guide-ink)' }
    case 5:
    case 6:
      return { name: 'Platinum', icon: <Crown size={14} strokeWidth={2.1} color="var(--feedback-success-ink)" />, class: '', desc: 'Racha 25+', color: 'var(--feedback-success-ink)' }
    case 0:
    default:
      return { name: 'Sin rango', icon: <CircleDot size={14} strokeWidth={2.1} color="var(--ink-3)" />, class: '', desc: 'Sin rango', color: 'var(--ink-3)' }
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

  const order = selectedTopic?.topicOrder ?? 0
  const currentTier = masteryMap[order]?.tier ?? 0
  const tierCfg = getTierVisual(currentTier)
  const summary = selectedTopic
    ? getTopicSummary(order, selectedTopic.topicName, selectedTopic.cachedSlides)
    : null
  const cleanTitle = selectedTopic && summary
    ? (selectedTopic.topicName || summary.title).replace(/\s*\([^)]*\)/g, '').trim()
    : ''

  return (
    <>
      <ModalDialog
        open={Boolean(selectedTopic && summary)}
        onClose={closeTopicModal}
        title={cleanTitle}
        subtitle={`Tema #${order} · ${tierCfg.name}`}
        size="lg"
      >
        {selectedTopic && summary && (
          <div className={styles.stack}>
            <div className={styles.headerMeta}>
              <Tabs<'resumen' | 'ia'>
                ariaLabel="Modo de estudio del tema"
                value={topicModalTab}
                onChange={(val) => {
                  setTopicModalTab(val)
                  if (val === 'ia' && !practiceDoc && !practiceLoading) {
                    generatePractice(selectedTopic)
                  }
                }}
                items={[
                  { value: 'resumen', label: 'Ficha de Resumen', icon: <BookOpen size={15} strokeWidth={2.1} /> },
                  { value: 'ia', label: 'Repaso (15 retos)', icon: <Zap size={15} strokeWidth={2.1} /> },
                ]}
              />
              <Badge variant="neutral" icon={tierCfg.icon}>{tierCfg.name}</Badge>
            </div>

            {practiceLimitNotice && (
              <div className={styles.limitBanner} role="status">
                <Clock size={16} strokeWidth={2.1} />
                <span>{practiceLimitNotice}</span>
              </div>
            )}

            {/* VISTA 1: REPASO */}
            {topicModalTab === 'ia' && (
              <div className={styles.stack}>
                {practiceLoading && (
                  <div className={styles.sectionCard}>
                    <div className={styles.sectionTitle}>
                      <Sparkles size={17} strokeWidth={2.1} color="var(--ai-ink)" />
                      <span>Generando tu sesión de repaso...</span>
                    </div>
                    <Skeleton height={54} radius="md" />
                    <Skeleton height={54} radius="md" />
                    <Skeleton height={54} radius="md" />
                  </div>
                )}

                {!practiceLoading && practiceDoc?.activities && (() => {
                  const mixedItems = getMixedPracticeItems(practiceDoc.activities)
                  return (
                    <>
                      <div className={styles.sectionCard}>
                        <div className={styles.sectionTitle}>
                          <Sparkles size={17} strokeWidth={2.1} color="var(--ai-ink)" />
                          <span>Gimnasio Mental de Repaso</span>
                        </div>
                        <p className={styles.descText}>
                          Lee cada reto y responde mentalmente en menos de 3 segundos. Luego pulsa <strong>Ver solución</strong> para comprobar tu reflejo.
                        </p>
                      </div>

                      <div className={styles.itemsList}>
                        {mixedItems.map((item, idx) => {
                          const isRevealed = Boolean(revealedSolutions[item.itemKey])
                          const catVariant =
                            item.category === 'pattern'
                              ? 'guide'
                              : item.category === 'trap'
                                ? 'warn'
                                : 'ai'

                          return (
                            <div key={item.itemKey} className={styles.itemRow}>
                              <div className={styles.itemMeta}>
                                <span className={styles.itemNum}>#{idx + 1}</span>
                                <Badge variant={catVariant}>
                                  {item.category === 'pattern' && <Layers size={12} strokeWidth={2.1} />}
                                  {item.category === 'trap' && <AlertCircle size={12} strokeWidth={2.1} />}
                                  {item.category === 'sprint' && <Zap size={12} strokeWidth={2.1} />}
                                  <span>{item.categoryLabel}</span>
                                </Badge>
                              </div>

                              <div className={styles.promptText}>{renderPromptWithBlank(item.prompt)}</div>

                              {item.hint && (
                                <div className={styles.hintRow}>
                                  <Sparkles size={14} strokeWidth={2.1} />
                                  <span>Pista: {item.hint}</span>
                                </div>
                              )}

                              <div>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() =>
                                    setRevealedSolutions((prev) => ({
                                      ...prev,
                                      [item.itemKey]: !prev[item.itemKey],
                                    }))
                                  }
                                >
                                  {isRevealed ? 'Ocultar solución' : 'Ver solución y explicación'}
                                </Button>
                              </div>

                              {isRevealed && (
                                <div className={styles.solutionBox}>
                                  <div className={styles.solutionMain}>
                                    <Check size={16} strokeWidth={2.1} />
                                    <span>{item.solution}</span>
                                  </div>
                                  <div className={styles.solutionWhy}>{item.explanation}</div>
                                </div>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    </>
                  )
                })()}

                {!practiceLoading && !practiceDoc && (
                  <EmptyState
                    icon={<Zap size={24} strokeWidth={2.1} />}
                    title="Sesión de Repaso Activo"
                    description={`Genera 15 retos rápidos mezclados con pistas y explicaciones para fijar ${cleanTitle}.`}
                    action={
                      <Button variant="primary" size="sm" onClick={() => generatePractice(selectedTopic)}>
                        <Sparkles size={15} strokeWidth={2.1} />
                        <span>Iniciar Repaso (15 retos)</span>
                      </Button>
                    }
                  />
                )}
              </div>
            )}

            {/* VISTA 2: FICHA DE RESUMEN */}
            {topicModalTab === 'resumen' && (
              <div className={styles.stack}>
                <div className={styles.sectionCard}>
                  <div className={styles.sectionTitle}>
                    <Target size={17} strokeWidth={2.1} color="var(--guide-ink)" />
                    <span>1. ¿De qué se trata el tema?</span>
                  </div>
                  <p className={styles.descText}>{summary.concept}</p>
                </div>

                <div className={styles.sectionCard}>
                  <div className={styles.sectionTitle}>
                    <Layers size={17} strokeWidth={2.1} color="var(--feedback-success-ink)" />
                    <span>2. Bloques de sentido (Protagonista + Momento + Acción)</span>
                  </div>
                  <div className={styles.blocksRow}>
                    {summary.structureBlocks.map((blk, i) => (
                      <React.Fragment key={i}>
                        <span className={getBlockClass(blk)}>{cleanBlockLabel(blk)}</span>
                        {i < summary.structureBlocks.length - 1 && (
                          <span className={styles.plusSign}>+</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                  <p className={styles.descText}>
                    {summary.correctMethod.includes('—')
                      ? summary.correctMethod.split('—').slice(1).join('—').trim()
                      : summary.correctMethod}
                  </p>
                </div>

                <div className={styles.sectionCard}>
                  <div className={styles.sectionTitle}>
                    <BookOpen size={17} strokeWidth={2.1} color="var(--ai-ink)" />
                    <span>3. Ejemplos en acción</span>
                  </div>
                  <div className={styles.examplesList}>
                    {summary.examples.map((ex, i) => (
                      <div key={i} className={styles.exampleItem}>
                        <div className={styles.exampleEn}>&ldquo;{ex.en}&rdquo;</div>
                        <div className={styles.exampleEs}>→ {ex.es}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={styles.sectionCard}>
                  <div className={styles.sectionTitle}>
                    <AlertCircle size={17} strokeWidth={2.1} color="var(--feedback-warn-ink)" />
                    <span>4. Errores comunes a evitar</span>
                  </div>
                  <div className={styles.mistakeGrid}>
                    <div className={`${styles.mistakeBox} ${styles.mistakeWrong}`}>
                      <span className={styles.mistakeLabelWrong}>Evita</span>
                      <span className={styles.mistakeText}>&ldquo;{summary.commonMistake.wrong}&rdquo;</span>
                    </div>
                    <div className={`${styles.mistakeBox} ${styles.mistakeRight}`}>
                      <span className={styles.mistakeLabelRight}>Lo correcto</span>
                      <span className={styles.mistakeText}>&ldquo;{summary.commonMistake.correct}&rdquo;</span>
                    </div>
                  </div>
                  <p className={styles.descText}>{summary.commonMistake.explanation}</p>
                </div>

                <div className={styles.ctaBanner}>
                  <div>
                    <strong style={{ fontFamily: 'var(--f-ui)', fontSize: '0.96rem', color: 'var(--ink)' }}>
                      ¿Listo para practicar este tema?
                    </strong>
                    <p className={styles.descText}>
                      Pon a prueba tus reflejos con 15 retos interactivos y soluciones explicadas.
                    </p>
                  </div>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setTopicModalTab('ia')
                      if (!practiceDoc && !practiceLoading) {
                        generatePractice(selectedTopic)
                      }
                    }}
                  >
                    <Zap size={15} strokeWidth={2.1} />
                    <span>Ir a Repaso (15 retos)</span>
                    <ArrowRight size={15} strokeWidth={2.1} />
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </ModalDialog>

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
