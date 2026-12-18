import Head from 'next/head'
import Link from 'next/link'
import { LinguaLifeLogo } from '@/components/LinguaLifeLogo'
import { ThemeToggle } from '@/components/ThemeToggle'
import styles from '@/styles/Legal.module.css'

const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'soporte@lingualife.co'

export default function Privacy() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Política de Privacidad y Hábeas Data | LinguaLife</title>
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
        <h1>Política de Privacidad y Tratamiento de Datos</h1>
        <p className={styles.updated}>Última actualización: Noviembre 2026 · Cumplimiento Ley 1581 de 2012 (Colombia)</p>

        <h2>1. Responsable y Finalidad de la Información</h2>
        <p>LinguaLife recopila datos personales básicos (nombre, correo electrónico, número de WhatsApp, zona horaria, nivel e intereses de aprendizaje) suministrados voluntariamente al registrarte o solicitar tu Hoja de Ruta, en estricto cumplimiento de la <strong>Ley Estatutaria 1581 de 2012</strong> (Hábeas Data).</p>

        <h2>2. Uso de WhatsApp (Pocket Coach) y Notificaciones</h2>
        <p>Al registrarte o iniciar conversación por WhatsApp, autorizas a LinguaLife a enviarte recordatorios de clase, alertas de saldo/tokens y micro-retos diarios de práctica mediante nuestro asistente automatizado <strong>Pocket Coach</strong> (operado sobre Evolution API). Puedes solicitar pausar o desactivar los mensajes en cualquier momento.</p>

        <h2>3. Procesamiento con Inteligencia Artificial</h2>
        <p>Los textos y notas de voz enviados durante tus ejercicios en plataforma o Pocket Coach son procesados mediante la API de <strong>Google Gemini</strong> únicamente para corregir errores, adaptar vocabulario y generar retroalimentación pedagógica. No enviamos datos financieros ni contraseñas a modelos de IA.</p>

        <h2>4. Almacenamiento y Seguridad</h2>
        <p>Tu historial académico, sesiones, progreso y credenciales de acceso se almacenan de forma segura en infraestructura gestionada sobre <strong>PostgreSQL (Supabase)</strong> y despliegue web en <strong>Vercel</strong>. Nunca vendemos ni cedemos tus datos a terceros para fines publicitarios.</p>

        <h2>5. Derechos del Titular (Hábeas Data)</h2>
        <p>Puedes ejercer en cualquier momento tus derechos a conocer, actualizar, rectificar o solicitar la eliminación definitiva de tus datos escribiendo a <a href={`mailto:${SUPPORT_EMAIL}`} className={styles.emailLink}>{SUPPORT_EMAIL}</a>.</p>

        <div className={styles.legalFooter}>
          <Link href="/terms" className={styles.backLink}>Ver Términos de Servicio →</Link>
          <Link href="/" className={styles.backLink}>← Volver al inicio</Link>
        </div>
      </article>
    </div>
  )
}
