import { useState, useEffect, useRef } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  DollarSign,
  FileText,
  Image as ImageIcon,
  Upload,
} from 'lucide-react'
import { LinguaLifeLogo } from '@/components/LinguaLifeLogo'
import { ThemeToggle } from '@/components/ThemeToggle'
import styles from '@/styles/Register.module.css'
import { COUNTRIES } from '@/lib/countries'

const INTERESTS = [
  "Startups & Emprendimiento", "Marketing Digital & Redes", "Inversiones, Crypto & Finanzas",
  "Inteligencia Artificial & Tech", "Liderazgo & Gestión de Equipos", "Programación & Software",
  "Cine, Series & Streaming", "Música, Festivales & Conciertos", "Videojuegos & Gaming",
  "Literatura & Libros", "Arte, Diseño & Arquitectura", "Gastronomía & Cocina",
  "Fitness & Gym", "Yoga & Mindfulness", "Deportes", "Nutrición",
  "Noticias de Actualidad", "Historia & Política", "Ciencia"
]

const ID_TYPES = [
  "Cédula de Ciudadanía",
  "Cédula de Extranjería",
  "Pasaporte",
  "NIT",
  "Tarjeta de Identidad",
  "Permiso por Protección Temporal (PPT)",
]

const DAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
const HOURS = ['6am', '7am', '8am', '9am', '10am', '11am', '12pm', '1pm', '2pm', '3pm', '4pm', '5pm', '6pm', '7pm', '8pm']
const HOURLY_RATE_COP = 30000

