import Head from 'next/head'
import Link from 'next/link'
import { LinguaLifeLogo } from '@/components/LinguaLifeLogo'
import { ThemeToggle } from '@/components/ThemeToggle'
import styles from '@/styles/Legal.module.css'

const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'soporte@lingualife.co'

export default function Terms() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Términos de Servicio | LinguaLife</title>
      </Head>

      <div className={styles.topbar}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <LinguaLifeLogo size="sm" />
        </Link>
        <div className={styles.topbarRight}>
          <ThemeToggle />
          <Link href="/" className={styles.backLink}>← Volver al inicio</Link>
        </div>
      </div>

      <article className={styles.content}>
        <h1>Términos y Condiciones de Servicio</h1>
        <p className={styles.updated}>Última actualización: Noviembre 2026 · LinguaLife (Educación Informal / Entrenamiento Privado de Idiomas)</p>

        <div className={styles.highlightBox}>
          <strong>Resumen claro:</strong> Tu cupo incluye sesiones 1-a-1 en vivo, acceso al portal interactivo y acompañamiento por WhatsApp (Pocket Coach IA). Las cancelaciones con más de 24h generan un Token de reposición; una vez iniciado el ciclo mensual o paquete, no aplican reembolsos.
        </div>

        <h2>1. Aceptación y Naturaleza del Servicio</h2>
        <p>Al matricularte o utilizar la plataforma LinguaLife aceptas estos términos. LinguaLife presta servicios de entrenamiento personalizado de inglés en modalidad de educación informal (tutorías 1-a-1 en vivo + práctica asistida por IA en plataforma web y WhatsApp).</p>

        <h2>2. Pagos, Vigencia de Ciclos y Política de No Reembolso</h2>
        <ul>
          <li><strong>Activación:</strong> El acceso a clases en vivo, plataforma y Pocket Coach se habilita tras la confirmación del pago del plan seleccionado (Regular Mensual, Intensivo o Fast-Track).</li>
          <li><strong>No reembolso:</strong> Una vez iniciado el ciclo mensual o activado el paquete contratado, <strong>no se realizan reembolsos totales ni parciales</strong> por desistimiento o falta de uso del estudiante.</li>
          <li><strong>Caducidad:</strong> Las clases y tokens de reposición deben consumirse dentro de la vigencia del ciclo contratado (30, 45 o 90 días según plan).</li>
        </ul>

        <h2>3. Cancelación, Reagendamiento y Tokens de Reposición (Regla 24h)</h2>
        <ul>
          <li><strong>Con más de 24 horas de anticipación:</strong> Si cancelas o reprogramas desde tu portal con al menos <strong>24 horas</strong> de antelación, recibirás automáticamente <strong>+1 Token de Reposición</strong> para reagendar en otro horario disponible del docente dentro del mismo ciclo.</li>
          <li><strong>Con menos de 24 horas:</strong> Cancelaciones tardías o inasistencias consumen la clase programada sin derecho a token ni reposición.</li>
          <li><strong>Tolerancia de espera:</strong> El profesor esperará hasta <strong>15 minutos</strong> en la sala virtual; transcurrido ese tiempo, la sesión se registra como impartida.</li>
        </ul>

        <h2>4. Propiedad Intelectual</h2>
        <p>Todos los contenidos, guías, bancos de vocabulario, ejercicios interactivos, arquitectura pedagógica y software de LinguaLife son propiedad intelectual exclusiva de LinguaLife. Queda prohibida su reproducción, reventa o distribución comercial sin autorización escrita.</p>

        <h2>5. Conducta y Uso Adecuado</h2>
        <p>El estudiante se compromete a mantener trato respetuoso con su docente y a utilizar el Pocket Coach de WhatsApp exclusivamente para su práctica personal del idioma, sin automatizaciones externas ni abuso del sistema.</p>

        <h2>6. Contacto</h2>
        <p>Para soporte administrativo o solicitudes sobre tu cuenta, escríbenos a <a href={`mailto:${SUPPORT_EMAIL}`} className={styles.emailLink}>{SUPPORT_EMAIL}</a>.</p>

        <div className={styles.legalFooter}>
          <Link href="/privacy" className={styles.backLink}>Ver Política de Privacidad →</Link>
          <Link href="/" className={styles.backLink}>← Volver al inicio</Link>
        </div>
      </article>
    </div>
  )
}
