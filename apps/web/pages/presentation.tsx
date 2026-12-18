import Head from 'next/head'
import { useRouter } from 'next/router'
import { ThemeToggle } from '@/components/ThemeToggle'

export default function PresentationPage() {
  const router = useRouter()

  return (
    <>
      <Head>
        <title>LinguaLife — 3-Month Intensive Acceleration Presentation</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <div
        style={{
          position: 'fixed',
          top: '0.85rem',
          left: '0.85rem',
          right: '0.85rem',
          zIndex: 50,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pointerEvents: 'none',
        }}
      >
        <button
          type="button"
          onClick={() => (window.history.length > 1 ? router.back() : router.push('/dashboard'))}
          style={{
            pointerEvents: 'auto',
            background: 'rgba(13, 18, 28, 0.82)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            color: '#F8FAFC',
            padding: '0.45rem 0.9rem',
            borderRadius: '10px',
            fontSize: '0.84rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          ← Volver
        </button>
        <div style={{ pointerEvents: 'auto' }}>
          <ThemeToggle compact />
        </div>
      </div>
      <iframe
        src="/presentation.html"
        title="LinguaLife Presentation"
        style={{
          width: '100vw',
          height: '100vh',
          border: 'none',
          display: 'block',
          position: 'fixed',
          inset: 0,
          background: '#090a0f',
        }}
      />
    </>
  )
}
