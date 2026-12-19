import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { ArrowLeft } from 'lucide-react'
import { PinInput } from '@/components/PinInput'
import { LinguaLifeLogo } from '@/components/LinguaLifeLogo'
import { ThemeToggle } from '@/components/ThemeToggle'
import { useAppContext } from '@/context/AppContext'
import styles from '@/styles/Home.module.css'

export default function DirectLoginPage() {
  const router = useRouter()
  const { setAppState } = useAppContext()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handlePin(pin: string) {
    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/validate-unified', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin }),
      })
      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'No reconocimos ese PIN. Revísalo e inténtalo de nuevo.')
        return
      }

      if (data.role === 'teacher') {
        const session = { teacherId: data.teacherId, name: data.name }
        sessionStorage.setItem('lingualife_session', JSON.stringify(session))
        setAppState({ teacher: { id: data.teacherId, name: data.name } })
        router.push('/dashboard')
      } else if (data.role === 'student') {
        const serialized = JSON.stringify(data)
        sessionStorage.setItem('ll_student', serialized)
        try { localStorage.setItem('ll_student', serialized) } catch {}
        router.push('/student')
      }
    } catch {
      setError('No pudimos validar tu PIN. Revisa tu conexión e inténtalo de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Head>
        <title>Acceso por PIN | LinguaLife</title>
      </Head>
      <main className={styles.container}>
        <div className={styles.topRight}>
          <ThemeToggle compact />
        </div>

        <section className={styles.card} aria-labelledby="login-heading">
          <div className={styles.logoWrap}>
            <LinguaLifeLogo size="md" />
          </div>
          <h1 id="login-heading" className={styles.title}>Inicia sesión</h1>
          <p className={styles.subtitle}>Introduce tu PIN de estudiante o profesor para entrar a tu portal.</p>

          {error && (
            <div className={styles.errorMessage} role="alert">
              {error}
            </div>
          )}

          <PinInput onSubmit={handlePin} loading={loading} />

          <div className={styles.footerLinks}>
            <Link href="/register/student" className={styles.registerLink}>
              ¿Aún no tienes cuenta? Regístrate aquí
            </Link>
            <Link href="/" className={styles.backLink}>
              <ArrowLeft size={16} strokeWidth={2.1} />
              <span>Volver al inicio</span>
            </Link>
          </div>
        </section>
      </main>
    </>
  )
}
