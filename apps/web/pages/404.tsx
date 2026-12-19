import Head from 'next/head'
import Link from 'next/link'
import { ArrowLeft, Compass } from 'lucide-react'
import { FloatingHeader } from '@/components/domain'
import { EmptyState, Tile, getButtonClassName } from '@/components/ui'

export default function Custom404Page() {
  return (
    <div style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column' }}>
      <Head>
        <title>Página no encontrada | LinguaLife</title>
      </Head>

      <FloatingHeader ctaHref="/login" ctaLabel="Entrar" />

      <main
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 'var(--s-6) var(--s-4)',
        }}
      >
        <Tile padding="lg" style={{ width: '100%', maxWidth: 460 }}>
          <EmptyState
            icon={<Compass size={26} strokeWidth={2.1} />}
            title="No encontramos esta página"
            description="El enlace pudo haber cambiado o ya no está disponible. Vuelve al inicio o entra a tu portal."
            action={
              <div style={{ display: 'flex', gap: 'var(--s-2)', flexWrap: 'wrap', justifyContent: 'center' }}>
                <Link href="/" className={getButtonClassName('primary', 'sm')}>
                  <ArrowLeft size={15} strokeWidth={2.1} />
                  <span>Ir al inicio</span>
                </Link>
                <Link href="/login" className={getButtonClassName('ghost', 'sm')}>
                  <span>Acceder con PIN</span>
                </Link>
              </div>
            }
          />
        </Tile>
      </main>
    </div>
  )
}
