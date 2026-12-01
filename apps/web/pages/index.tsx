import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { LinguaLifeLogo } from '@/components/LinguaLifeLogo'
import { ThemeToggle } from '@/components/ThemeToggle'
import styles from '@/styles/Landing.module.css'

const WA_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '573000000000'
const buildWaUrl = (msg: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`

const DEFAULT_WA_URL = buildWaUrl(
  '¡Hola LinguaLife! Vi su página y quiero recibir mi Hoja de Ruta Personalizada para dominar el inglés.'
)

const CHAT_DEMOS = [
  {
    id: 'filter',
    label: 'Filtro Hispano',
    studentMsg: 'Teacher, I am agree with the proposal for tomorrow.',
    coachTitle: 'Ajuste rápido en 10 segundos:',
    coachBody: (
      <>
        En inglés <code>agree</code> ya funciona como acción directa, así que nunca va con <code>am/is/are</code>. Di directo: <strong>&ldquo;I agree with the proposal.&rdquo;</strong>
      </>
    ),
  },
  {
    id: 'audio',
    label: 'Nota de Voz',
    studentMsg: '🎙️ Nota de voz (0:14): "Yesterday I explain my boss the problem..."',
    coachTitle: 'Buen ritmo. Un ajuste clave:',
    coachBody: (
      <>
        Recuerda dos detalles: pasado de acción puntual (<code>explained</code>) y siempre <code>explain TO + persona</code>. Prueba decir: <strong>&ldquo;Yesterday I explained the problem to my boss.&rdquo;</strong>
      </>
    ),
  },
  {
    id: 'vocab',
    label: 'Polisemia',
    studentMsg: '¿Cómo uso "run" en una reunión de trabajo sin sonar básico?',
    coachTitle: 'Significado ejecutivo:',
    coachBody: (
      <>
        En negocios, <code>run</code> significa <strong>dirigir u operar</strong>. Ejemplo real: <strong>&ldquo;Who is running the weekly stand-up today?&rdquo;</strong>
      </>
    ),
  },
] as const

const PERSONAS = [
  {
    id: 'tech',
    tab: '💻 Tech & Trabajo Remoto',
    pain: 'Entiendes el 80% de las reuniones y documentación, pero cuando te piden tu opinión en inglés te bloqueas traduciendo mentalmente.',
    solution: 'Entrenamos respuestas directas de stand-ups, entrevistas y dailies 1-a-1 con tu profesor, más simulaciones rápidas por WhatsApp antes de tus llamadas.',
    plan: 'Recomendado: Plan Regular ($450k) o Fast-Track ($1.15M).',
  },
  {
    id: 'receso',
    tab: '⚡ Intensivo Receso / Carrera',
    pain: 'Llevas años en academias tradicionales estudiando tiempos verbales sin poder sostener una conversación real de 5 minutos.',
    solution: 'Reemplazamos las listas infinitas por lógica estructural del idioma: 4 horas en vivo a la semana + práctica gamificada diaria en tu portal.',
    plan: 'Recomendado: Plan Intensivo ($790k · Ahorras $110k).',
  },
  {
    id: 'parents',
    tab: '🎓 Jóvenes y Adolescentes (14+)',
    pain: 'Las clases del colegio aburren y no preparan para entrevistas universitarias ni entornos bilingües reales.',
    solution: 'Profesor privado 1-a-1 que adapta lecturas e intereses reales (tech, series, deporte) + Pocket Coach seguro en su WhatsApp sin relleno.',
    plan: 'Recomendado: Plan Regular ($450k) con control de progreso.',
  },
] as const

export default function Home() {
  const [chatIdx, setChatIdx] = useState(0)
  const [personaIdx, setPersonaIdx] = useState(0)

  const activeChat = CHAT_DEMOS[chatIdx]
  const activePersona = PERSONAS[personaIdx]

  return (
    <div className={styles.page}>
      <Head>
        <title>LinguaLife — Clases 1-a-1 + Pocket Coach IA 24/7 en WhatsApp</title>
        <meta
          name="description"
          content="Deja de memorizar listas. Aprende inglés con profesor 1-a-1 en vivo, Pocket Coach IA 24/7 en WhatsApp y portal interactivo de 4 motores."
        />
        <link rel="icon" href="/favicon.svg" />
      </Head>

      {/* Sticky Glass Topbar */}
      <header className={styles.topbar}>
        <div className={styles.topbarInner}>
          <LinguaLifeLogo size="md" />
          <div className={styles.navActions}>
            <a href="#planes" className={styles.btnGhost}>Planes</a>
            <Link href="/login" className={styles.btnGhost}>Ingresar</Link>
            <ThemeToggle />
            <a href={DEFAULT_WA_URL} target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
              📲 Pedir Hoja de Ruta
            </a>
          </div>
        </div>
      </header>

      <main className={styles.wrap}>
        {/* 1. HERO (F-PATTERN + LIVE INTERACTIVE POCKET COACH PREVIEW) */}
        <section className={styles.hero}>
          <div>
            <div className={styles.heroPill}>
              <span className={styles.pulseDot} />
              <span>Entrenamiento Híbrido 1-a-1 + IA 24/7</span>
            </div>

            <h1 className={styles.heroTitle}>
              Deja de traducir en tu cabeza y <span className={styles.gradText}>habla inglés con lógica</span>
            </h1>

            <p className={styles.heroSub}>
              Combina sesiones privadas <strong>1-a-1 en vivo</strong> enfocadas en tu habla con un <strong>Pocket Coach en tu WhatsApp</strong> y 4 motores interactivos diseñados para hispanohablantes.
            </p>

            <div className={styles.heroCtas}>
              <a
                href={DEFAULT_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.btnPrimary} ${styles.btnPrimaryLg}`}
              >
                💬 Recibir mi Hoja de Ruta por WhatsApp
              </a>
              <Link href="/register/student" className={styles.btnGhost}>
                Registrarme →
              </Link>
            </div>

            <div className={styles.trustStrip}>
              <span>✓ Cero clases diagnósticas en Zoom</span>
              <span>✓ Tokens flexibles (&gt;24h)</span>
              <span>✓ Modo Oscuro y Claro</span>
            </div>
          </div>

          {/* Interactive Product Preview */}
          <aside className={styles.showcaseCard} aria-label="Vista previa interactiva de Pocket Coach">
            <div className={styles.showcaseTop}>
              <div className={styles.waHeader}>
                <div className={styles.waAvatar}>L</div>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.92rem' }}>Pocket Coach · WhatsApp</strong>
                  <span className={styles.waStatus}>● En línea 24/7 (Texto y Notas de Voz)</span>
                </div>
              </div>
              <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>Demo en vivo</span>
            </div>

            <div className={styles.chatStream}>
              <div className={styles.bubbleStudent}>{activeChat.studentMsg}</div>
              <div className={styles.bubbleCoach}>
                <strong style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--accent-primary)' }}>
                  {activeChat.coachTitle}
                </strong>
                {activeChat.coachBody}
              </div>
            </div>

            <div className={styles.showcaseTabs}>
              {CHAT_DEMOS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setChatIdx(idx)}
                  className={`${styles.showcaseTab} ${chatIdx === idx ? styles.showcaseTabActive : ''}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </aside>
        </section>

        {/* 2. ASYMMETRIC BENTO GRID: ECOSISTEMA & 4 BOTONES CORE */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>Arquitectura del Sistema</span>
            <h2 className={styles.sectionTitle}>Todo tu inglés en un ecosistema táctil de 4 motores</h2>
            <p className={styles.sectionDesc}>
              Nada de rellenar PDFs eternos. Cada tema visto con tu profesor se desbloquea en tu portal para consolidarlo en menos de 10 minutos al día.
            </p>
          </div>

          <div className={styles.bentoGrid}>
            <article className={`${styles.bentoCard} ${styles.bentoHero}`}>
              <div>
                <span className={styles.bentoTag} style={{ background: 'rgba(26, 193, 231, 0.16)', color: 'var(--brand-cyan)' }}>
                  Núcleo del Método
                </span>
                <h3 style={{ marginTop: '0.75rem', fontSize: '1.5rem' }}>
                  Sesiones 1-a-1 en vivo + Entrenador en WhatsApp
                </h3>
                <p style={{ marginTop: '0.5rem' }}>
                  Tu profesor corrige en tiempo real cómo armas ideas bajo presión; entre semana tu Pocket Coach te envía micro-retos de 2 minutos basados justo en los errores que cometiste en clase.
                </p>
              </div>
              <div className={styles.miniFormula}>
                <span className={styles.miniChip}>🟡 Persona</span>
                <span className={styles.miniChip} style={{ borderColor: 'var(--brand-cyan)' }}>🔵 Palabra de Tiempo</span>
                <span className={styles.miniChip} style={{ borderColor: 'var(--brand-pink)' }}>🔴 Acción Base</span>
              </div>
            </article>

            <article className={styles.bentoCard}>
              <div>
                <span className={styles.bentoTag} style={{ background: 'rgba(26, 193, 231, 0.14)', color: 'var(--brand-cyan)' }}>
                  Botón 1
                </span>
                <h3 style={{ marginTop: '0.6rem' }}>Resumen Visual</h3>
                <p>Fórmula directa, ejemplos reales EN/ES y el error hispano exacto que debes evitar.</p>
              </div>
            </article>

            <article className={styles.bentoCard}>
              <div>
                <span className={styles.bentoTag} style={{ background: 'rgba(140, 49, 197, 0.16)', color: '#C084FC' }}>
                  Botón 2
                </span>
                <h3 style={{ marginTop: '0.6rem' }}>Repaso (15)</h3>
                <p>15 retos escritos por tema con pistas progresivas y validación instantánea sin trampas.</p>
              </div>
            </article>

            <article className={styles.bentoCard}>
              <div>
                <span className={styles.bentoTag} style={{ background: 'rgba(253, 186, 59, 0.18)', color: 'var(--brand-yellow)' }}>
                  Botón 3
                </span>
                <h3 style={{ marginTop: '0.6rem' }}>Trivia Infinita</h3>
                <p>Práctica por rachas que sube la dificultad automáticamente cuando encadenas aciertos.</p>
              </div>
            </article>

            <article className={styles.bentoCard}>
              <div>
                <span className={styles.bentoTag} style={{ background: 'rgba(16, 185, 129, 0.16)', color: 'var(--accent-mint)' }}>
                  Botón 4
                </span>
                <h3 style={{ marginTop: '0.6rem' }}>Short Reading</h3>
                <p>Micro-lecturas (&lt;100 palabras) con audio nativo graduado a 0.5x, 0.75x y 1.0x.</p>
              </div>
            </article>
          </div>
        </section>

        {/* 3. PERSONA SELECTOR (CONEXIÓN DIRECTA CON DOLORES REALES) */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>Ruta Personalizada</span>
            <h2 className={styles.sectionTitle}>Diseñado para tu meta real</h2>
            <p className={styles.sectionDesc}>Selecciona tu perfil para ver cómo adaptamos las clases y el vocabulario desde la semana 1:</p>
          </div>

          <div className={styles.personaTabs}>
            {PERSONAS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPersonaIdx(idx)}
                className={`${styles.personaBtn} ${personaIdx === idx ? styles.personaBtnActive : ''}`}
              >
                {p.tab}
              </button>
            ))}
          </div>

          <div className={styles.personaPanel}>
            <div className={styles.compareBox} style={{ borderLeft: '4px solid var(--brand-pink)' }}>
              <strong style={{ color: 'var(--brand-pink)' }}>❌ El bloqueo actual</strong>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{activePersona.pain}</p>
            </div>
            <div className={styles.compareBox} style={{ borderLeft: '4px solid var(--accent-mint)' }}>
              <strong style={{ color: 'var(--accent-mint)' }}>✅ Cómo lo destrabamos en LinguaLife</strong>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{activePersona.solution}</p>
              <div className="font-mono" style={{ marginTop: '0.65rem', fontSize: '0.78rem', color: 'var(--accent-primary)', fontWeight: 700 }}>
                {activePersona.plan}
              </div>
            </div>
          </div>
        </section>

        {/* 4. PLANES DE LANZAMIENTO (CON ANCLA VISUAL EN INTENSIVO) */}
        <section className={styles.section} id="planes">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>Inversión Transparente</span>
            <h2 className={styles.sectionTitle}>Planes Oficiales de Lanzamiento</h2>
            <p className={styles.sectionDesc}>
              Sin matrículas escondidas. Escríbenos por WhatsApp, te armamos tu Hoja de Ruta y reservas tu horario esta misma semana.
            </p>
          </div>

          <div className={styles.pricingGrid}>
            <article className={styles.priceCard}>
              <span className={styles.sectionEyebrow}>Plan Regular Mensual</span>
              <div className={styles.priceValue}>$450.000 <span className={styles.priceSub}>COP / mes</span></div>
              <p className={styles.priceSub}>Ritmo balanceado para profesionales ocupados.</p>
              <ul className={styles.featureList}>
                <li>✓ 8 clases 1-a-1 en vivo (2 hrs/sem)</li>
                <li>✓ Pocket Coach IA 24/7 en WhatsApp</li>
                <li>✓ Portal completo (4 Botones + Vocabulario)</li>
                <li>✓ Tokens de reposición (&gt;24h)</li>
              </ul>
              <a
                href={buildWaUrl('¡Hola LinguaLife! Me interesa el Plan Regular Mensual ($450.000 COP).')}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnGhost}
                style={{ justifyContent: 'center' }}
              >
                Elegir Plan Regular →
              </a>
            </article>

            <article className={`${styles.priceCard} ${styles.priceCardFeatured}`}>
              <span className={styles.sectionEyebrow} style={{ color: 'var(--brand-yellow)' }}>
                ⭐ Más Popular · Ahorras $110.000
              </span>
              <div className={styles.priceValue}>$790.000 <span className={styles.priceSub}>COP / mes</span></div>
              <p className={styles.priceSub}>Intensivo Acelerado · Doble velocidad en receso.</p>
              <ul className={styles.featureList}>
                <li>✓ 16 clases 1-a-1 en vivo (4 hrs/sem)</li>
                <li>✓ Pocket Coach IA 24/7 en WhatsApp</li>
                <li>✓ Portal completo + Simulaciones reales</li>
                <li>✓ Prioridad de horarios y Tokens (&gt;24h)</li>
              </ul>
              <a
                href={buildWaUrl('¡Hola LinguaLife! Quiero el Plan Intensivo Acelerado ($790.000 COP).')}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnPrimary}
              >
                Elegir Plan Intensivo →
              </a>
            </article>

            <article className={styles.priceCard}>
              <span className={styles.sectionEyebrow} style={{ color: '#C084FC' }}>Super Intensivo Fast-Track</span>
              <div className={styles.priceValue}>$1.150.000 <span className={styles.priceSub}>COP / paquete</span></div>
              <p className={styles.priceSub}>Para entrevistas, viajes o metas urgentes.</p>
              <ul className={styles.featureList}>
                <li>✓ 24 clases 1-a-1 (en 6 o 12 semanas)</li>
                <li>✓ Pocket Coach IA 24/7 en WhatsApp</li>
                <li>✓ Preparación directa de entrevistas tech/corp</li>
                <li>✓ Precio congelado y cupo prioritario</li>
              </ul>
              <a
                href={buildWaUrl('¡Hola LinguaLife! Me interesa el Plan Fast-Track ($1.150.000 COP).')}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnGhost}
                style={{ justifyContent: 'center' }}
              >
                Elegir Fast-Track →
              </a>
            </article>
          </div>
        </section>

        {/* 5. FAQ (ELIMINACIÓN DE FRICCIÓN) */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>Preguntas Frecuentes</span>
            <h2 className={styles.sectionTitle}>Resolvemos tus dudas antes de arrancar</h2>
          </div>

          <div className={styles.faqList}>
            <details className={styles.faqItem} open>
              <summary>¿Cómo empiezo si no hacen clase diagnóstica en Zoom? <span>+</span></summary>
              <p>Al escribirnos por WhatsApp te hacemos 2 preguntas cortas sobre tu objetivo y traba principal, evaluamos tu nivel en vivo en el mismo chat (con texto o nota de voz) y te entregamos tu Hoja de Ruta Personalizada sin hacerte perder 45 minutos en videollamada de ventas.</p>
            </details>
            <details className={styles.faqItem}>
              <summary>¿Qué pasa si un día no puedo asistir a mi clase? <span>+</span></summary>
              <p>Si cancelas desde tu portal con más de 24 horas de anticipación, recibes automáticamente +1 Token de Reposición para reagendar esa hora en otro bloque disponible de tu profesor dentro del ciclo.</p>
            </details>
            <details className={styles.faqItem}>
              <summary>¿Sirve si ya entiendo algo pero me congelo al hablar? <span>+</span></summary>
              <p>Es exactamente el perfil para el que fue diseñado LinguaLife: quitamos la traducción mental y practicamos estructuras frecuentes hasta volverlas reflejo automático entre tu clase 1-a-1 y el Pocket Coach en WhatsApp.</p>
            </details>
          </div>
        </section>

        {/* 6. CTA FINAL */}
        <section className={styles.ctaBanner}>
          <div>
            <h2 className={styles.sectionTitle} style={{ marginBottom: '0.35rem' }}>
              ¿Listo para destrabar tu inglés este mes?
            </h2>
            <p className={styles.sectionDesc} style={{ marginBottom: 0 }}>
              Pide tu Hoja de Ruta sin costo por WhatsApp y asegura tu horario antes de que se llenen los cupos de diciembre.
            </p>
          </div>
          <a
            href={DEFAULT_WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.btnPrimary} ${styles.btnPrimaryLg}`}
          >
            📲 Escribir a WhatsApp ahora
          </a>
        </section>
      </main>

      <footer className={styles.footer}>
        <div>LinguaLife &copy; {new Date().getFullYear()} — Don&apos;t memorize rules. Decode the language.</div>
        <div className={styles.footerLinks}>
          <Link href="/terms">Términos de Servicio</Link>
          <Link href="/privacy">Política de Privacidad y Hábeas Data</Link>
          <Link href="/login">Acceso Estudiantes y Profesores</Link>
        </div>
      </footer>

      {/* Sticky Thumb-Zone CTA on Mobile */}
      <div className={styles.mobileStickyBar}>
        <a
          href={DEFAULT_WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.btnPrimary}
          style={{ width: '100%' }}
        >
          💬 Pedir Hoja de Ruta por WhatsApp
        </a>
      </div>
    </div>
  )
}
