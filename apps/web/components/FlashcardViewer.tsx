import { useState, useEffect } from 'react'
import { FlashcardPack, FlashcardItem, getAllFlashcardPacks, fetchFlashcardPacksFromServer, FLASHCARD_CATEGORIES } from '@/lib/flashcards'
import { InteractiveSceneViewer } from '@/components/InteractiveSceneViewer'
import { InteractiveScene } from '@/lib/interactive-scenes'
import styles from '@/styles/Flashcard.module.css'

interface FlashcardViewerProps {
  pack?: FlashcardPack
  packs?: FlashcardPack[]
}

export function FlashcardViewer({ pack: customPack, packs: providedPacks }: FlashcardViewerProps) {
  const [packsList, setPacksList] = useState<FlashcardPack[]>(providedPacks || [])
  const [activePack, setActivePack] = useState<FlashcardPack | null>(customPack || null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [showTranslation, setShowTranslation] = useState(false)
  const [mode, setMode] = useState<'cards' | 'scene'>('cards')
  const [masteredIds, setMasteredIds] = useState<Set<string>>(new Set())
  const [imgFailed, setImgFailed] = useState(false)

  useEffect(() => {
    if (providedPacks && providedPacks.length > 0) {
      setPacksList(providedPacks)
    } else {
      const list = getAllFlashcardPacks()
      setPacksList(list)
    }
  }, [providedPacks])

  useEffect(() => {
    if (customPack) {
      setActivePack(customPack)
      setCurrentIndex(0)
      setIsFlipped(false)
      setShowTranslation(false)
      setImgFailed(false)
      return
    }
    const list = getAllFlashcardPacks()
    setPacksList(list)
    if (list.length > 0 && !activePack) {
      setActivePack(list[0])
    }
    fetchFlashcardPacksFromServer().then(fresh => {
      if (fresh && fresh.length > 0) {
        setPacksList(fresh)
        const currentInFresh = fresh.find(p => p.id === (activePack?.id || list[0]?.id))
        if (currentInFresh) setActivePack(currentInFresh)
      }
    })
  }, [customPack])

  useEffect(() => {
    setImgFailed(false)
  }, [currentIndex, activePack?.id])

  if (!activePack || activePack.cards.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem', color: '#a1a1aa' }}>
        No hay tarjetas disponibles en este pack.
      </div>
    )
  }

  const currentCard: FlashcardItem = activePack.cards[currentIndex] || activePack.cards[0]
  const totalCards = activePack.cards.length

  function handleNext() {
    setIsFlipped(false)
    setShowTranslation(false)
    setCurrentIndex(prev => (prev + 1) % totalCards)
  }

  function handlePrev() {
    setIsFlipped(false)
    setShowTranslation(false)
    setCurrentIndex(prev => (prev - 1 + totalCards) % totalCards)
  }

  function handleShuffle() {
    setIsFlipped(false)
    setShowTranslation(false)
    const randomIndex = Math.floor(Math.random() * totalCards)
    setCurrentIndex(randomIndex)
  }

  function handlePlayAudio(e: React.MouseEvent, text: string) {
    e.stopPropagation()
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'en-US'
      utterance.rate = 0.88
      window.speechSynthesis.speak(utterance)
    }
  }

  function toggleMastered(cardId: string) {
    setMasteredIds(prev => {
      const next = new Set(prev)
      if (next.has(cardId)) next.delete(cardId)
      else next.add(cardId)
      return next
    })
  }

  // Map Pack cards to InteractiveScene for 'scene' mode
  const pairedScene: InteractiveScene = {
    id: activePack.id + '-scene',
    title: activePack.title + ' — Escena Visual',
    subtitle: activePack.subtitle,
    imageSrc: activePack.sceneImageSrc || '/flashcards/draw_family_scene.png',
    totalVerbs: activePack.cards.length,
    hotspots: activePack.cards.map((c, i) => ({
      id: c.id,
      x: c.hotspotCoordinates?.x ?? (15 + (i * 12) % 70),
      y: c.hotspotCoordinates?.y ?? (25 + (i * 10) % 65),
      verb: c.word,
      sentence: `${c.word}: ${c.definitionEn}`,
      translation: `${c.translationEs}: ${c.definitionTranslationEs}`,
      level: activePack.level || 'B2',
      category: activePack.category || 'Vocabulario'
    }))
  }

  return (
    <div style={{ width: '100%', maxWidth: '900px', margin: '0 auto' }}>
      {/* Header Controls: Pack Switcher & Mode Toggle */}
      <div
        className={styles.packHeaderCard}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'var(--surface-1)',
          border: '1px solid var(--surface-border)',
          padding: '1rem 1.25rem',
          borderRadius: '16px',
          marginBottom: '1.25rem',
          flexWrap: 'wrap',
          gap: '0.85rem',
          boxShadow: 'var(--clay-sm)',
          minWidth: 0,
        }}
      >
        <div style={{ width: '100%', minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap', minWidth: 0 }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
              {activePack.title}
            </h3>
            {packsList.length > 1 && (
              <select
                aria-label="Seleccionar pack de flashcards"
                value={activePack.id}
                onChange={e => {
                  const found = packsList.find(p => p.id === e.target.value)
                  if (found) {
                    setActivePack(found)
                    setCurrentIndex(0)
                    setIsFlipped(false)
                  }
                }}
                style={{
                  background: 'var(--surface-2)',
                  border: '1px solid var(--surface-border)',
                  color: 'var(--accent-purple)',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  padding: '0.45rem 0.75rem',
                  borderRadius: '10px',
                  outline: 'none',
                  cursor: 'pointer',
                  maxWidth: '100%',
                  width: 'min(100%, 340px)',
                  minWidth: 0,
                }}
              >
                {FLASHCARD_CATEGORIES.map(category => {
                  const catPacks = packsList.filter(p => p.category === category)
                  if (catPacks.length === 0) return null
                  return (
                    <optgroup key={category} label={category}>
                      {catPacks.map(p => (
                        <option key={p.id} value={p.id}>
                          {p.title}
                        </option>
                      ))}
                    </optgroup>
                  )
                })}
              </select>
            )}
          </div>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '0.35rem 0 0 0' }}>
            {activePack.subtitle}
          </p>
        </div>
      </div>

      {mode === 'scene' ? (
        <InteractiveSceneViewer scene={pairedScene} />
      ) : (
        <div>
          {/* Card Progress Tracker */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 700 }}>
              Tarjeta {currentIndex + 1} de {totalCards}
            </span>

            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => toggleMastered(currentCard.id)}
                className={styles.controlPillBtn}
                style={masteredIds.has(currentCard.id) ? {
                  background: 'rgba(16, 185, 129, 0.16)',
                  borderColor: 'var(--accent-emerald)',
                  color: 'var(--accent-emerald)',
                } : undefined}
              >
                {masteredIds.has(currentCard.id) ? '✓ Dominada' : '⭐ Dominada'}
              </button>

              <button
                type="button"
                onClick={handleShuffle}
                className={styles.controlPillBtn}
              >
                🔀 Mezclar
              </button>
            </div>
          </div>

          {/* 3D Flip Flashcard */}
          <div className={styles.cardContainer}>
            <div
              className={`${styles.cardInner} ${isFlipped ? styles.cardFlipped : ''}`}
              onClick={() => setIsFlipped(!isFlipped)}
            >
              {/* FRONT OF CARD (IMAGE WITH SUPERIMPOSED WORD & AUDIO BUTTON) */}
              <div className={`${styles.cardFace} ${styles.cardFront}`}>
                {currentCard.imageSrc && !imgFailed ? (
                  <img
                    src={currentCard.imageSrc}
                    alt={currentCard.word}
                    className={styles.cardFrontImage}
                    onError={() => setImgFailed(true)}
                  />
                ) : (
                  <div className={styles.cardFallbackCanvas}>
                    <span className={styles.cardFallbackKicker}>{activePack.level || 'B2'} · {activePack.category || 'Vocabulario'}</span>
                    <div className={styles.cardFallbackWord}>{currentCard.word}</div>
                    {currentCard.ipa && <div className={styles.cardFallbackIpa}>{currentCard.ipa}</div>}
                    <p className={styles.cardFallbackHint}>{activePack.title}</p>
                  </div>
                )}

                {/* Superimposed Word & Audio Pronunciation Button */}
                <div className={styles.cardFrontOverlayBadge}>
                  <span className={styles.cardFrontWordText}>{currentCard.word}</span>
                  <button
                    type="button"
                    className={styles.cardFrontAudioBtn}
                    onClick={(e) => handlePlayAudio(e, currentCard.word)}
                    title={`Escuchar pronunciación de "${currentCard.word}"`}
                    aria-label={`Escuchar pronunciación de ${currentCard.word}`}
                  >
                    🔊
                  </button>
                </div>

                <div className={styles.cardFrontHint}>
                  👆 Clic para voltear y ver definición en inglés & traducción
                </div>
              </div>

              {/* BACK OF CARD (Word, IPA, Audio, Simple Def, Hidden Translation Button) */}
              <div className={`${styles.cardFace} ${styles.cardBack}`}>
                <div className={styles.cardBackHeader}>
                  <div>
                    <h2 className={styles.wordTitle}>{currentCard.word}</h2>
                    {currentCard.ipa && <div className={styles.ipaText}>{currentCard.ipa}</div>}
                  </div>

                  <button
                    className={styles.audioBtn}
                    onClick={(e) => handlePlayAudio(e, currentCard.word)}
                    title="Escuchar Pronunciación"
                  >
                    🔊
                  </button>
                </div>

                <div className={styles.definitionSection}>
                  <div className={styles.defLabel}>Definición en Inglés (Simple)</div>
                  <div className={styles.defTextEn}>{currentCard.definitionEn}</div>
                </div>

                <div>
                  <button
                    className={styles.translationToggleBtn}
                    onClick={(e) => {
                      e.stopPropagation()
                      setShowTranslation(!showTranslation)
                    }}
                  >
                    {showTranslation ? '👁️ Ocultar Traducción' : '👁️ Mostrar Traducción Oculta'}
                  </button>

                  {showTranslation && (
                    <div className={styles.translationBox}>
                      <div className={styles.translationWord}>Traducción: {currentCard.translationEs}</div>
                      <div className={styles.translationDef}>{currentCard.definitionTranslationEs}</div>
                    </div>
                  )}
                </div>

                <div className={styles.cardBackFooter}>
                  <span>Pack: {activePack.title}</span>
                  <span>🔄 Haz clic para volver</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card Navigation Footer */}
          <div className={styles.navFooter}>
            <button
              type="button"
              onClick={handlePrev}
              className={styles.navSecondaryBtn}
            >
              ← Anterior
            </button>

            <button
              type="button"
              onClick={() => setIsFlipped(!isFlipped)}
              className={styles.navPrimaryBtn}
            >
              🔄 Voltear
            </button>

            <button
              type="button"
              onClick={handleNext}
              className={styles.navSecondaryBtn}
            >
              Siguiente →
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
