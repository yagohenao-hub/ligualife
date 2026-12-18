import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { InteractiveSceneViewer } from '@/components/InteractiveSceneViewer'
import { ThemeToggle } from '@/components/ThemeToggle'
import { getAllScenes, fetchScenesFromServer, InteractiveScene } from '@/lib/interactive-scenes'
import styles from '@/styles/Landing.module.css'

export default function StudentInteractiveScenePage() {
  const [scenes, setScenes] = useState<InteractiveScene[]>([])
  const [selectedScene, setSelectedScene] = useState<InteractiveScene | undefined>(undefined)

  useEffect(() => {
    const list = getAllScenes()
    setScenes(list)
    if (list.length > 0) {
      setSelectedScene(list[0])
    }
    fetchScenesFromServer().then(fresh => {
      if (fresh && fresh.length > 0) {
        setScenes(fresh)
        setSelectedScene(prev => fresh.find(s => s.id === prev?.id) || fresh[0])
      }
    })
  }, [])

  return (
    <>
      <Head>
        <title>Taller de Vocabulario Visual | LinguaLife</title>
        <meta name="description" content="Explora escenas interactivas para aprender verbos y expresiones B2 en contexto." />
      </Head>

      <div style={{ minHeight: '100vh', padding: '1.25rem 1rem 3rem', maxWidth: '1040px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
              <Link
                href="/student"
                style={{
                  color: 'var(--text-primary)',
                  background: 'var(--surface-1)',
                  border: '1px solid var(--surface-border)',
                  padding: '0.42rem 0.85rem',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                }}
              >
                ← Portal de Alumno
              </Link>
              <Link
                href="/student/flashcards"
                style={{
                  color: 'var(--accent-purple)',
                  background: 'rgba(140, 49, 197, 0.12)',
                  border: '1px solid rgba(140, 49, 197, 0.3)',
                  textDecoration: 'none',
                  fontSize: '0.82rem',
                  padding: '0.42rem 0.85rem',
                  borderRadius: '10px',
                  fontWeight: 700,
                }}
              >
                🃏 Ir a Flashcards
              </Link>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap', maxWidth: '100%' }}>
              {scenes.length > 1 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', maxWidth: '100%' }}>
                  <label htmlFor="scene-selector" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Escena:</label>
                  <select
                    id="scene-selector"
                    value={selectedScene?.id || ''}
                    onChange={e => {
                      const found = scenes.find(s => s.id === e.target.value)
                      if (found) setSelectedScene(found)
                    }}
                    style={{
                      background: 'var(--surface-1)',
                      border: '1px solid var(--surface-border)',
                      color: 'var(--text-primary)',
                      padding: '0.42rem 0.75rem',
                      borderRadius: '10px',
                      fontSize: '0.84rem',
                      fontWeight: 600,
                      maxWidth: '100%',
                      width: 'min(100%, 300px)',
                    }}
                  >
                    {scenes.map(s => (
                      <option key={s.id} value={s.id}>{s.title}</option>
                    ))}
                  </select>
                </div>
              )}
              <ThemeToggle />
            </div>
          </div>

          <InteractiveSceneViewer scene={selectedScene} />
      </div>
    </>
  )
}
