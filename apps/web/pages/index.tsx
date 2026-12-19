import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  Headphones,
  MessageSquare,
  Repeat,
  SlidersHorizontal,
} from 'lucide-react'
import { FloatingHeader } from '@/components/domain'
import { Badge } from '@/components/ui'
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
    sub: 'Bloques de sentido + trampa hispana',
    title: 'La nota exacta que necesitas antes de tu próxima llamada',
    desc: 'Al finalizar cada clase 1-a-1 queda desbloqueado un resumen directo: la estructura en bloques de sentido, cuatro ejemplos reales y el contraste entre el error típico y la forma natural.',
    image: '/interactive_office_scene.png',
    bullets: ['Cero teoría académica pesada', 'Ejemplos bilingües listos para trabajo o viajes'],
  },
  {
    id: 'repaso',
    label: 'Repaso escrito (15)',
    sub: 'Completar, corregir y traducir sin pistas regaladas',
    title: 'Quince retos cortos para fijar el patrón en ocho minutos',
    desc: 'Nada de selección múltiple obvia. Escribes tus propias respuestas en tres bloques (completar huecos, detectar traducción literal y pasar ideas cotidianas al inglés).',
    image: '/flashcards/draw_conclusion.png',
    bullets: ['Pistas progresivas si te atascas', 'Corrección inmediata frase por frase'],
  },
  {
    id: 'trivia',
    label: 'Práctica por niveles',
    sub: 'Sube de dificultad según tus aciertos',
    title: 'Entrena reflejos bajo presión cuando tengas cinco minutos libres',
    desc: 'Cuando encadenas respuestas correctas, el sistema aumenta la sutileza de las opciones y guarda tu progreso por tema sin repetir la misma pregunta.',
    image: '/interactive_gym_scene.png',
    bullets: ['Preguntas situacionales y trampas comunes', 'Audio de pronunciación tras cada acierto'],
  },
  {
    id: 'reading',
    label: 'Short Reading + Audio',
    sub: 'Textos menores de 100 palabras a 0.5x / 0.75x / 1.0x',
    title: 'Oído afinado sin leer novelas interminables',
    desc: 'Lecturas cortas diseñadas alrededor del tema visto esa semana, con vocabulario resaltado y control real de velocidad de voz.',
    image: '/flashcards/realize.png',
    bullets: ['Menos de 100 palabras por historia', 'Pregunta rápida de comprensión al cierre'],
  },
] as const

