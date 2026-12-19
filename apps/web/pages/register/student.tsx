import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { ArrowLeft, CheckCircle2, KeyRound, MessageCircle } from 'lucide-react'
import { LinguaLifeLogo } from '@/components/LinguaLifeLogo'
import { ThemeToggle } from '@/components/ThemeToggle'
import styles from '@/styles/Register.module.css'
import { COUNTRIES } from '@/lib/countries'

const GOALS = [
  { id: 'rectE12LwYtTeBoKV', name: 'General (English for Everyday Life)' },
  { id: 'recVYlMlMhHK9XGxo', name: 'Business (English for Career & Work)' },
  { id: 'recqioqL5XXSvMi4F', name: 'B2 to C1 (Advanced Mastery)' },
  { id: 'recG8y2MTbh8w1irB', name: 'Travel & Culture (English for the World)' },
  { id: 'recIiDTxgYE0NCkmW', name: 'Marketing & Digital World' }
]

const INTERESTS = [
  "Startups & Emprendimiento", "Marketing Digital & Redes", "Inversiones, Crypto & Finanzas",
  "Inteligencia Artificial & Tech", "Liderazgo & Gestión de Equipos", "Programación & Software",
  "Cine, Series & Streaming", "Música, Festivales & Conciertos", "Videojuegos & Gaming",
  "Literatura & Libros", "Arte, Diseño & Arquitectura", "Gastronomía & Cocina",
  "Fitness & Gym", "Yoga & Mindfulness", "Deportes", "Nutrición",
  "Noticias de Actualidad", "Historia & Política", "Ciencia"
]

const DAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
const HOURS = ['6am', '7am', '8am', '9am', '10am', '11am', '12pm', '1pm', '2pm', '3pm', '4pm', '5pm', '6pm', '7pm', '8pm']

