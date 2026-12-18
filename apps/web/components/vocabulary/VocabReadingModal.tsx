import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Volume2, Square, CheckCircle2, AlertCircle, HelpCircle } from 'lucide-react';
import { VocabCategory, CefrLevel, VocabularyWordItem, getVocabShortReadingByLevel } from '@/lib/vocabulary';
import { VocabWordCardModal } from './VocabWordCardModal';
import { soundEngine } from '@/lib/sound-effects';
import styles from '@/styles/Vocabulary.module.css';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  category: VocabCategory;
  categoryTitle: string;
  level?: CefrLevel;
  words?: VocabularyWordItem[];
}

export const VocabReadingModal: React.FC<Props> = ({
  isOpen,
  onClose,
  category,
  categoryTitle,
  level = 'A1',
  words = []
}) => {
  const reading = getVocabShortReadingByLevel(category, level);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<0.5 | 0.75 | 1.0>(0.75);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [showSpanish, setShowSpanish] = useState(false);
  const [activeWordCard, setActiveWordCard] = useState<VocabularyWordItem | null>(null);

  useEffect(() => {
    setSelectedOption(null);
    setShowResult(false);
    setShowSpanish(false);
    setIsPlayingAudio(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, [category, level, isOpen]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function playReadingAtSpeed(speed: 0.5 | 0.75 | 1.0) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(reading.storyEn);
    utterance.lang = 'en-US';
    utterance.rate = speed;

    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);

    window.speechSynthesis.speak(utterance);
    setIsPlayingAudio(true);
  }

  function toggleAudio() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
      return;
    }

    playReadingAtSpeed(playbackSpeed);
  }

  function handleSpeedChange(speed: 0.5 | 0.75 | 1.0) {
    setPlaybackSpeed(speed);
    if (isPlayingAudio) {
      playReadingAtSpeed(speed);
    }
  }

  function handleSelectOption(idx: number) {
    if (showResult) return;
    setSelectedOption(idx);
    setShowResult(true);
    if (idx === reading.comprehensionQuestion.correctIndex) {
      soundEngine.playRewardChime();
    }
  }

  const isCorrect = selectedOption === reading.comprehensionQuestion.correctIndex;

  // Buscar tarjeta del banco para abrir pop-up al hacer clic en una palabra resaltada
  function findWordItem(rawWord: string): VocabularyWordItem | null {
    const clean = rawWord.trim().toLowerCase();
    if (!clean || words.length === 0) return null;
    const exact = words.find(w => w.word.toLowerCase() === clean);
    if (exact) return exact;
    const partial = words.find(
      w => clean.includes(w.word.toLowerCase()) || w.word.toLowerCase().includes(clean)
    );
    return partial || null;
  }

  // Resaltado de palabras clave en el texto (clickeables para abrir su tarjeta pop-up)
  function renderHighlightedText(text: string, wordsToHighlight: string[]) {
    const regex = new RegExp(`\\b(${wordsToHighlight.join('|')})\\b`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, i) => {
      const isWord = wordsToHighlight.some(w => w.toLowerCase() === part.toLowerCase());
      if (isWord) {
        const matchedItem = findWordItem(part);
        if (matchedItem) {
          return (
            <button
              key={i}
              type="button"
              onClick={() => setActiveWordCard(matchedItem)}
              className={styles.readingWordHighlight}
              title={`Ver tarjeta de "${matchedItem.word}"`}
              style={{
                border: 'none',
                font: 'inherit',
                cursor: 'pointer',
                display: 'inline',
              }}
            >
              {part}
            </button>
          );
        }
        return (
          <span key={i} className={styles.readingWordHighlight}>
            {part}
          </span>
        );
      }
      return part;
    });
  }

  const modalContent = (
    <div className={styles.modalOverlay} onClick={onClose} role="dialog" aria-modal="true" aria-label="Short Reading en Contexto">
      <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.modalHeader}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ background: 'rgba(52, 211, 153, 0.16)', padding: '0.45rem', borderRadius: '10px', color: 'var(--accent-green, #34D399)' }}>
              <Volume2 size={20} />
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>Short Reading en Contexto</h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {categoryTitle} • {reading.wordCount} palabras
              </span>
            </div>
          </div>
          <button onClick={onClose} className={styles.modalCloseBtn} title="Cerrar modal">
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: '1.25rem', overflowY: 'auto', maxHeight: '72vh' }}>
          {/* Audio Controls Bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', background: 'var(--bg-secondary)', padding: '0.65rem 1rem', borderRadius: '12px', border: '1px solid var(--surface-border)' }}>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                {reading.title}
              </h3>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                Micro-lectura de fijación natural
              </span>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ display: 'inline-flex', background: 'var(--surface-1)', borderRadius: '8px', padding: '0.15rem', border: '1px solid var(--surface-border)' }}>
                {([0.5, 0.75, 1.0] as const).map(spd => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => handleSpeedChange(spd)}
                    style={{
                      background: playbackSpeed === spd ? 'var(--brand-cyan, #1AC1E7)' : 'transparent',
                      color: playbackSpeed === spd ? '#090C10' : 'var(--text-secondary)',
                      border: 'none',
                      borderRadius: '6px',
                      padding: '0.2rem 0.5rem',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
              <button
                onClick={() => setShowSpanish(prev => !prev)}
                className={styles.translationToggleBtn}
              >
                {showSpanish ? 'Ocultar ES' : 'Ver ES'}
              </button>
              <button
                onClick={toggleAudio}
                className={styles.audioPlayToggleBtn}
                style={{ background: isPlayingAudio ? '#ef4444' : '#10b981' }}
              >
                {isPlayingAudio ? <Square size={16} /> : <Volume2 size={16} />}
                <span>{isPlayingAudio ? 'Detener' : 'Escuchar Audio'}</span>
              </button>
            </div>
          </div>

          {/* Reading Paragraph */}
          <div className={styles.readingStoryBox}>
            <p style={{ margin: 0, fontSize: '1.1rem', lineHeight: 1.7, color: 'var(--text-primary)', fontWeight: 400 }}>
              {renderHighlightedText(reading.storyEn, reading.highlightWords)}
            </p>

            {showSpanish && (
              <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px dashed var(--surface-border)', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, fontStyle: 'italic' }}>
                {reading.storyEs}
              </div>
            )}
          </div>

          {/* Target Words Badges */}
          <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 700 }}>Palabras integradas:</span>
            {reading.highlightWords.map((w, idx) => (
              <span key={idx} style={{ fontSize: '0.75rem', background: 'rgba(26, 193, 231, 0.14)', color: 'var(--brand-cyan, #1AC1E7)', padding: '0.2rem 0.5rem', borderRadius: '6px', border: '1px solid rgba(26, 193, 231, 0.25)', fontWeight: 700 }}>
                {w}
              </span>
            ))}
          </div>

          {/* Interactive Comprehension Question */}
          <div style={{ marginTop: '1.5rem', background: 'var(--bg-secondary)', padding: '1.1rem', borderRadius: '12px', border: '1px solid var(--surface-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--brand-yellow, #FDBA3B)', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              <HelpCircle size={16} />
              <span>Pregunta de Comprensión y Uso en Contexto</span>
            </div>

            <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', margin: '0 0 0.85rem' }}>
              {reading.comprehensionQuestion.question}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {reading.comprehensionQuestion.options.map((opt, oIdx) => {
                const isSelected = selectedOption === oIdx;
                const isCorrectOption = oIdx === reading.comprehensionQuestion.correctIndex;

                let optClass = styles.readingOptionBtn;
                if (showResult) {
                  if (isCorrectOption) optClass += ` ${styles.optionCorrect}`;
                  else if (isSelected && !isCorrectOption) optClass += ` ${styles.optionWrong}`;
                }

                return (
                  <button
                    key={oIdx}
                    onClick={() => handleSelectOption(oIdx)}
                    className={optClass}
                    disabled={showResult}
                  >
                    <span>{opt}</span>
                    {showResult && isCorrectOption && <CheckCircle2 size={16} color="var(--accent-green, #34D399)" />}
                    {showResult && isSelected && !isCorrectOption && <AlertCircle size={16} color="var(--brand-pink, #FF5076)" />}
                  </button>
                );
              })}
            </div>

            {showResult && (
              <div style={{ marginTop: '0.85rem', padding: '0.7rem 0.9rem', borderRadius: '8px', background: isCorrect ? 'rgba(52, 211, 153, 0.12)' : 'rgba(255, 80, 118, 0.12)', border: `1px solid ${isCorrect ? 'rgba(52, 211, 153, 0.35)' : 'rgba(255, 80, 118, 0.35)'}` }}>
                <p style={{ margin: 0, fontSize: '0.88rem', color: isCorrect ? 'var(--accent-green, #34D399)' : 'var(--brand-pink, #FF5076)', fontWeight: 700 }}>
                  {isCorrect ? '¡Correcto!' : 'Respuesta a reforzar:'}
                </p>
                <p style={{ margin: '0.2rem 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  {reading.comprehensionQuestion.explanation}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className={styles.modalFooter}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            💡 Haz clic en cualquier palabra resaltada para ver su tarjeta.
          </span>
          <button onClick={onClose} className={styles.modalNavBtn} style={{ background: 'var(--brand-cyan, #1AC1E7)', color: '#090C10', borderColor: 'transparent', fontWeight: 800 }}>
            Cerrar Lectura
          </button>
        </div>
      </div>
      <VocabWordCardModal word={activeWordCard} onClose={() => setActiveWordCard(null)} />
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : modalContent;
};