export default function Home() {
  const [trapIdx, setTrapIdx] = useState(0)
  const [wbIdx, setWbIdx] = useState(0)

  const trap = TRAP_EXAMPLES[trapIdx]
  const wb = WORKBENCH_ITEMS[wbIdx]

  return (
    <div className={styles.page}>
      <Head>
        <title>LinguaLife — Clases 1-a-1 y práctica diaria en WhatsApp</title>
        <meta
          name="description"
          content="Aprende inglés dejando atrás la traducción literal: clases privadas 1-a-1 en vivo, seguimiento diario en WhatsApp y portal de entrenamiento práctico."
        />
        <link rel="icon" href="/favicon.svg" />
      </Head>

      {/* Header flotante pill Nivel 2 (.top.glass + .drawer.glass móvil) */}
      <FloatingHeader
        links={[
          { href: '#metodo', label: 'Cómo funciona' },
          { href: '#plataforma', label: 'Portal' },
          { href: '#planes', label: 'Planes' },
        ]}
        ctaHref="/login"
        ctaLabel="Entrar"
      />

      <main className={styles.wrap}>
        {/* 1. HERO ASIMÉTRICO */}
        <section className={styles.hero}>
          <div>
            <div className={styles.heroMeta}>
              <Badge variant="warn">
                Clases 1-a-1 en vivo + Pocket Coach en WhatsApp
              </Badge>
            </div>

            <h1 className={styles.heroTitle}>
              Habla inglés <span className={styles.heroAccent}>sin traducir palabra por palabra</span> en tu cabeza.
            </h1>

            <p className={styles.heroLead}>
              Combinas sesiones privadas en vivo con un profesor enfocado en destrabar tu habla, y dos minutos diarios de práctica directa en tu WhatsApp sobre los errores reales que cometes al conversar.
            </p>

            <div className={styles.heroActions}>
              <a
                href={DEFAULT_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ll-btn"
              >
                <span>Recibir mi Hoja de Ruta por WhatsApp</span>
                <ArrowUpRight size={18} strokeWidth={2.1} />
              </a>
              <Link href="/register/student" className={styles.textLink}>
                Ya tengo cupo, quiero registrarme
              </Link>
            </div>

            <div className={styles.heroFacts}>
              <div>
                <span className={styles.factLabel}>Diagnóstico inicial</span>
                <span className={styles.factVal}>Directo por chat (sin Zoom)</span>
              </div>
              <div>
                <span className={styles.factLabel}>Flexibilidad real</span>
                <span className={styles.factVal}>Reagendas hasta 24h antes</span>
              </div>
              <div>
                <span className={styles.factLabel}>Enfoque práctico</span>
                <span className={styles.factVal}>Hablas desde la primera clase</span>
              </div>
            </div>
          </div>

          {/* Muestra interactiva real del método */}
          <aside className={styles.specimenCard} aria-label="Ejemplo real de corrección hispana">
            <div className={styles.specimenHeader}>
              <span>Así corregimos bloqueos de hispanohablantes</span>
              <MessageSquare size={18} strokeWidth={2.1} className={styles.specimenIcon} />
            </div>

            <div className={styles.specimenTabsWrap}>
              <div className={styles.specimenTabs} role="tablist" aria-label="Ejemplos de trampas comunes">
                {TRAP_EXAMPLES.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={trapIdx === idx}
                    onClick={() => setTrapIdx(idx)}
                    className={`${styles.specimenTab} ${trapIdx === idx ? styles.specimenTabActive : ''}`}
                  >
                    {item.tab}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.specimenBody}>
              <div className={styles.correctionRow}>
                <div className={styles.wrongBox}>
                  <span className={`${styles.boxTag} ${styles.boxTagErr}`}>Trampa común</span>
                  <span className={styles.correctionSentence}>{trap.wrong}</span>
                </div>
                <div className={styles.rightBox}>
                  <span className={`${styles.boxTag} ${styles.boxTagOk}`}>Inglés natural</span>
                  <span className={styles.correctionSentence}>{trap.right}</span>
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
                  <strong className={styles.flashTitle}>{trap.flashTitle}</strong>
                  <span className={styles.flashCaption}>{trap.flashCaption}</span>
                </div>
              </div>
            </div>
          </aside>
        </section>

        {/* 2. FILAS NUMERADAS */}
        <section className={styles.section} id="metodo">
          <div className={styles.splitEditorial}>
            <div className={styles.stickyCol}>
              <span className={styles.sectionIndex}>01 / EL MÉTODO</span>
              <h2 className={styles.sectionHeading}>
                Por qué memorizar reglas no te suelta al hablar
              </h2>
              <p>
                Casi todo estudiante adulto ya entiende bastante inglés cuando lee despacio, pero se congela al responder porque traduce en tiempo real. Nuestro sistema trabaja bloques de sentido (Protagonista + Momento + Acción) en tres pasos concretos.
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
                    Cada tema visto queda abierto con cuatro modos de práctica corta —resumen visual, repaso escrito, práctica guiada y lectura con audio graduado— además de tarjetas conceptuales y formación de palabras.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. EXPLORADOR DEL PORTAL */}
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
                    <Icon size={20} strokeWidth={2.1} style={{ marginTop: 2, flexShrink: 0 }} />
                    <div>
                      <strong className={styles.wbBtnTitle}>{item.label}</strong>
                      <span className={styles.wbBtnSub}>{item.sub}</span>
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
                <h3 className={styles.wbPreviewTitle}>{wb.title}</h3>
                <p className={styles.wbPreviewDesc}>{wb.desc}</p>
                <div className={styles.wbBullets}>
                  {wb.bullets.map((b) => (
                    <span key={b} className={styles.wbBulletItem}>
                      <Check size={16} strokeWidth={2.1} className={styles.checkIcon} />
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. PERFILES */}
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
              <span className="ll-badge ll-badge--guide">Regular o Fast-Track</span>
            </article>

            <article className={styles.audienceCol}>
              <div>
                <h3>Años estudiando sin soltar el habla</h3>
                <p>
                  Ya pasaste por cursos tradicionales de libros y niveles interminables. Quitamos la jerga académica y convertimos lo que ya conoces en reflejo hablado de conversación.
                </p>
              </div>
              <span className="ll-badge ll-badge--ai">Intensivo (4h/sem)</span>
            </article>

            <article className={styles.audienceCol}>
              <div>
                <h3>Jóvenes desde 14 años</h3>
                <p>
                  En lugar de repetir planas del colegio, combinan tutoría 1-a-1 sobre temas de su interés con práctica corta en el celular, sin perder tiempo en traslados.
                </p>
              </div>
              <span className="ll-badge ll-badge--ok">Plan Regular con seguimiento</span>
            </article>
          </div>
        </section>

        {/* 5. PLANES Y TARIFAS */}
        <section className={styles.section} id="planes">
          <span className={styles.sectionIndex}>04 / PLANES</span>
          <h2 className={styles.sectionHeading}>
            Tarifas claras, sin cláusulas escondidas
          </h2>

          <div className={styles.pricingGrid}>
            <article className={styles.planCard}>
              <strong className={styles.planName}>Plan Regular Mensual</strong>
              <div className={styles.planPrice}>
                $450.000 <span className={styles.planPriceUnit}>COP / mes</span>
              </div>
              <p className={styles.planDesc}>
                Dos sesiones privadas por semana para avanzar con ritmo constante.
              </p>
              <ul className={styles.planList}>
                <li><Check size={16} strokeWidth={2.1} className={styles.checkIcon} /> 8 clases 1-a-1 en vivo al mes (60 min c/u)</li>
                <li><Check size={16} strokeWidth={2.1} className={styles.checkIcon} /> Práctica diaria en WhatsApp con el Pocket Coach</li>
                <li><Check size={16} strokeWidth={2.1} className={styles.checkIcon} /> Acceso completo al portal web y vocabulario</li>
                <li><Check size={16} strokeWidth={2.1} className={styles.checkIcon} /> Tokens de reagendamiento cancelando &gt;24h</li>
              </ul>
              <a
                href={buildWaUrl('Hola, quiero información para iniciar el Plan Regular Mensual ($450.000 COP).')}
                target="_blank"
                rel="noopener noreferrer"
                className="ll-btn ll-btn--ghost ll-btn--block"
              >
                Consultar cupo en WhatsApp
              </a>
            </article>

            <article className={`${styles.planCard} ${styles.planCardRecommended}`}>
              <span className="ll-badge ll-badge--ai">Recomendado · Ahorras $110.000</span>
              <strong className={styles.planName}>Plan Intensivo Acelerado</strong>
              <div className={styles.planPrice}>
                $790.000 <span className={styles.planPriceUnit}>COP / mes</span>
              </div>
              <p className={styles.planDesc}>
                Cuatro horas semanales en vivo para aprovechar recesos o cambiar de empleo.
              </p>
              <ul className={styles.planList}>
                <li><Check size={16} strokeWidth={2.1} className={styles.checkIcon} /> 16 clases 1-a-1 en vivo al mes (4 hrs/sem)</li>
                <li><Check size={16} strokeWidth={2.1} className={styles.checkIcon} /> Práctica diaria en WhatsApp adaptada a tus notas</li>
                <li><Check size={16} strokeWidth={2.1} className={styles.checkIcon} /> Acceso completo al portal + lecturas por nivel</li>
                <li><Check size={16} strokeWidth={2.1} className={styles.checkIcon} /> Prioridad de agenda y Tokens (&gt;24h)</li>
              </ul>
              <a
                href={buildWaUrl('Hola, me interesa iniciar el Plan Intensivo Acelerado ($790.000 COP).')}
                target="_blank"
                rel="noopener noreferrer"
                className="ll-btn ll-btn--purple ll-btn--block"
              >
                Reservar Plan Intensivo
              </a>
            </article>

            <article className={styles.planCard}>
              <strong className={styles.planName}>Fast-Track / Trimestral</strong>
              <div className={styles.planPrice}>
                $1.150.000 <span className={styles.planPriceUnit}>COP / paquete</span>
              </div>
              <p className={styles.planDesc}>
                Veinticuatro sesiones distribuidas en 6 o 12 semanas para metas concretas.
              </p>
              <ul className={styles.planList}>
                <li><Check size={16} strokeWidth={2.1} className={styles.checkIcon} /> 24 clases 1-a-1 en vivo (en 6 o 12 semanas)</li>
                <li><Check size={16} strokeWidth={2.1} className={styles.checkIcon} /> Preparación directa de entrevistas o viajes</li>
                <li><Check size={16} strokeWidth={2.1} className={styles.checkIcon} /> Pocket Coach en WhatsApp + portal completo</li>
                <li><Check size={16} strokeWidth={2.1} className={styles.checkIcon} /> Tarifa congelada durante todo el paquete</li>
              </ul>
              <a
                href={buildWaUrl('Hola, quiero consultar por el paquete Fast-Track ($1.150.000 COP).')}
                target="_blank"
                rel="noopener noreferrer"
                className="ll-btn ll-btn--ghost ll-btn--block"
              >
                Consultar paquete Fast-Track
              </a>
            </article>
          </div>

          <p className={styles.pricingFootnote}>
            Sin cobros de inscripción ni cláusulas de permanencia. Puedes revisar nuestras reglas claras en{' '}
            <Link href="/terms" className={styles.inlineLink}>Términos de Servicio</Link>.
          </p>
        </section>

        {/* 6. FAQ + CIERRE */}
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
                  <ChevronDown size={18} strokeWidth={2.1} />
                </summary>
                <p>
                  Para no hacerte perder 45 minutos en una videollamada de ventas. Por WhatsApp evaluamos tu objetivo y escuchamos una nota de voz de 30 segundos para ubicarte en el punto exacto del programa y pasarte tu Hoja de Ruta el mismo día.
                </p>
              </details>
              <details className={styles.faqItem}>
                <summary>
                  <span>¿Qué pasa si se me cruza una reunión y debo mover mi clase?</span>
                  <ChevronDown size={18} strokeWidth={2.1} />
                </summary>
                <p>
                  Mientras canceles desde tu portal con más de 24 horas de anticipación, recuperas automáticamente 1 Token de Reposición para agendar esa hora en otro espacio disponible de tu profesor dentro del ciclo.
                </p>
              </details>
              <details className={styles.faqItem}>
                <summary>
                  <span>¿Cómo funciona la práctica diaria por WhatsApp?</span>
                  <ChevronDown size={18} strokeWidth={2.1} />
                </summary>
                <p>
                  No es un grupo masivo. Recibes un reto corto individual acorde al tema que acabas de ver en clase y puedes responder por texto o audio en menos de dos minutos cuando tengas tiempo.
                </p>
              </details>
              <details className={styles.faqItem}>
                <summary>
                  <span>¿Puedo tomar clases si vivo fuera de Colombia?</span>
                  <ChevronDown size={18} strokeWidth={2.1} />
                </summary>
                <p>
                  Sí. Todas las sesiones son en vivo por videollamada y el portal ajusta tus horarios programados según tu zona horaria.
                </p>
              </details>
            </div>
          </div>

          <div className={styles.closingBand}>
            <div>
              <h3 className={styles.closingTitle}>
                ¿Revisamos tu nivel y disponibilidad por chat?
              </h3>
              <p className={styles.closingDesc}>
                Escríbenos qué necesitas lograr con el inglés y te respondemos directo con tu Hoja de Ruta.
              </p>
            </div>
            <a
              href={DEFAULT_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ll-btn ll-btn--cyan"
            >
              <span>Escribir por WhatsApp</span>
              <ArrowUpRight size={18} strokeWidth={2.1} />
            </a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>LinguaLife &copy; {new Date().getFullYear()}</span>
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
          className="ll-btn ll-btn--block"
        >
          <span>Pedir Hoja de Ruta por WhatsApp</span>
          <ArrowUpRight size={18} strokeWidth={2.1} />
        </a>
      </div>
    </div>
  )
}
