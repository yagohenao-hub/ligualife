import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { ArrowLeft, Layers } from 'lucide-react'
import { StudentAppShell } from '@/components/student/StudentAppShell'
import { FlashcardViewer } from '@/components/FlashcardViewer'
import { Badge, getButtonClassName } from '@/components/ui'
import { getAllFlashcardPacks, fetchFlashcardPacksFromServer, FlashcardPack } from '@/lib/flashcards'

export default function StudentFlashcardsPage() {
  const router = useRouter()
  const [packs, setPacks] = useState<FlashcardPack[]>([])
  const [selectedPack, setSelectedPack] = useState<FlashcardPack | undefined>(undefined)

  useEffect(() => {
    const qPackId = router.query.packId as string | undefined
    const list = getAllFlashcardPacks()
    setPacks(list)
    if (list.length > 0) {
      const match = qPackId ? list.find((p) => p.id === qPackId) : list[0]
      setSelectedPack(match || list[0])
    }

    fetchFlashcardPacksFromServer().then((fresh) => {
      if (fresh && fresh.length > 0) {
        setPacks(fresh)
        setSelectedPack((prev) => {
          if (qPackId) {
            const byQuery = fresh.find((p) => p.id === qPackId)
            if (byQuery) return byQuery
          }
          return fresh.find((p) => p.id === prev?.id) || fresh[0]
        })
      }
    })
  }, [router.query.packId])

  void packs

  return (
    <StudentAppShell activeNav="vocabulary" requireAuth={false}>
      <Head>
        <title>Flashcards Conceptuales | LinguaLife</title>
        <meta
          name="description"
          content="Aprende familias de palabras, polisemia y conceptos avanzados en inglés con tarjetas visuales e interactivas."
        />
      </Head>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-5)' }}>
        <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--s-3)' }}>
          <Link href="/student" className={getButtonClassName('ghost', 'sm')}>
            <ArrowLeft size={15} strokeWidth={2.1} />
            <span>Volver al resumen</span>
          </Link>

          <Badge variant="ai" icon={<Layers size={14} strokeWidth={2.1} />}>
            Vocabulario Conceptual
          </Badge>
        </header>

        <FlashcardViewer pack={selectedPack} />
      </div>
    </StudentAppShell>
  )
}
