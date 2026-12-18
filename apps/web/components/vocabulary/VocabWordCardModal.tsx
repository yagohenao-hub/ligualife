import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Volume2, X, BookOpen } from 'lucide-react';
import { VocabularyWordItem } from '@/lib/vocabulary';

interface Props {
  word: VocabularyWordItem | null;
  onClose: () => void;
}

export const VocabWordCardModal: React.FC<Props> = ({ word, onClose }) => {
  useEffect(() => {
    if (!word) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [word, onClose]);

  if (!word) return null;

  function speakText(text: string) {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.86;
      window.speechSynthesis.speak(utterance);
    }
  }

  const content = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Tarjeta de vocabulario: ${word.word}`}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10050,
        background: 'rgba(8, 12, 22, 0.65)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '520px',
          maxHeight: '85vh',
          overflowY: 'auto',
          background: 'var(--bg-card)',
          border: '1px solid var(--surface-border)',
          borderRadius: '20px',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
          color: 'var(--text-primary)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '0.75rem',
            padding: '1.15rem 1.25rem',
            borderBottom: '1px solid var(--surface-border)',
            background: 'var(--surface-2)',
          }}
        >
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <h3 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 900, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
                {word.word}
              </h3>
              <button
                type="button"
                onClick={() => speakText(word.word)}
                aria-label={`Escuchar pronunciación de ${word.word}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  border: '1px solid var(--surface-border)',
                  background: 'rgba(26, 193, 231, 0.14)',
                  color: 'var(--accent-primary)',
                  cursor: 'pointer',
                }}
              >
                <Volume2 size={16} />
              </button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.3rem', flexWrap: 'wrap' }}>
              {word.ipa && (
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent-primary)' }}>
                  {word.ipa}
                </span>
              )}
              {word.partOfSpeech && (
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '0.15rem 0.55rem',
                    borderRadius: '999px',
                    background: 'var(--surface-1)',
                    border: '1px solid var(--surface-border)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {word.partOfSpeech}
                </span>
              )}
              {word.cefrLevel && (
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    padding: '0.15rem 0.55rem',
                    borderRadius: '999px',
                    background: 'rgba(140, 49, 197, 0.14)',
                    color: 'var(--accent-purple)',
                  }}
                >
                  {word.cefrLevel}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar tarjeta"
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              border: '1px solid var(--surface-border)',
              background: 'var(--surface-1)',
              color: 'var(--text-primary)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <X size={17} />
          </button>
        </div>

        {/* Senses */}
        <div style={{ padding: '1.15rem 1.25rem 1.35rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)' }}>
            <BookOpen size={13} />
            <span>Acepciones y Uso ({word.senses.length})</span>
          </div>

          {word.senses.map((sense, idx) => (
            <div
              key={idx}
              style={{
                padding: '0.9rem 1rem',
                borderRadius: '12px',
                background: 'var(--surface-2)',
                border: '1px solid var(--surface-border)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.45rem',
              }}
            >
              <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                {word.senses.length > 1 ? `${idx + 1}. ` : ''}
                {sense.definitionEs}
              </div>

              {sense.exampleSentenceEn && (
                <div
                  style={{
                    borderLeft: '3px solid var(--accent-primary)',
                    paddingLeft: '0.7rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.2rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.88rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                      &ldquo;{sense.exampleSentenceEn}&rdquo;
                    </span>
                    <button
                      type="button"
                      onClick={() => speakText(sense.exampleSentenceEn)}
                      aria-label="Escuchar ejemplo"
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--accent-primary)',
                        cursor: 'pointer',
                        padding: '0.2rem',
                        flexShrink: 0,
                      }}
                    >
                      <Volume2 size={14} />
                    </button>
                  </div>
                  {sense.exampleSentenceEs && (
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                      {sense.exampleSentenceEs}
                    </span>
                  )}
                </div>
              )}

              {sense.collocations && sense.collocations.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.2rem', fontSize: '0.75rem' }}>
                  {sense.collocations.slice(0, 4).map((col) => (
                    <span
                      key={col}
                      style={{
                        padding: '0.15rem 0.5rem',
                        borderRadius: '999px',
                        background: 'rgba(16, 185, 129, 0.12)',
                        color: 'var(--accent-emerald)',
                        fontWeight: 600,
                      }}
                    >
                      {col}
                    </span>
                  ))}
                </div>
              )}

              {sense.notes && (
                <p style={{ margin: '0.15rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  💡 {sense.notes}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
};
