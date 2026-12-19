import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { ArrowLeft, Layers, Sparkles } from 'lucide-react'
import { StudentAppShell } from '@/components/student/StudentAppShell'
import { InteractiveSceneViewer } from '@/components/InteractiveSceneViewer'
import { Badge, SelectField, getButtonClassName } from '@/components/ui'
import { getAllScenes, fetchScenesFromServer, InteractiveScene } from '@/lib/interactive-scenes'

export default function StudentInteractiveScenePage() {
  const [scenes, setScenes] = useState<InteractiveScene[]>([])
  const [selectedScene, setSelectedScene] = useState<InteractiveScene | undefined>(undefined)

  useEffect(() => {
    const list = getAllScenes()
    setScenes(list)
    if (list.length > 0) {
      setSelectedScene(list[0])
    }
    fetchScenesFromServer().then((fresh) => {
      if (fresh && fresh.length > 0) {
        setScenes(fresh)
        setSelectedScene((prev) => fresh.find((s) => s.id === prev?.id) || fresh[0])
      }
    })
  }, [])

  return (
    <StudentAppShell activeNav="vocabulary" requireAuth={false}>
      <Head>
        <title>Taller de Vocabulario Visual | LinguaLife</title>
        <meta
          name="description"
          content="Explora escenas interactivas para aprender verbos y expresiones B2 en contexto."
        />
      </Head>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-5)' }}>
        <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--s-3)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)', flexWrap: 'wrap' }}>
            <Link href="/student" className={getButtonClassName('ghost', 'sm')}>
              <ArrowLeft size={15} strokeWidth={2.1} />
              <span>Volver al resumen</span>
            </Link>
            <Link href="/student/flashcards" className={getButtonClassName('soft', 'sm')}>
              <Layers size={15} strokeWidth={2.1} />
              <span>Ir a Flashcards</span>
            </Link>
          </div>

          <Badge variant="ok" icon={<Sparkles size={14} strokeWidth={2.1} />}>
            Taller de Vocabulario B2
          </Badge>
        </header>

        {scenes.length > 1 && (
          <div style={{ maxWidth: 340 }}>
            <SelectField
              label="Seleccionar escena"
              value={selectedScene?.id || ''}
              onChange={(e) => {
                const found = scenes.find((s) => s.id === e.target.value)
                if (found) setSelectedScene(found)
              }}
            >
              {scenes.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </SelectField>
          </div>
        )}

        <InteractiveSceneViewer scene={selectedScene} />
      </div>
    </StudentAppShell>
  )
}
