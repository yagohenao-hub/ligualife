import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  Headphones,
  Menu,
  MessageSquare,
  Repeat,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { LinguaLifeLogo } from '@/components/LinguaLifeLogo'
import { ThemeToggle } from '@/components/ThemeToggle'
import { InteractiveMinimalBg } from '@/components/InteractiveMinimalBg'
import styles from '@/styles/Landing.module.css'

const WA_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '573000000000'
const buildWaUrl = (msg: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`

const DEFAULT_WA_URL = buildWaUrl(
  'Hola, quiero recibir mi Hoja de Ruta para clases de inglés.'
)

const TRAP_EXAMPLES = [
  {
    id: 'agree',
    tab: 'I am agree',
    wrong: 'I am agree with the deadline.',
    right: 'I agree with the deadline.',
    explain:
      'En español decimos "estoy de acuerdo" (verbo ser/estar + adjetivo). En inglés "agree" ya es una acción directa y nunca lleva "am/is/are" delante.',
    flashWord: 'actually',
    flashTitle: 'Flashcard real · False Friends',
    flashCaption: 'Actually (/ˈæktʃuəli/) significa "de hecho / en realidad", nunca "actualmente".',
    flashImg: '/flashcards/actually.png',
  },
  {
    id: 'explain',
    tab: 'Explain me',
    wrong: 'Can you explain me this report?',
    right: 'Can you explain this report to me?',
    explain:
      'Con "explain" primero va qué explicas y luego a quién ("to me"). Es el tropiezo número uno en reuniones remotas cuando intentas traducir directo.',
    flashWord: 'realize',
    flashTitle: 'Flashcard real · Cognado Falso',
    flashCaption: 'Realize (/ˈrɪəlaɪz/) significa "darse cuenta", mientras que realizar un plan es "carry out".',
    flashImg: '/flashcards/realize.png',
  },
  {
    id: 'depend',
    tab: 'Depend of',
    wrong: 'It depends of the client.',
    right: 'It depends on the client.',
    explain:
      'La preposición natural después de "depend" siempre es "on". Automatizar estas combinaciones en clase evita micro-pausas al responder.',
    flashWord: 'compromise',
    flashTitle: 'Flashcard real · Uso Ejecutivo',
    flashCaption: 'Compromise (/ˈkɑːmprəmaɪz/) significa llegar a un punto medio cediendo ambos, no un "compromiso".',
    flashImg: '/flashcards/compromise.png',
  },
] as const

const WORKBENCH_ITEMS = [
  {
    id: 'resumen',
    label: 'Resumen de clase',
    sub: 'Regla visual + trampa hispana',
    title: 'La nota exacta que necesitas antes de tu próxima llamada',
    desc: 'Al finalizar cada clase 1-a-1 queda desbloqueado un resumen sin paja: la estructura exacta, cuatro ejemplos reales y el contraste directo entre el error típico y la forma natural.',
    image: '/interactive_office_scene.png',
    caption: 'Escena real de práctica situacional incluida en el portal de estudiantes.',
    bullets: ['Cero teoría académica aburrida', 'Ejemplos bilingües listos para usar en trabajo o viajes'],
  },
  {
    id: 'repaso',
    label: 'Repaso escrito (15)',
    sub: 'Completar, corregir y traducir sin pistas regaladas',
    title: 'Quince retos cortos para fijar el patrón en ocho minutos',
    desc: 'Nada de selección múltiple obvia. Escribes tus propias respuestas en tres bloques (completar huecos, detectar traducción literal y pasar ideas cotidianas al inglés).',
    image: '/flashcards/draw_conclusion.png',
    caption: 'Tarjeta conceptual real para distinguir significados múltiples en contexto.',
    bullets: ['Pistas progresivas si te atascas', 'Corrección inmediata frase por frase'],
  },
  {
    id: 'trivia',
    label: 'Trivia por rachas',
    sub: 'Sube de dificultad según tus aciertos',
    title: 'Entrena reflejos bajo presión cuando tengas cinco minutos libres',
    desc: 'Cuando encadenas respuestas correctas, el sistema aumenta la sutileza de los distractores y guarda tu progreso por tema sin repetir la misma pregunta.',
    image: '/interactive_gym_scene.png',
    caption: 'Escenas cotidianas interactivas para conectar vocabulario con acciones reales.',
    bullets: ['Preguntas situacionales y trampas comunes', 'Audio de pronunciación tras cada acierto'],
  },
  {
    id: 'reading',
    label: 'Short Reading + Audio',
    sub: 'Textos menores de 100 palabras a 0.5x / 0.75x / 1.0x',
    title: 'Oído afinado sin leer novelas interminables',
    desc: 'Lecturas cortas diseñadas alrededor del tema gramatical visto esa semana, con vocabulario resaltado y control real de velocidad de voz.',
    image: '/flashcards/realize.png',
    caption: 'Glosario visual integrado para evitar falsos amigos en lectura real.',
    bullets: ['Menos de 100 palabras por historia', 'Pregunta rápida de comprensión al cierre'],
  },
] as const

export default function Home() {
  const [trapIdx, setTrapIdx] = useState(0)
  const [wbIdx, setWbIdx] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const trap = TRAP_EXAMPLES[trapIdx]
  const wb = WORKBENCH_ITEMS[wbIdx]

  return (
    <>
      <InteractiveMinimalBg />
      <div className={styles.page}>
        <Head>
          <title>LinguaLife — Clases 1-a-1 y práctica diaria en WhatsApp</title>
          <meta
            name="description"
            content="Aprende inglés dejando atrás la traducción literal: clases privadas 1-a-1 en vivo, seguimiento diario en WhatsApp y portal de entrenamiento práctico."
          />
          <link rel="icon" href="/favicon.svg" />
        </Head>

        {/* Header limpio respetando área libre "L" del logotipo */}
        <header className={styles.topbar}>
          <div className={styles.topbarInner}>
            <Link href="/" className={styles.logoWrap} aria-label="Inicio LinguaLife">
              <LinguaLifeLogo size="md" />
            </Link>

          <nav className={styles.navLinks} aria-label="Navegación principal">
            <a href="#metodo" className={styles.navLink}>Cómo funciona</a>
            <a href="#plataforma" className={styles.navLink}>Portal</a>
            <a href="#planes" className={styles.navLink}>Planes</a>
          </nav>

          <div className={styles.navActions}>
            <ThemeToggle />
            <Link href="/login" className={styles.btnSecondary}>
              Entrar
            </Link>
            <button
              type="button"
              className={styles.mobileMenuBtn}
              onClick={() => setMobileMenuOpen(prev => !prev)}
              aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <nav className={styles.mobileDrawer} aria-label="Navegación móvil">
            <a href="#metodo" className={styles.mobileDrawerLink} onClick={() => setMobileMenuOpen(false)}>Cómo funciona</a>
            <a href="#plataforma" className={styles.mobileDrawerLink} onClick={() => setMobileMenuOpen(false)}>Portal</a>
            <a href="#planes" className={styles.mobileDrawerLink} onClick={() => setMobileMenuOpen(false)}>Planes</a>
            <Link href="/register/student" className={styles.mobileDrawerLink} onClick={() => setMobileMenuOpen(false)}>Registrarme como estudiante</Link>
          </nav>
        )}
      </header>

      <main className={styles.wrap}>
        {/* 1. HERO EDITORIAL ASIMÉTRICO */}
        <section className={styles.hero}>
          <div>
            <div className={styles.heroMeta}>
              <span className={styles.heroRuleDot} />
              <span>Clases privadas 1-a-1 + Seguimiento diario en WhatsApp</span>
            </div>

            <h1 className={styles.heroTitle}>
              Habla inglés <span className={styles.serifItalic}>sin traducir palabra por palabra</span> en tu cabeza.
            </h1>

            <p className={styles.heroLead}>
              Combinas sesiones privadas en vivo con un profesor enfocado en destrabar tu habla, y dos minutos diarios de práctica directa en tu WhatsApp sobre los errores reales que cometes al conversar.
            </p>

            <div className={styles.heroActions}>
              <a
                href={DEFAULT_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.btnPrimary} ${styles.btnPrimaryLg}`}
              >
                <span>Recibir mi Hoja de Ruta por WhatsApp</span>
                <ArrowUpRight size={18} strokeWidth={2.2} />
              </a>
              <Link href="/register/student" className={styles.textLink}>
                Ya tengo cupo, quiero registrarme
              </Link>
            </div>

            <div className={styles.heroFacts}>
              <div>
                <span className={styles.factLabel}>Diagnóstico inicial</span>
                <span className={styles.factVal}>Directo por chat (cero Zoom)</span>
              </div>
              <div>
                <span className={styles.factLabel}>Flexibilidad real</span>
                <span className={styles.factVal}>Reagendas hasta 24h antes</span>
              </div>
              <div>
                <span className={styles.factLabel}>Enfoque práctico</span>
                <span className={styles.factVal}>Desde la primera sesión hablas</span>
              </div>
            </div>
          </div>

          {/* Muestra interactiva real del método y de las flashcards */}
          <aside className={styles.specimenCard} aria-label="Ejemplo real de corrección hispana">
            <div className={styles.specimenHeader}>
              <span>Así corregimos bloqueos de hispanohablantes</span>
              <MessageSquare size={16} strokeWidth={1.75} style={{ color: 'var(--brand-cyan)' }} />
            </div>

            <div className={styles.specimenTabs}>
              {TRAP_EXAMPLES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTrapIdx(idx)}
                  className={`${styles.specimenTab} ${trapIdx === idx ? styles.specimenTabActive : ''}`}
                >
                  {item.tab}
                </button>
              ))}
            </div>

            <div className={styles.specimenBody}>
              <div className={styles.correctionRow}>
                <div className={styles.wrongBox}>
                  <span className={styles.boxTag} style={{ color: 'var(--brand-pink)' }}>Trampa común</span>
                  <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{trap.wrong}</span>
                </div>
                <div className={styles.rightBox}>
                  <span className={styles.boxTag} style={{ color: 'var(--accent-emerald)' }}>Inglés natural</span>
                  <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{trap.right}</span>
                </div>
              </div>

              <p className={styles.specimenExplain}>{trap.explain}</p>

              <div className={styles.specimenVisualStrip}>
                <img
                  src={trap.flashImg}
                  alt={`Flashcard conceptual de ${trap.flashWord}`}
                  className={styles.flashThumb}
                />
                <div>
                  <strong style={{ fontSize: '0.84rem', display: 'block', marginBottom: '0.18rem' }}>
                    {trap.flashTitle}
                  </strong>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45, display: 'block' }}>
                    {trap.flashCaption}
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </section>

        {/* 2. FILAS NUMERADAS (ROMPE LA RETÍCULA DE CAJAS SIMÉTRICAS) */}
        <section className={styles.section} id="metodo">
          <div className={styles.splitEditorial}>
            <div className={styles.stickyCol}>
              <span className={styles.sectionIndex}>01 / EL MÉTODO</span>
              <h2 className={styles.sectionHeading}>
                Por qué memorizar reglas no te suelta al hablar
              </h2>
              <p>
                Casi todo estudiante adulto ya entiende bastante inglés cuando lee despacio, pero se congela al responder porque traduce en tiempo real. Nuestro sistema ataca ese cuello de botella en tres pasos concretos.
              </p>
            </div>

            <div className={styles.numberedRows}>
              <div className={styles.numberedRow}>
                <span className={styles.rowNum}>01</span>
                <div>
                  <h3>Sesión privada 1-a-1 enfocada en hablar</h3>
                  <p>
                    No compartes la hora con diez personas ni pasas cuarenta minutos llenando fotocopias. Tu profesor detecta tus muletillas en español y practica contigo las estructuras útiles para tu trabajo o vida diaria.
                  </p>
                </div>
              </div>
              <div className={styles.numberedRow}>
                <span className={styles.rowNum}>02</span>
                <div>
                  <h3>Seguimiento de dos minutos en tu WhatsApp</h3>
                  <p>
                    Entre clases recibes micro-retos breves por texto o nota de voz sobre los temas y errores puntuales que trabajaste con tu docente, para que el idioma no se enfríe de una semana a otra.
                  </p>
                </div>
              </div>
              <div className={styles.numberedRow}>
                <span className={styles.rowNum}>03</span>
                <div>
                  <h3>Consolidación en tu portal sin teoría pesada</h3>
                  <p>
                    Cada tema visto queda abierto con cuatro modos de práctica corta —resumen visual, repaso escrito, trivia y lectura con audio graduado— además de tarjetas conceptuales y formación de palabras.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. EXPLORADOR REAL DEL PORTAL (ASSETS PROPIOS EN LUGAR DE BENTO GENÉRICO) */}
        <section className={styles.section} id="plataforma">
          <span className={styles.sectionIndex}>02 / LA PLATAFORMA</span>
          <h2 className={styles.sectionHeading}>
            Qué encuentras dentro de tu cuenta de estudiante
          </h2>

          <div className={styles.workbench}>
            <div className={styles.workbenchMenu} role="tablist" aria-label="Herramientas del portal">
              {WORKBENCH_ITEMS.map((item, idx) => {
                const icons = [BookOpen, SlidersHorizontal, Repeat, Headphones]
                const Icon = icons[idx]
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={wbIdx === idx}
                    onClick={() => setWbIdx(idx)}
                    className={`${styles.wbBtn} ${wbIdx === idx ? styles.wbBtnActive : ''}`}
                  >
                    <Icon size={18} strokeWidth={1.75} style={{ marginTop: '2px', flexShrink: 0 }} />
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.92rem' }}>{item.label}</strong>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{item.sub}</span>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className={styles.wbPreview}>
              <div className={styles.wbMediaFrame}>
                <img src={wb.image} alt={wb.title} />
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', marginBottom: '0.4rem' }}>
                  {wb.title}
                </h3>
                <p style={{ fontSize: '0.9rem', lineHeight: 1.58, color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                  {wb.desc}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem 1.5rem', fontSize: '0.82rem', color: 'var(--text-primary)' }}>
                  {wb.bullets.map((b) => (
                    <span key={b} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Check size={14} strokeWidth={2.2} style={{ color: 'var(--accent-emerald)' }} />
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. COLUMNAS DE PERFIL (DIVISORES VERTICALES LIMPIOS) */}
        <section className={styles.section}>
          <span className={styles.sectionIndex}>03 / PARA QUIÉN ES</span>
          <h2 className={styles.sectionHeading}>
            Tres escenarios donde ves resultados en semanas
          </h2>

          <div className={styles.audienceColumns}>
            <article className={styles.audienceCol}>
              <div>
                <h3>Trabajo remoto e industria tech</h3>
                <p>
                  Entiendes documentación y chats escritos, pero en videollamadas o entrevistas en inglés terminas respondiendo corto por miedo a equivocarte. Trabajamos fluidez directa en tu contexto laboral.
                </p>
              </div>
              <span className={styles.audienceFit}>Enfoque: Regular o Fast-Track</span>
            </article>

            <article className={styles.audienceCol}>
              <div>
                <h3>Años estudiando sin soltar el habla</h3>
                <p>
                  Ya pasaste por cursos tradicionales de libros y niveles interminables. Quitamos el exceso de nombres gramaticales y convertimos lo que ya conoces en reflejo hablado de conversación.
                </p>
              </div>
              <span className={styles.audienceFit}>Enfoque: Intensivo Receso (4h/sem)</span>
            </article>

            <article className={styles.audienceCol}>
              <div>
                <h3>Jóvenes desde 14 años</h3>
                <p>
                  En lugar de repetir planas aburridas del colegio, combinan tutoría 1-a-1 sobre temas de su interés con práctica corta en el celular, sin perder tiempo en traslados.
                </p>
              </div>
              <span className={styles.audienceFit}>Enfoque: Plan Regular con seguimiento</span>
            </article>
          </div>
        </section>

        {/* 5. PLANES Y TARIFAS TRANSPARENTES */}
        <section className={styles.section} id="planes">
          <span className={styles.sectionIndex}>04 / PLANES</span>
          <h2 className={styles.sectionHeading}>
            Tarifas claras, sin cláusulas escondidas
          </h2>

          <div className={styles.pricingGrid}>
            <article className={styles.planCard}>
              <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem' }}>
                Plan Regular Mensual
              </strong>
              <div className={styles.planPrice}>
                $450.000 <span className={styles.planPriceUnit}>COP / mes</span>
              </div>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                Dos sesiones privadas por semana para avanzar con ritmo constante.
              </p>
              <ul className={styles.planList}>
                <li><Check size={15} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} /> 8 clases 1-a-1 en vivo al mes (60 min c/u)</li>
                <li><Check size={15} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} /> Práctica diaria en WhatsApp con el Pocket Coach</li>
                <li><Check size={15} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} /> Acceso completo al portal web y vocabulario</li>
                <li><Check size={15} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} /> Tokens de reagendamiento cancelando &gt;24h</li>
              </ul>
              <a
                href={buildWaUrl('Hola, quiero información para iniciar el Plan Regular Mensual ($450.000 COP).')}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnSecondary}
                style={{ justifyContent: 'center' }}
              >
                Consultar cupo en WhatsApp
              </a>
            </article>

            <article className={`${styles.planCard} ${styles.planCardRecommended}`}>
              <span className={styles.planBadgeCream}>Recomendado · Ahorras $110.000</span>
              <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem' }}>
                Plan Intensivo Acelerado
              </strong>
              <div className={styles.planPrice}>
                $790.000 <span className={styles.planPriceUnit}>COP / mes</span>
              </div>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                Cuatro horas semanales en vivo para aprovechar recesos o cambiar de empleo.
              </p>
              <ul className={styles.planList}>
                <li><Check size={15} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} /> 16 clases 1-a-1 en vivo al mes (4 hrs/sem)</li>
                <li><Check size={15} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} /> Práctica diaria en WhatsApp adaptada a tus notas</li>
                <li><Check size={15} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} /> Acceso completo al portal + lecturas por nivel</li>
                <li><Check size={15} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} /> Prioridad de agenda y Tokens (&gt;24h)</li>
              </ul>
              <a
                href={buildWaUrl('Hola, me interesa iniciar el Plan Intensivo Acelerado ($790.000 COP).')}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnPrimary}
              >
                Reservar Plan Intensivo
              </a>
            </article>

            <article className={styles.planCard}>
              <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem' }}>
                Fast-Track / Trimestral
              </strong>
              <div className={styles.planPrice}>
                $1.150.000 <span className={styles.planPriceUnit}>COP / paquete</span>
              </div>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                Veinticuatro sesiones distribuidas en 6 o 12 semanas para metas concretas.
              </p>
              <ul className={styles.planList}>
                <li><Check size={15} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} /> 24 clases 1-a-1 en vivo (en 6 o 12 semanas)</li>
                <li><Check size={15} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} /> Preparación directa de entrevistas o viajes</li>
                <li><Check size={15} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} /> Pocket Coach en WhatsApp + portal completo</li>
                <li><Check size={15} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} /> Tarifa congelada durante todo el paquete</li>
              </ul>
              <a
                href={buildWaUrl('Hola, quiero consultar por el paquete Fast-Track ($1.150.000 COP).')}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnSecondary}
                style={{ justifyContent: 'center' }}
              >
                Consultar paquete Fast-Track
              </a>
            </article>
          </div>

          <p className={styles.pricingFootnote}>
            Sin cobros de inscripción ni cláusulas de permanencia. Puedes revisar nuestras reglas claras en{' '}
            <Link href="/terms" style={{ color: 'var(--text-primary)' }}>Términos de Servicio</Link>.
          </p>
        </section>

        {/* 6. FAQ EN 2 COLUMNAS */}
        <section className={styles.section}>
          <div className={styles.faqLayout}>
            <div>
              <span className={styles.sectionIndex}>05 / DUDAS HABITUALES</span>
              <h2 className={styles.sectionHeading}>
                Respuestas directas antes de escribirnos
              </h2>
            </div>

            <div className={styles.faqList}>
              <details className={styles.faqItem} open>
                <summary>
                  <span>¿Por qué no hacen clase diagnóstica gratis en Zoom?</span>
                  <ChevronDown size={17} />
                </summary>
                <p>
                  Para no hacerte perder 45 minutos en una videollamada de ventas. Por WhatsApp evaluamos tu objetivo y escuchamos una nota de voz de 30 segundos para ubicarte en el punto exacto del programa y pasarte tu Hoja de Ruta el mismo día.
                </p>
              </details>
              <details className={styles.faqItem}>
                <summary>
                  <span>¿Qué pasa si se me cruza una reunión y debo mover mi clase?</span>
                  <ChevronDown size={17} />
                </summary>
                <p>
                  Mientras canceles desde tu portal con más de 24 horas de anticipación, recuperas automáticamente 1 Token de Reposición para agendar esa hora en otro espacio disponible de tu profesor dentro del ciclo.
                </p>
              </details>
              <details className={styles.faqItem}>
                <summary>
                  <span>¿Cómo funciona la práctica diaria por WhatsApp?</span>
                  <ChevronDown size={17} />
                </summary>
                <p>
                  No es un grupo masivo. Recibes un reto corto individual acorde al tema que acabas de ver en clase y puedes responder por texto o audio en menos de dos minutos cuando tengas tiempo.
                </p>
              </details>
              <details className={styles.faqItem}>
                <summary>
                  <span>¿Puedo tomar clases si vivo fuera de Colombia?</span>
                  <ChevronDown size={17} />
                </summary>
                <p>
                  Sí. Todas las sesiones son en vivo por videollamada y el portal ajusta tus horarios programados según tu zona horaria.
                </p>
              </details>
            </div>
          </div>

          <div className={styles.closingBand}>
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', marginBottom: '0.3rem' }}>
                ¿Revisamos tu nivel y disponibilidad por chat?
              </h3>
              <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)' }}>
                Escríbenos qué necesitas lograr con el inglés y te respondemos directo con tu Hoja de Ruta.
              </p>
            </div>
            <a
              href={DEFAULT_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.btnPrimary} ${styles.btnPrimaryLg}`}
            >
              <span>Escribir por WhatsApp</span>
              <ArrowUpRight size={18} strokeWidth={2.2} />
            </a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>LinguaLife &copy; {new Date().getFullYear()} — Don&apos;t memorize rules. Decode the language.</span>
        <div className={styles.footerLinks}>
          <Link href="/terms">Términos</Link>
          <Link href="/privacy">Privacidad y Hábeas Data</Link>
          <Link href="/login">Acceso Plataforma</Link>
        </div>
      </footer>

      <div className={styles.mobileBar}>
        <a
          href={DEFAULT_WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.btnPrimary}
          style={{ width: '100%' }}
        >
          <span>Pedir Hoja de Ruta por WhatsApp</span>
          <ArrowUpRight size={17} strokeWidth={2.2} />
        </a>
      </div>
    </div>
    </>
  )
}
