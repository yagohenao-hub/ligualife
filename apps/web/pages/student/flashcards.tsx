import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { FlashcardViewer } from '@/components/FlashcardViewer'
import { ThemeToggle } from '@/components/ThemeToggle'
import { getAllFlashcardPacks, fetchFlashcardPacksFromServer, FlashcardPack } from '@/lib/flashcards'
import styles from '@/styles/Landing.module.css'

export default function StudentFlashcardsPage() {
  const router = useRouter()
  const [packs, setPacks] = useState<FlashcardPack[]>([])
  const [selectedPack, setSelectedPack] = useState<FlashcardPack | undefined>(undefined)

  useEffect(() => {
    const qPackId = router.query.packId as string | undefined
    const list = getAllFlashcardPacks()
    setPacks(list)
    if (list.length > 0) {
      const match = qPackId ? list.find(p => p.id === qPackId) : list[0]
      setSelectedPack(match || list[0])
    }

    fetchFlashcardPacksFromServer().then(fresh => {
      if (fresh && fresh.length > 0) {
        setPacks(fresh)
        setSelectedPack(prev => {
          if (qPackId) {
            const byQuery = fresh.find(p => p.id === qPackId)
            if (byQuery) return byQuery
          }
          return fresh.find(p => p.id === prev?.id) || fresh[0]
        })
      }
    })
  }, [router.query.packId])

  return (
    <>
      <Head>
        <title>Flashcards Conceptuales | LinguaLife</title>
        <meta name="description" content="Aprende familias de palabras, polisemia y conceptos avanzados en inglés con tarjetas visuales e interactivas." />
      </Head>

      <div style={{ minHeight: '100vh', padding: '1.25rem 1rem 3rem', maxWidth: '960px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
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
              <span style={{ fontSize: '0.78rem', color: 'var(--accent-purple)', background: 'rgba(140, 49, 197, 0.12)', border: '1px solid rgba(140, 49, 197, 0.28)', padding: '0.32rem 0.75rem', borderRadius: '999px', fontWeight: 700 }}>
                🃏 Vocabulario Conceptual
              </span>
            </div>

            <ThemeToggle />
          </div>

          <FlashcardViewer pack={selectedPack} packs={packs} />
      </div>
    </>
  )
}
