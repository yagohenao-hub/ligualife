import { useState } from 'react'
import { useRouter } from 'next/router'
import { PinInput } from '@/components/PinInput'
import { LinguaLifeLogo } from '@/components/LinguaLifeLogo'
import { ModalDialog } from '@/components/ui'
import { useAppContext } from '@/context/AppContext'
import styles from '@/styles/Home.module.css'

interface LoginModalProps {
  isOpen: boolean
  onClose: () => void
}

export function LoginModal({ isOpen, onClose }: LoginModalProps) {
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
    <ModalDialog
      open={isOpen}
      onClose={onClose}
      title="Acceso a LinguaLife"
      subtitle="Introduce tu PIN de estudiante o profesor."
      size="sm"
    >
      <div className={styles.logoWrap}>
        <LinguaLifeLogo size="sm" />
      </div>

      {error && (
        <div className={styles.errorMessage} role="alert">
          {error}
        </div>
      )}

      <PinInput onSubmit={handlePin} loading={loading} />
    </ModalDialog>
  )
}
