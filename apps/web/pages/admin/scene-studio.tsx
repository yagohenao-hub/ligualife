import Head from 'next/head'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { InteractiveScene, saveScene, getAllScenes } from '@/lib/interactive-scenes'
import { SceneGeneratorForm } from '@/components/admin/SceneGeneratorForm'
import { VisualSceneEditor } from '@/components/admin/VisualSceneEditor'
import { ThemeToggle } from '@/components/ThemeToggle'
import styles from '@/styles/Landing.module.css'

export default function SceneStudio() {
  const [scenes, setScenes] = useState<InteractiveScene[]>([])
  const [currentScene, setCurrentScene] = useState<InteractiveScene | null>(null)
  
  // Modos: 'list', 'generate', 'edit'
  const [mode, setMode] = useState<'list' | 'generate' | 'edit'>('list')

  useEffect(() => {
    setScenes(getAllScenes())
  }, [])

  const handleCreateNew = () => {
    setMode('generate')
  }

  const handleImageReady = (imageSrc: string) => {
    // Inicializar nueva escena
    const newScene: InteractiveScene = {
      id: `scene_${Date.now()}`,
      title: 'Nueva Escena Interactiva',
      subtitle: 'Haz clic en la imagen para agregar puntos de vocabulario',
      imageSrc,
      totalVerbs: 0,
      hotspots: [],
      createdAt: new Date().toISOString()
    }
    setCurrentScene(newScene)
    setMode('edit')
  }

  const handleEditScene = (scene: InteractiveScene) => {
    setCurrentScene(scene)
    setMode('edit')
  }

  const handleSaveScene = () => {
    if (currentScene) {
      saveScene(currentScene)
      setScenes(getAllScenes())
      setMode('list')
      setCurrentScene(null)
    }
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>Scene Studio - LinguaLife</title>
      </Head>

      <main style={{ padding: '1.75rem 1rem 3.5rem', maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: 'clamp(1.65rem, 3.5vw, 2.35rem)', margin: 0, textAlign: 'left', color: 'var(--text-primary)', fontWeight: 800 }}>
              Scene <span style={{ color: 'var(--accent-emerald)' }}>Studio</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', margin: '0.35rem 0 0 0', fontSize: '0.92rem' }}>Gestor de Vocabulario Visual Interactivo</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
            <ThemeToggle />
            <Link href="/admin" style={{ color: 'var(--text-primary)', textDecoration: 'none', background: 'var(--surface-1)', border: '1px solid var(--surface-border)', padding: '0.5rem 0.95rem', borderRadius: '10px', fontSize: '0.86rem', fontWeight: 600, whiteSpace: 'nowrap' }}>
              ← Volver a Admin
            </Link>
          </div>
        </div>

        {mode === 'list' && (
          <div style={{ width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.85rem', marginBottom: '1.75rem' }}>
              <h2 style={{ fontSize: '1.35rem', margin: 0, color: 'var(--text-primary)' }}>Mis Escenas</h2>
              <button className={styles.btnPrimary} onClick={handleCreateNew}>
                + Crear Nueva Escena
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '1.25rem' }}>
              {scenes.map(scene => (
                <div key={scene.id} style={{ background: 'var(--surface-1)', border: '1px solid var(--surface-border)', borderRadius: '14px', overflow: 'hidden', boxShadow: 'var(--clay-sm)' }}>
                  <div style={{ height: '160px', background: `url(${scene.imageSrc}) center/cover` }} />
                  <div style={{ padding: '1.25rem' }}>
                    <h3 style={{ fontSize: '1.08rem', margin: '0 0 0.45rem 0', color: 'var(--text-primary)' }}>{scene.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: '0 0 1rem 0' }}>{scene.hotspots.length} puntos interactivos</p>
                    <button 
                      onClick={() => handleEditScene(scene)}
                      className={styles.btnSecondary}
                      style={{ width: '100%', justifyContent: 'center', background: 'rgba(16,185,129,0.12)', color: 'var(--accent-emerald)', border: '1px solid rgba(16,185,129,0.35)' }}
                    >
                      Editar Escena
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {mode === 'generate' && (
          <div style={{ width: '100%', maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ marginBottom: '1.25rem' }}>
              <button onClick={() => setMode('list')} style={{ background: 'var(--surface-1)', border: '1px solid var(--surface-border)', color: 'var(--text-primary)', padding: '0.45rem 0.9rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>
                ← Cancelar
              </button>
            </div>
            <SceneGeneratorForm onImageReady={handleImageReady} />
          </div>
        )}

        {mode === 'edit' && currentScene && (
          <div style={{ width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.85rem', marginBottom: '1.5rem', background: 'var(--surface-1)', padding: '1rem', borderRadius: '14px', border: '1px solid var(--surface-border)' }}>
              <div style={{ flex: '1 1 240px', minWidth: 0 }}>
                <input 
                  type="text" 
                  value={currentScene.title}
                  onChange={(e) => setCurrentScene({...currentScene, title: e.target.value})}
                  style={{ background: 'var(--surface-2)', border: '1px solid var(--surface-border)', borderRadius: '10px', padding: '0.55rem 0.85rem', color: 'var(--text-primary)', fontSize: '1.15rem', fontWeight: 700, width: '100%', outline: 'none' }}
                  placeholder="Título de la escena"
                  aria-label="Título de la escena"
                />
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button 
                  onClick={() => {
                    setCurrentScene(null)
                    setMode('list')
                  }} 
                  className={styles.btnSecondary}
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleSaveScene} 
                  className={styles.btnPrimary}
                >
                  Guardar Cambios
                </button>
              </div>
            </div>
            
            <VisualSceneEditor 
              scene={currentScene} 
              onChangeScene={setCurrentScene} 
            />
          </div>
        )}

      </main>
    </div>
  )
}