export default function TeacherRegistration() {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneCode: '+57',
    phoneNumber: '',
    country: 'Colombia',
    idType: '',
    idNumber: '',
    llaveBreB: false,
    llave: '',
    bankName: '',
    accountType: '',
    accountNumber: '',
    interests: [] as string[],
    ssDocumentData: '',
    ssDocumentName: '',
    ssDocumentType: '',
  })

  const [availability, setAvailability] = useState<boolean[][]>(
    () => Array.from({ length: HOURS.length }, () => Array(DAYS.length).fill(false))
  )
  const [communityAvail, setCommunityAvail] = useState<{ teachersCover: number[][], studentDemand: number[][] } | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [dragValue, setDragValue] = useState(false)

  useEffect(() => {
    const handleUp = () => setIsDragging(false)
    window.addEventListener('mouseup', handleUp)
    return () => window.removeEventListener('mouseup', handleUp)
  }, [])

  useEffect(() => {
    if (step === 3 && !communityAvail) {
      fetch('/api/register/community-availability')
        .then((res) => res.json())
        .then(setCommunityAvail)
        .catch(console.error)
    }
  }, [step, communityAvail])

  function updateCell(row: number, col: number, value: boolean) {
    setAvailability((prev) => {
      if (prev[row][col] === value) return prev
      const next = prev.map((r) => [...r])
      next[row][col] = value
      return next
    })
  }

  function handleMouseDown(row: number, col: number) {
    const newValue = !availability[row][col]
    setDragValue(newValue)
    setIsDragging(true)
    updateCell(row, col, newValue)
  }

  function handleMouseEnter(row: number, col: number) {
    if (isDragging) {
      updateCell(row, col, dragValue)
    }
  }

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

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 10 * 1024 * 1024) {
      setError('El archivo supera los 10 MB permitidos. Elige un archivo más liviano.')
      return
    }
    setError(null)
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result as string
      const base64 = result.split(',')[1] || ''
      setFormData((prev) => ({
        ...prev,
        ssDocumentData: base64,
        ssDocumentName: file.name,
        ssDocumentType: file.type,
      }))
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = async () => {
    setLoading(true)
    setError(null)

    let bankData: Record<string, string> = { ID: formData.idNumber, IDType: formData.idType }
    if (formData.llaveBreB) {
      bankData = { ...bankData, Key: formData.llave, Type: 'Llave Bre-B' }
    } else {
      bankData = {
        ...bankData,
        Bank: formData.bankName,
        AccountType: formData.accountType,
        AccountNumber: formData.accountNumber,
      }
    }

    try {
      const res = await fetch('/api/register/teacher', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          phone: `${formData.phoneCode} ${formData.phoneNumber}`,
          timezone: COUNTRIES.find((c) => c.name === formData.country)?.timezone || 'UTC',
          bankDetails: JSON.stringify(bankData, null, 2),
          availability: JSON.stringify(availability),
        })
      })

      const data = await res.json()
      if (!res.ok) {
        const detail = data.details?.error?.message || data.details?.message || ''
        throw new Error(detail || data.error || 'No pudimos enviar tu postulación. Inténtalo de nuevo.')
      }

      setStep(6)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const selectedSlots = availability.flat().filter(Boolean).length
  const monthlyEstimate = selectedSlots * HOURLY_RATE_COP * 4
  const progressPct = step === 6 ? 100 : Math.round((step / 5) * 100)
  const isNameInvalid = Boolean(formData.name && formData.name.trim().split(/\s+/).length < 2)

  return (
    <div className={styles.container}>
      <Head>
        <title>Registro Profesor | LinguaLife</title>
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
        {step <= 5 && (
          <div className={styles.progressWrap}>
            <div className={styles.progressMeta}>
              <span>Paso {step} de 5</span>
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

        {/* STEP 1: Datos personales */}
        {step === 1 && (
          <div>
            <h1 className={styles.title}>Postulación a Profesor</h1>
            <p className={styles.subtitle}>Cuéntanos sobre ti para iniciar tu proceso de onboarding.</p>

            <div className={styles.formGroup}>
              <label htmlFor="teacher-name" className={styles.label}>Nombre completo</label>
              <input
                id="teacher-name"
                className={styles.input}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ej. Camila Rodríguez Torres"
                aria-invalid={isNameInvalid}
                required
              />
              {isNameInvalid && (
                <p className={styles.helpErr}>Ingresa nombre y apellido.</p>
              )}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="teacher-email" className={styles.label}>Correo electrónico</label>
              <input
                id="teacher-email"
                className={styles.input}
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="profesor@ejemplo.com"
              />
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup} style={{ flex: 1 }}>
                <label htmlFor="teacher-country" className={styles.label}>País de residencia</label>
                <select
                  id="teacher-country"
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
                <label htmlFor="teacher-phone" className={styles.label}>WhatsApp</label>
                <div className={styles.phoneWrapper}>
                  <input
                    aria-label="Código de país"
                    className={`${styles.input} ${styles.codeTyped}`}
                    value={formData.phoneCode}
                    onChange={(e) => setFormData({ ...formData, phoneCode: e.target.value })}
                  />
                  <input
                    id="teacher-phone"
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

            <div className={styles.footer}>
              <div />
              <button
                type="button"
                className="ll-btn"
                onClick={handleNext}
                disabled={
                  formData.name.trim().split(/\s+/).length < 2 ||
                  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) ||
                  !/^\d+$/.test(formData.phoneNumber.replace(/\s+/g, ''))
                }
              >
                Siguiente
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Intereses */}
        {step === 2 && (
          <div>
            <h1 className={styles.title}>Tus intereses</h1>
            <p className={styles.subtitle}>
              Selecciona mínimo 5 temas que te apasionen para conectarte con los mejores alumnos.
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
              {formData.interests.length} / 5 seleccionados mínimo
            </p>

            <div className={styles.footer}>
              <button type="button" className="ll-btn ll-btn--ghost" onClick={handleBack}>Atrás</button>
              <button
                type="button"
                className="ll-btn"
                onClick={handleNext}
                disabled={formData.interests.length < 5}
              >
                Siguiente
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Disponibilidad + calculadora */}
        {step === 3 && (
          <div>
            <h1 className={styles.title}>Disponibilidad semanal</h1>
            <p className={styles.subtitle}>Selecciona los bloques horarios que puedes dedicar a LinguaLife.</p>

            {communityAvail && (
              <div className={styles.legendList}>
                <div className={styles.legendItem}>
                  <span className={styles.legendSwatchGlobal} />
                  <span>Sugerido (alta cobertura)</span>
                </div>
                <div className={styles.legendItem}>
                  <span className={styles.legendSwatchDemand} />
                  <span>Prioritario (alumnos esperando en este horario)</span>
                </div>
              </div>
            )}

            <div className={styles.availGrid}>
              <div className={styles.availDayRow}>
                <div className={styles.availHourLabel} />
                {DAYS.map((d) => (
                  <div key={d} className={styles.availDayLabel}>{d}</div>
                ))}
              </div>
              {HOURS.map((hour, row) => (
                <div key={hour} className={styles.availDayRow}>
                  <div className={styles.availHourLabel}>{hour}</div>
                  {DAYS.map((day, col) => {
                    const isSelected = availability[row]?.[col]
                    const teacherCount = communityAvail?.teachersCover[row]?.[col] || 0
                    const studentWaiting = communityAvail?.studentDemand[row]?.[col] || 0

                    let hintClass = ''
                    if (studentWaiting > 0) hintClass = styles.availCellDemand
                    else if (teacherCount > 0) hintClass = styles.availCellGlobal

                    return (
                      <button
                        key={col}
                        type="button"
                        aria-pressed={isSelected}
                        aria-label={`${day} ${hour}`}
                        className={`${styles.availCell} ${isSelected ? styles.availCellSelected : ''} ${hintClass}`}
                        onMouseDown={() => handleMouseDown(row, col)}
                        onMouseEnter={() => handleMouseEnter(row, col)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            updateCell(row, col, !isSelected)
                          }
                        }}
                        title={`${teacherCount} profesores activos, ${studentWaiting} alumnos esperando`}
                      />
                    )
                  })}
                </div>
              ))}
            </div>

            {selectedSlots > 0 && (
              <div className={styles.incomeCalc}>
                <div className={styles.incomeCalcRow}>
                  <span className={styles.incomeCalcLabel}>
                    <Clock size={16} strokeWidth={2.1} />
                    Bloques seleccionados
                  </span>
                  <strong className={styles.incomeCalcValue}>{selectedSlots} hrs/semana</strong>
                </div>
                <div className={styles.incomeCalcRow}>
                  <span className={styles.incomeCalcLabel}>
                    <DollarSign size={16} strokeWidth={2.1} />
                    Ingreso máximo estimado
                  </span>
                  <strong className={styles.incomeCalcValue}>
                    ~${monthlyEstimate.toLocaleString('es-CO')} COP/mes
                  </strong>
                </div>
                <p className={styles.incomeCalcFoot}>
                  Si todos tus bloques se llenan. Basado en ${HOURLY_RATE_COP.toLocaleString('es-CO')} COP/hora.
                </p>
              </div>
            )}

            <div className={styles.footer}>
              <button type="button" className="ll-btn ll-btn--ghost" onClick={handleBack}>Atrás</button>
              <button
                type="button"
                className="ll-btn"
                onClick={handleNext}
                disabled={loading || availability.flat().every((v) => !v)}
              >
                Siguiente
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Seguridad Social */}
        {step === 4 && (
          <div>
            <h1 className={styles.title}>Documentación de Seguridad Social</h1>
            <p className={styles.subtitle}>
              La SS es obligatoria y se renueva mensualmente. Súbela ahora para comenzar sin contratiempos.
            </p>

            <div className={styles.formGroup}>
              <span className={styles.label}>Sube tu documento SS (imagen o PDF)</span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,application/pdf"
                style={{ display: 'none' }}
                onChange={handleFileUpload}
              />

              <button
                type="button"
                className={`${styles.fileDropZone} ${formData.ssDocumentName ? styles.fileDropZoneActive : ''}`}
                onClick={() => fileInputRef.current?.click()}
              >
                {formData.ssDocumentName ? (
                  <>
                    {formData.ssDocumentType === 'application/pdf'
                      ? <FileText size={24} strokeWidth={2.1} />
                      : <ImageIcon size={24} strokeWidth={2.1} />}
                    <strong style={{ wordBreak: 'break-all' }}>{formData.ssDocumentName}</strong>
                    <span className="ll-badge ll-badge--ok">
                      <Check size={14} strokeWidth={2.1} />
                      Archivo listo para subir
                    </span>
                    <span className={styles.pinNote}>Haz clic si deseas reemplazarlo</span>
                  </>
                ) : (
                  <>
                    <Upload size={24} strokeWidth={2.1} />
                    <strong>Haz clic para subir tu documento</strong>
                    <span className={styles.pinNote}>Imagen (JPG, PNG) o PDF · Máx. 10 MB</span>
                  </>
                )}
              </button>
            </div>

            <div className={`${styles.callout} ${styles.calloutOk}`}>
              <Calendar size={18} strokeWidth={2.1} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong>Vencimiento automático:</strong> la fecha de vencimiento de tu SS se calculará como 30 días desde tu activación como profesor y se requerirá cada mes. Recibirás un aviso 3 días antes de vencer.
              </span>
            </div>

            <div className={`${styles.callout} ${styles.calloutWarn}`}>
              <AlertTriangle size={18} strokeWidth={2.1} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong>Importante:</strong> sin la SS activa no podrás dar clases el siguiente mes. Puedes continuar ahora y subirla después desde tu Studio.
              </span>
            </div>

            <div className={styles.footer}>
              <button type="button" className="ll-btn ll-btn--ghost" onClick={handleBack}>Atrás</button>
              <button type="button" className="ll-btn" onClick={handleNext}>
                Siguiente
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: Datos de pago */}
        {step === 5 && (
          <div>
            <h1 className={styles.title}>Datos de pago</h1>
            <p className={styles.subtitle}>¿A dónde enviaremos tus pagos por las clases?</p>

            <div className={styles.formRow}>
              <div className={styles.formGroup} style={{ flex: 1 }}>
                <label htmlFor="teacher-idtype" className={styles.label}>Tipo de documento</label>
                <select
                  id="teacher-idtype"
                  className={`${styles.input} ${styles.selectInput}`}
                  value={formData.idType}
                  onChange={(e) => setFormData({ ...formData, idType: e.target.value })}
                >
                  <option value="">Selecciona...</option>
                  {ID_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className={styles.formGroup} style={{ flex: 1.4 }}>
                <label htmlFor="teacher-idnum" className={styles.label}>Número de documento</label>
                <input
                  id="teacher-idnum"
                  className={styles.input}
                  value={formData.idNumber}
                  onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })}
                  placeholder="Ej. 1020345678"
                />
              </div>
            </div>

            <div className={styles.toggleCard}>
              <span className={styles.label} style={{ marginBottom: 0 }}>Tengo Llave Bre-B</span>
              <label className={styles.toggleSwitch}>
                <input
                  type="checkbox"
                  checked={formData.llaveBreB}
                  onChange={(e) => setFormData({ ...formData, llaveBreB: e.target.checked })}
                />
                <span className={styles.toggleSlider} />
              </label>
            </div>

            {formData.llaveBreB ? (
              <div className={styles.formGroup}>
                <label htmlFor="teacher-llave" className={styles.label}>Número de celular Bre-B</label>
                <input
                  id="teacher-llave"
                  className={styles.input}
                  value={formData.llave}
                  onChange={(e) => setFormData({ ...formData, llave: e.target.value })}
                  placeholder="Ej. 3201234567"
                />
              </div>
            ) : (
              <>
                <div className={styles.formGroup}>
                  <label htmlFor="teacher-bank" className={styles.label}>Nombre del banco</label>
                  <select
                    id="teacher-bank"
                    className={`${styles.input} ${styles.selectInput}`}
                    value={formData.bankName}
                    onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                  >
                    <option value="">Selecciona el banco...</option>
                    <option value="Bancolombia">Bancolombia</option>
                    <option value="Nequi">Nequi</option>
                    <option value="Davivienda">Davivienda</option>
                    <option value="Daviplata">Daviplata</option>
                    <option value="Nu Colombia">Nu (Nubank)</option>
                    <option value="Lulo Bank">Lulo Bank</option>
                    <option value="Banco de Bogotá">Banco de Bogotá</option>
                    <option value="BBVA Colombia">BBVA</option>
                    <option value="Banco de Occidente">Banco de Occidente</option>
                    <option value="Banco Popular">Banco Popular</option>
                    <option value="Scotiabank Colpatria">Scotiabank Colpatria</option>
                    <option value="Banco Agrario">Banco Agrario</option>
                    <option value="Itaú">Itaú</option>
                    <option value="Banco Falabella">Banco Falabella</option>
                    <option value="Dale">Dale</option>
                    <option value="Movii">Movii</option>
                    <option value="Otro">Otro Banco / Entidad</option>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="teacher-account-type" className={styles.label}>Tipo de cuenta</label>
                  <select
                    id="teacher-account-type"
                    className={`${styles.input} ${styles.selectInput}`}
                    value={formData.accountType}
                    onChange={(e) => setFormData({ ...formData, accountType: e.target.value })}
                  >
                    <option value="">Selecciona...</option>
                    <option value="Ahorros">Ahorros</option>
                    <option value="Corriente">Corriente</option>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="teacher-account-num" className={styles.label}>Número de cuenta</label>
                  <input
                    id="teacher-account-num"
                    className={styles.input}
                    value={formData.accountNumber}
                    onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                    placeholder="Ej. 69812345678"
                  />
                </div>
              </>
            )}

            <div className={styles.footer}>
              <button type="button" className="ll-btn ll-btn--ghost" onClick={handleBack}>Atrás</button>
              <button
                type="button"
                className="ll-btn"
                onClick={handleSubmit}
                disabled={
                  loading ||
                  !formData.idType ||
                  !formData.idNumber ||
                  (formData.llaveBreB ? !formData.llave : !formData.accountNumber)
                }
              >
                {loading ? 'Enviando...' : 'Finalizar registro'}
              </button>
            </div>
          </div>
        )}

        {/* STEP 6: Confirmación */}
        {step === 6 && (
          <div className={styles.successWrap}>
            <div className={styles.successIconBox}>
              <CheckCircle2 size={28} strokeWidth={2.1} />
            </div>
            <h1 className={styles.title}>Aplicación enviada</h1>
            <p className={styles.subtitle}>
              Estudiaremos tu perfil y nos pondremos en contacto contigo. Al aprobarse, recibirás tu PIN para acceder al portal docente.
            </p>
            <div className={styles.successActions}>
              <Link href="/" className="ll-btn ll-btn--ghost">
                Volver al inicio
              </Link>
              <Link href="/login" className="ll-btn">
                Ir a iniciar sesión
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
