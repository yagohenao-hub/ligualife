import Head from 'next/head'
import Link from 'next/link'
import { LinguaLifeLogo } from '@/components/LinguaLifeLogo'
import { ThemeToggle } from '@/components/ThemeToggle'
import styles from '@/styles/Landing.module.css'

const WA_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '573000000000'
const buildWaUrl = (msg: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`

const DEFAULT_WA_URL = buildWaUrl(
  '¡Hola LinguaLife! Quiero recibir mi Hoja de Ruta Personalizada para dominar el inglés.'
)

export default function Home() {
  return (
    <div className={styles.page}>
      <Head>
        <title>LinguaLife — Clases 1-a-1 + Pocket Coach IA 24/7 en WhatsApp</title>
        <meta
          name="description"
          content="Entrena inglés con lógica real, profesor 1-a-1 en vivo y tu Pocket Coach con IA 24/7 en WhatsApp. Solicita tu Hoja de Ruta Personalizada."
        />
        <link rel="icon" href="/favicon.svg" />
      </Head>

      <header className={styles.topbar}>
        <div className={styles.topbarInner}>
          <LinguaLifeLogo size="md" />
          <div className={styles.navActions}>
            <Link href="/login" className={styles.btnGhost}>Iniciar Sesión</Link>
            <Link href="/register/student" className={styles.btnGhost}>Registro</Link>
            <ThemeToggle />
            <a href={DEFAULT_WA_URL} target="_blank" rel="noopener noreferrer" className={styles.btnWa}>
              💬 Hoja de Ruta
            </a>
          </div>
        </div>
      </header>

      <main className={styles.wrap}>
        {/* HERO */}
        <section className={styles.hero}>
          <div>
            <span className={styles.eyebrow}>⚡ Entrenamiento Híbrido 1-a-1 + IA</span>
            <h1 className={styles.heroTitle}>
              Deja de traducir en tu cabeza y <span className={styles.grad}>habla inglés con lógica</span>
            </h1>
            <p className={styles.heroSub}>
              Combina sesiones privadas <strong>1-a-1 en vivo</strong> con un <strong>Pocket Coach con IA 24/7 en tu WhatsApp</strong> y una plataforma interactiva diseñada para hispanohablantes.
            </p>
            <div className={styles.heroCtas}>
              <a
                href={DEFAULT_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.btnWa} ${styles.btnWaLg}`}
              >
                📲 Pedir mi Hoja de Ruta por WhatsApp
              </a>
              <Link href="/login" className={styles.btnGhost}>
                Ya soy estudiante →
              </Link>
            </div>
          </div>

          <aside className={styles.heroPanel}>
            <div className={styles.miniCard}>
              <strong style={{ color: '#22D3EE' }}>🎯 1. Profesor 1-a-1 en Vivo</strong>
              <span>Sesiones enfocadas 100% en destrabar tu habla, corregir errores reales y aplicar patrones sin relleno.</span>
            </div>
            <div className={styles.miniCard}>
              <strong style={{ color: '#34D399' }}>🤖 2. Pocket Coach IA en WhatsApp</strong>
              <span>Micro-retos diarios de 2 minutos por texto y nota de voz para practicar entre clases sin excusas.</span>
            </div>
            <div className={styles.miniCard}>
              <strong style={{ color: '#C084FC' }}>🧩 3. Plataforma con 4 Motores Core</strong>
              <span>Resumen Visual, Repaso Activo (15 retos), Trivia Infinita y Short Reading con audio graduado.</span>
            </div>
          </aside>
        </section>

        {/* 4 BOTONES */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Tu Portal de Entrenamiento (4 Botones Core)</h2>
          <p className={styles.sectionDesc}>
            Cada tema visto en clase se desbloquea automáticamente en tu portal para consolidarlo en menos de 10 minutos al día.
          </p>
          <div className={styles.grid4}>
            <div className={styles.card}>
              <strong style={{ color: '#22D3EE' }}>1. Resumen</strong>
              <p style={{ fontSize: '0.86rem', color: '#94A3B8' }}>Fórmula directa, ejemplos EN/ES y el error típico hispano que debes evitar.</p>
            </div>
            <div className={styles.card}>
              <strong style={{ color: '#C084FC' }}>2. Repaso (15)</strong>
              <p style={{ fontSize: '0.86rem', color: '#94A3B8' }}>Práctica escrita de 15 ejercicios con pistas y validación inmediata.</p>
            </div>
            <div className={styles.card}>
              <strong style={{ color: '#FBBF24' }}>3. Trivia Infinita</strong>
              <p style={{ fontSize: '0.86rem', color: '#94A3B8' }}>Retos gamificados por rachas que suben de nivel y guardan tu progreso.</p>
            </div>
            <div className={styles.card}>
              <strong style={{ color: '#34D399' }}>4. Short Reading</strong>
              <p style={{ fontSize: '0.86rem', color: '#94A3B8' }}>Micro-lecturas (&lt;100 palabras) con audio nativo a 0.5x, 0.75x y 1.0x.</p>
            </div>
          </div>
        </section>

        {/* PRECIOS DICIEMBRE */}
        <section className={styles.section} id="planes">
          <h2 className={styles.sectionTitle}>Planes Oficiales de Lanzamiento</h2>
          <p className={styles.sectionDesc}>
            Sin matrículas ocultas ni clases diagnósticas eternas en Zoom. Escríbenos por WhatsApp, definimos tu ruta y arrancas esta misma semana.
          </p>
          <div className={styles.grid3}>
            <div className={styles.card}>
              <span className={styles.planTag}>Plan Regular Mensual</span>
              <div className={styles.price}>$450.000 <span className={styles.priceSub}>COP / mes</span></div>
              <p className={styles.priceSub}>Ideal para profesionales ocupados o padres.</p>
              <ul className={styles.list}>
                <li>✓ 8 clases 1-a-1 en vivo (2 hrs/semana)</li>
                <li>✓ Pocket Coach IA 24/7 en WhatsApp</li>
                <li>✓ Acceso total a los 4 Botones + Vocabulario</li>
                <li>✓ Reagendamiento flexible con Tokens (&gt;24h)</li>
              </ul>
              <a
                href={buildWaUrl('¡Hola LinguaLife! Me interesa el Plan Regular Mensual ($450.000 COP).')}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnWa}
              >
                Elegir Plan Regular →
              </a>
            </div>

            <div className={`${styles.card} ${styles.cardFeatured}`}>
              <span className={styles.planTag}>⭐ Intensivo Acelerado (Recomendado)</span>
              <div className={styles.price}>$790.000 <span className={styles.priceSub}>COP / mes</span></div>
              <p className={styles.priceSub}>Ahorra $110.000 COP · Doble velocidad en receso.</p>
              <ul className={styles.list}>
                <li>✓ 16 clases 1-a-1 en vivo (4 hrs/semana)</li>
                <li>✓ Pocket Coach IA 24/7 en WhatsApp</li>
                <li>✓ Acceso total a los 4 Botones + Vocabulario</li>
                <li>✓ Prioridad de agenda y Tokens (&gt;24h)</li>
              </ul>
              <a
                href={buildWaUrl('¡Hola LinguaLife! Quiero el Plan Intensivo Acelerado ($790.000 COP).')}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnWa}
              >
                Elegir Plan Intensivo →
              </a>
            </div>

            <div className={styles.card}>
              <span className={styles.planTag}>Super Intensivo Fast-Track</span>
              <div className={styles.price}>$1.150.000 <span className={styles.priceSub}>COP / paquete</span></div>
              <p className={styles.priceSub}>Para entrevistas, viajes o metas urgentes.</p>
              <ul className={styles.list}>
                <li>✓ 24 clases 1-a-1 (en 6 o 12 semanas)</li>
                <li>✓ Pocket Coach IA 24/7 en WhatsApp</li>
                <li>✓ Simulación de entrevistas o casos reales</li>
                <li>✓ Blindaje de precio y cupo prioritario</li>
              </ul>
              <a
                href={buildWaUrl('¡Hola LinguaLife! Me interesa el Plan Fast-Track ($1.150.000 COP).')}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnWa}
              >
                Elegir Fast-Track →
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div>LinguaLife &copy; {new Date().getFullYear()} — Entrenamiento Acelerado de Inglés</div>
        <div className={styles.footerLinks}>
          <Link href="/terms">Términos de Servicio</Link>
          <Link href="/privacy">Política de Privacidad y Hábeas Data</Link>
          <Link href="/login">Acceso Plataforma</Link>
        </div>
      </footer>
    </div>
  )
}