export default function StudentRegistration() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [generatedPin, setGeneratedPin] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneCode: '+57',
    phoneNumber: '',
    country: 'Colombia',
    ageRange: '',
    goalId: '',
    interests: [] as string[],
    openToGroups: false,
    acceptTerms: false,
  })

  const [availability] = useState<boolean[][]>(
    () => Array.from({ length: HOURS.length }, () => Array(DAYS.length).fill(false))
  )

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [step])

  const handleNext = () => setStep((s) => s + 1)
  const handleBack = () => setStep((s) => s - 1)

  const toggleInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest]
    }))
  }

  const handleSubmit = async () => {
    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/register/student', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          phone: `${formData.phoneCode} ${formData.phoneNumber}`,
          timezone: COUNTRIES.find((c) => c.name === formData.country)?.timezone || 'UTC',
          availability: JSON.stringify(availability)
        })
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'No pudimos completar tu registro. Inténtalo de nuevo.')

      if (data.pin) setGeneratedPin(data.pin)
      setStep(5)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const progressPct = step === 5 ? 100 : Math.round((step / 3) * 100)
  const isNameInvalid = Boolean(formData.fullName && formData.fullName.trim().split(/\s+/).length < 2)

  return (
    <div className={styles.container}>
      <Head>
        <title>Registro Alumno | LinguaLife</title>
      </Head>

      <header className={styles.topBar}>
        <div className={styles.topBarLeft}>
          <Link href="/" aria-label="Inicio LinguaLife">
            <LinguaLifeLogo size="sm" />
          </Link>
          <Link href="/" className="ll-btn ll-btn--ghost ll-btn--sm">
            <ArrowLeft size={16} strokeWidth={2.1} />
            <span>Inicio</span>
          </Link>
        </div>

        <div className={styles.topBarRight}>
          <Link href="/login" className={styles.loginLink}>
            ¿Ya tienes PIN? Ingresar
          </Link>
          <ThemeToggle compact />
        </div>
      </header>

      <main className={styles.card}>
        {step <= 3 && (
          <div className={styles.progressWrap}>
            <div className={styles.progressMeta}>
              <span>Paso {step} de 3</span>
              <span>{progressPct}%</span>
            </div>
            <div className="ll-bar" role="progressbar" aria-valuenow={progressPct} aria-valuemin={0} aria-valuemax={100}>
              <div className="ll-bar__fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
        )}

        {error && (
          <div className="error-message" role="alert" style={{ marginBottom: 'var(--s-4)' }}>
            {error}
          </div>
        )}

        {step === 1 && (
          <div>
            <h1 className={styles.title}>Bienvenido a LinguaLife</h1>
            <p className={styles.subtitle}>Configura tu perfil en menos de dos minutos.</p>

            <div className={styles.formGroup}>
              <label htmlFor="student-fullname" className={styles.label}>Nombre completo</label>
              <input
                id="student-fullname"
                className={styles.input}
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Ej. Valentina Ríos"
                aria-invalid={isNameInvalid}
                required
              />
              {isNameInvalid && (
                <p className={styles.helpErr}>Ingresa nombre y apellido.</p>
              )}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="student-email" className={styles.label}>Correo electrónico</label>
              <input
                id="student-email"
                className={styles.input}
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="valentina@ejemplo.com"
              />
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup} style={{ flex: 1 }}>
                <label htmlFor="student-country" className={styles.label}>País de residencia</label>
                <select
                  id="student-country"
                  className={`${styles.input} ${styles.selectInput}`}
                  value={formData.country}
                  onChange={(e) => {
                    const c = COUNTRIES.find((x) => x.name === e.target.value)
                    setFormData({
                      ...formData,
                      country: e.target.value,
                      phoneCode: c ? c.code : formData.phoneCode
                    })
                  }}
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.name} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className={styles.formGroup} style={{ flex: 1.5 }}>
                <label htmlFor="student-phone" className={styles.label}>WhatsApp</label>
                <div className={styles.phoneWrapper}>
                  <input
                    aria-label="Código de país"
                    className={`${styles.input} ${styles.codeTyped}`}
                    value={formData.phoneCode}
                    onChange={(e) => setFormData({ ...formData, phoneCode: e.target.value })}
                  />
                  <input
                    id="student-phone"
                    className={styles.input}
                    style={{ flex: 1 }}
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    placeholder="320 000 0000"
                  />
                </div>
              </div>
            </div>

            <div className={styles.formGroup}>
              <span className={styles.label}>Rango de edad</span>
              <div className={styles.radioRow} role="radiogroup" aria-label="Rango de edad">
                <label className={`${styles.radioLabel} ${formData.ageRange === '4-13' ? styles.radioLabelActive : ''}`}>
                  <input
                    type="radio"
                    name="ageRange"
                    className={styles.radioInput}
                    checked={formData.ageRange === '4-13'}
                    onChange={() => setFormData({ ...formData, ageRange: '4-13' })}
                  />
                  Niños (4-13 años)
                </label>
                <label className={`${styles.radioLabel} ${formData.ageRange === '14+' ? styles.radioLabelActive : ''}`}>
                  <input
                    type="radio"
                    name="ageRange"
                    className={styles.radioInput}
                    checked={formData.ageRange === '14+'}
                    onChange={() => setFormData({ ...formData, ageRange: '14+' })}
                  />
                  Jóvenes / Adultos (14+)
                </label>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.termsLabel}>
                <input
                  type="checkbox"
                  className={styles.termsCheck}
                  checked={formData.acceptTerms}
                  onChange={(e) => setFormData({ ...formData, acceptTerms: e.target.checked })}
                />
                <span>
                  He leído y acepto los{' '}
                  <a href="/terms" target="_blank" rel="noreferrer" className={styles.inlineLink}>
                    Términos de Servicio
                  </a>{' '}
                  y la{' '}
                  <a href="/privacy" target="_blank" rel="noreferrer" className={styles.inlineLink}>
                    Política de Privacidad
                  </a>{' '}
                  (incluyendo el tratamiento de datos para el uso de WhatsApp e Inteligencia Artificial).
                </span>
              </label>
            </div>

            <div className={styles.footer}>
              <div />
              <button
                type="button"
                className="ll-btn"
                onClick={handleNext}
                disabled={
                  formData.fullName.trim().split(/\s+/).length < 2 ||
                  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) ||
                  !/^\d+$/.test(formData.phoneNumber.replace(/\s+/g, '')) ||
                  !formData.ageRange ||
                  !formData.acceptTerms
                }
              >
                Siguiente
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h1 className={styles.title}>Tu objetivo principal</h1>
            <p className={styles.subtitle}>¿Para qué necesitas mejorar tu inglés ahora mismo?</p>

            <div className={styles.radioGroup} role="radiogroup" aria-label="Objetivo principal">
              {GOALS.map((goal) => (
                <label
                  key={goal.id}
                  className={`${styles.radioLabel} ${formData.goalId === goal.id ? styles.radioLabelActive : ''}`}
                >
                  <input
                    type="radio"
                    name="goal"
                    className={styles.radioInput}
                    checked={formData.goalId === goal.id}
                    onChange={() => setFormData({ ...formData, goalId: goal.id })}
                  />
                  {goal.name}
                </label>
              ))}
            </div>

            <div className={styles.footer}>
              <button type="button" className="ll-btn ll-btn--ghost" onClick={handleBack}>
                Atrás
              </button>
              <button
                type="button"
                className="ll-btn"
                onClick={handleNext}
                disabled={!formData.goalId}
              >
                Siguiente
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h1 className={styles.title}>¿De qué te gusta hablar?</h1>
            <p className={styles.subtitle}>
              Selecciona al menos 5 temas que te interesen para personalizar tus clases.
            </p>

            <div className={styles.interestsGrid}>
              {INTERESTS.map((interest) => {
                const isSelected = formData.interests.includes(interest)
                return (
                  <button
                    key={interest}
                    type="button"
                    aria-pressed={isSelected}
                    className={`${styles.interestBtn} ${isSelected ? styles.interestBtnActive : ''}`}
                    onClick={() => toggleInterest(interest)}
                  >
                    {interest}
                  </button>
                )
              })}
            </div>

            <p className={`${styles.counterNote} ${formData.interests.length >= 5 ? styles.counterNoteOk : ''}`}>
              {formData.interests.length} / 5 temas mínimos seleccionados
            </p>

            <div className={styles.footer}>
              <button type="button" className="ll-btn ll-btn--ghost" onClick={handleBack}>
                Atrás
              </button>
              <button
                type="button"
                className="ll-btn"
                onClick={handleSubmit}
                disabled={loading || formData.interests.length < 5}
              >
                {loading
                  ? 'Registrando...'
                  : formData.interests.length < 5
                    ? `Selecciona ${5 - formData.interests.length} más`
                    : 'Finalizar registro'}
              </button>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className={styles.successWrap}>
            <div className={styles.successIconBox}>
              <CheckCircle2 size={28} strokeWidth={2.1} />
            </div>
            <h1 className={styles.title}>Registro exitoso</h1>

            {generatedPin && (
              <div className={styles.pinCard}>
                <p className={styles.pinNote}>Tu PIN de acceso es:</p>
                <p className={styles.pinCode}>{generatedPin}</p>
                <p className={styles.pinNote}>
                  Guárdalo en un lugar seguro. Lo necesitarás para iniciar sesión.
                </p>
              </div>
            )}

            <p className={styles.subtitle}>
              Recibimos tu información y generamos tu PIN. Ya puedes ingresar a tu portal o escribirle a tu asesor para activar tus clases privadas.
            </p>

            <div className={styles.successActions}>
              <button
                type="button"
                className="ll-btn"
                onClick={() => router.push('/login')}
              >
                <KeyRound size={18} strokeWidth={2.1} />
                <span>Acceder a mi portal con PIN</span>
              </button>

              <a
                href={`https://wa.me/573210000000?text=Hola,%20acabo%20de%20registrarme%20en%20LinguaLife%20con%20el%20PIN%20${generatedPin || ''}`}
                target="_blank"
                rel="noreferrer"
                className="ll-btn ll-btn--jade"
              >
                <MessageCircle size={18} strokeWidth={2.1} />
                <span>Abrir WhatsApp con mi asesor</span>
              </a>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
