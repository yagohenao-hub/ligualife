import { useState, useEffect } from 'react'
import { INITIAL_OFFICE_SCENE, InteractiveScene, Hotspot, getAllScenes, fetchScenesFromServer } from '@/lib/interactive-scenes'
import styles from '@/styles/Landing.module.css'

interface InteractiveSceneViewerProps {
  scene?: InteractiveScene
}

export function InteractiveSceneViewer({ scene: customScene }: InteractiveSceneViewerProps) {
  const [scenesList, setScenesList] = useState<InteractiveScene[]>([])
  const [scene, setScene] = useState<InteractiveScene>(customScene || INITIAL_OFFICE_SCENE)
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null)
  const [discoveredIds, setDiscoveredIds] = useState<Set<string>>(new Set())
  const [showTranslation, setShowTranslation] = useState(false)
  const [isPlayingAudio, setIsPlayingAudio] = useState(false)

  useEffect(() => {
    if (customScene) {
      setScene(customScene)
      setDiscoveredIds(new Set())
      setActiveHotspot(null)
      return
    }
    const list = getAllScenes()
    setScenesList(list)
    if (list.length > 0 && !scene) {
      setScene(list[0])
    }

    // Sync scenes from server only when standalone
    fetchScenesFromServer().then(fresh => {
      if (fresh && fresh.length > 0) {
        setScenesList(fresh)
        const currentInFresh = fresh.find(s => s.id === (scene?.id || list[0]?.id))
        if (currentInFresh) {
          setScene(currentInFresh)
        }
      }
    })
  }, [customScene])

  function handleSelectScene(sceneId: string) {
    const found = scenesList.find(s => s.id === sceneId)
    if (found) {
      setScene(found)
      setDiscoveredIds(new Set())
      setActiveHotspot(null)
    }
  }

  function handleHotspotClick(hotspot: Hotspot) {
    setActiveHotspot(hotspot)
    setShowTranslation(false)
    setDiscoveredIds(prev => new Set(prev).add(hotspot.id))
  }

  function playAudio(text: string) {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'en-US'
      utterance.rate = 0.88
      utterance.onstart = () => setIsPlayingAudio(true)
      utterance.onend = () => setIsPlayingAudio(false)
      utterance.onerror = () => setIsPlayingAudio(false)
      window.speechSynthesis.speak(utterance)
    }
  }

  const totalVerbs = scene.hotspots.length || scene.totalVerbs || 1
  const progressPercent = Math.round((discoveredIds.size / totalVerbs) * 100)

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: '1000px', margin: '0 auto' }}>
      {/* Header bar with tracker */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'var(--surface-1)',
          border: '1px solid var(--surface-border)',
          padding: '1rem 1.25rem',
          borderRadius: '16px 16px 0 0',
          flexWrap: 'wrap',
          gap: '0.85rem'
        }}
      >
        <div style={{ minWidth: 0, flex: '1 1 240px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.25rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
              {scene.title}
            </h3>
            {scenesList.length > 1 && !customScene && (
              <select
                aria-label="Cambiar escena"
                value={scene.id}
                onChange={e => handleSelectScene(e.target.value)}
                style={{
                  background: 'var(--surface-2)',
                  border: '1px solid var(--surface-border)',
                  color: 'var(--accent-emerald)',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  padding: '0.3rem 0.6rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  outline: 'none',
                  maxWidth: '100%',
                }}
              >
                {scenesList.map(s => (
                  <option key={s.id} value={s.id}>
                    Cambiar a: {s.title.split('—')[0]}
                  </option>
                ))}
              </select>
            )}
          </div>
          <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', margin: '0.2rem 0 0 0' }}>
            {scene.subtitle}
          </p>
        </div>

        {/* Progress tracker */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>
              Progreso de Verbos
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--accent-emerald)' }}>
              {discoveredIds.size} / {totalVerbs} Descubiertos
            </div>
          </div>
          
          <div style={{ width: '52px', height: '52px', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="52" height="52" viewBox="0 0 36 36">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="var(--surface-border)"
                strokeWidth="3.8"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="var(--accent-emerald)"
                strokeWidth="3.8"
                strokeDasharray={`${progressPercent}, 100`}
              />
            </svg>
            <span style={{ position: 'absolute', fontSize: '0.74rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {progressPercent}%
            </span>
          </div>
        </div>
      </div>

      {/* Main Image Stage */}
      <div 
        style={{
          position: 'relative',
          width: '100%',
          borderRadius: '0 0 16px 16px',
          overflow: 'hidden',
          border: '1px solid var(--surface-border)',
          borderTop: 'none',
          boxShadow: 'var(--clay)',
          background: '#090d12',
          lineHeight: 0,
        }}
      >
        <img
          src={scene.imageSrc}
          alt={scene.title}
          style={{ width: '100%', height: 'auto', maxWidth: '100%', display: 'block', objectFit: 'contain' }}
        />

        {/* Hotspots overlay */}
        {scene.hotspots.map((h) => {
          const isDiscovered = discoveredIds.has(h.id)
          const isActive = activeHotspot?.id === h.id

          return (
            <button
              key={h.id}
              onClick={() => handleHotspotClick(h)}
              style={{
                position: 'absolute',
                top: `${h.y}%`,
                left: `${h.x}%`,
                transform: 'translate(-50%, -50%)',
                width: isActive ? '36px' : '30px',
                height: isActive ? '36px' : '30px',
                borderRadius: '50%',
                background: isActive 
                  ? 'linear-gradient(135deg, #7c3aed, #3b82f6)' 
                  : isDiscovered 
                  ? '#10b981' 
                  : 'rgba(239, 68, 68, 0.9)',
                border: '3px solid #ffffff',
                boxShadow: isActive 
                  ? '0 0 20px #7c3aed, 0 0 30px #3b82f6' 
                  : '0 4px 12px rgba(0,0,0,0.5)',
                cursor: 'pointer',
                transition: 'all 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                zIndex: isActive ? 20 : 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: '0.75rem',
                outline: 'none'
              }}
            >
              {isDiscovered ? '✓' : '?'}
            </button>
          )
        })}
      </div>

      {/* Floating Active Hotspot Popup Card */}
      {activeHotspot && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(10, 14, 24, 0.65)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '1.25rem'
          }}
          onClick={() => setActiveHotspot(null)}
        >
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--surface-border)',
              borderRadius: '20px',
              padding: '1.75rem',
              maxWidth: '480px',
              width: '100%',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.45)',
              position: 'relative',
              color: 'var(--text-primary)',
            }}
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Cerrar"
              onClick={() => setActiveHotspot(null)}
              style={{
                position: 'absolute',
                top: '1.1rem',
                right: '1.1rem',
                background: 'var(--surface-2)',
                border: '1px solid var(--surface-border)',
                color: 'var(--text-secondary)',
                borderRadius: '50%',
                width: '34px',
                height: '34px',
                cursor: 'pointer',
                fontSize: '0.95rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ✕
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.85rem', flexWrap: 'wrap' }}>
              <span style={{ background: 'rgba(140, 49, 197, 0.14)', border: '1px solid rgba(140, 49, 197, 0.35)', color: 'var(--accent-purple)', padding: '0.25rem 0.75rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700 }}>
                {activeHotspot.category}
              </span>
              <span style={{ color: 'var(--accent-emerald)', fontSize: '0.75rem', fontWeight: 700 }}>
                Nivel {activeHotspot.level}
              </span>
            </div>

            <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
              {activeHotspot.verb}
            </h3>

            <div style={{ background: 'var(--surface-2)', borderLeft: '3px solid var(--accent-primary)', padding: '0.95rem', borderRadius: '8px', marginBottom: '1.25rem' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.3rem' }}>
                FRASE EN CONTEXTO:
              </div>
              <div style={{ fontSize: '1.02rem', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.45 }}>
                &ldquo;{activeHotspot.sentence}&rdquo;
              </div>
            </div>

            {/* Actions: Listen Audio & Toggle Translation */}
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => playAudio(activeHotspot.sentence)}
                className={styles.btnPrimary}
                style={{ fontSize: '0.85rem', padding: '0.58rem 1rem' }}
              >
                {isPlayingAudio ? '🔊 Reproduciendo Voz Nativa...' : '▶ Escuchar Pronunciación'}
              </button>

              <button
                type="button"
                onClick={() => setShowTranslation(!showTranslation)}
                style={{
                  fontSize: '0.85rem',
                  padding: '0.58rem 1rem',
                  borderRadius: '10px',
                  border: '1px solid var(--surface-border)',
                  background: 'var(--surface-2)',
                  color: 'var(--text-primary)',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {showTranslation ? 'Ocultar Traducción' : 'Ver Traducción 🇪🇸'}
              </button>
            </div>

            {showTranslation && (
              <div style={{ background: 'rgba(16, 185, 129, 0.12)', border: '1px solid rgba(16, 185, 129, 0.35)', padding: '0.85rem 1rem', borderRadius: '8px', color: 'var(--accent-emerald)', fontSize: '0.9rem', lineHeight: 1.45 }}>
                <strong>Español:</strong> {activeHotspot.translation}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
