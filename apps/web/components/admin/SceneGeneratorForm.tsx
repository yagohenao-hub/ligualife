import { useState } from 'react'
import styles from '@/styles/Landing.module.css'

interface SceneGeneratorFormProps {
  onImageReady: (imageSrc: string) => void
}

export function SceneGeneratorForm({ onImageReady }: SceneGeneratorFormProps) {
  const [activeTab, setActiveTab] = useState<'prompt' | 'url'>('prompt')
  
  // Prompt form states
  const [theme, setTheme] = useState('')
  const [characters, setCharacters] = useState('')
  const [styleDesc, setStyleDesc] = useState('Ilustración isométrica, estilo tech startup moderna, paleta de colores vibrante, iluminación cinemática, alta calidad, muy detallado')
  const [generatedPrompt, setGeneratedPrompt] = useState('')
  
  // URL form state
  const [imageUrl, setImageUrl] = useState('')

  const handleGeneratePrompt = () => {
    const prompt = `Un escenario detallado de ${theme || '[Tema/Escenario]'}. Hay múltiples personajes realizando diferentes acciones: ${characters || '[Acciones de personajes]'}. Estilo visual: ${styleDesc}. Todos los elementos deben estar claramente distinguibles para poder interactuar con ellos.`
    setGeneratedPrompt(prompt)
  }

  const handleCopyPrompt = () => {
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(generatedPrompt)
    }
    alert('Prompt copiado al portapapeles. ¡Pégalo en Midjourney o DALL-E 3!')
  }

  const handleSubmitUrl = (e: React.FormEvent) => {
    e.preventDefault()
    if (imageUrl) {
      onImageReady(imageUrl)
    }
  }

  return (
    <div style={{ background: 'var(--surface-1)', border: '1px solid var(--surface-border)', borderRadius: '16px', padding: '1.5rem', color: 'var(--text-primary)' }}>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.5rem', borderBottom: '1px solid var(--surface-border)', paddingBottom: '1rem' }}>
        <button 
          type="button"
          onClick={() => setActiveTab('prompt')}
          style={{ 
            background: activeTab === 'prompt' ? 'rgba(16,185,129,0.16)' : 'transparent',
            color: activeTab === 'prompt' ? 'var(--accent-emerald)' : 'var(--text-secondary)',
            border: activeTab === 'prompt' ? '1px solid var(--accent-emerald)' : '1px solid var(--surface-border)',
            padding: '0.5rem 1rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 700,
            transition: 'all 0.2s'
          }}
        >
          ✨ Asistente de Prompt (IA)
        </button>
        <button 
          type="button"
          onClick={() => setActiveTab('url')}
          style={{ 
            background: activeTab === 'url' ? 'rgba(14,116,144,0.16)' : 'transparent',
            color: activeTab === 'url' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            border: activeTab === 'url' ? '1px solid var(--accent-primary)' : '1px solid var(--surface-border)',
            padding: '0.5rem 1rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 700,
            transition: 'all 0.2s'
          }}
        >
          🔗 Enlazar Imagen Existente
        </button>
      </div>

      {activeTab === 'prompt' ? (
        <div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '0.65rem', color: 'var(--text-primary)' }}>Generador de Prompt Maestro</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Llena los campos para estructurar el prompt óptimo. Luego cópialo, genera la imagen en tu IA favorita, y pega el enlace de la imagen en la otra pestaña.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <label htmlFor="scene-theme" style={{ display: 'block', marginBottom: '0.45rem', fontSize: '0.86rem', fontWeight: 600, color: 'var(--text-primary)' }}>Escenario / Tema Central</label>
              <input 
                id="scene-theme"
                type="text" 
                value={theme}
                onChange={e => setTheme(e.target.value)}
                placeholder="Ej. Oficina moderna, parque urbano, cafetería concurrida..."
                style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', background: 'var(--surface-2)', border: '1px solid var(--surface-border)', color: 'var(--text-primary)' }}
              />
            </div>
            
            <div>
              <label htmlFor="scene-characters" style={{ display: 'block', marginBottom: '0.45rem', fontSize: '0.86rem', fontWeight: 600, color: 'var(--text-primary)' }}>Acciones de los Personajes (Ideas iniciales)</label>
              <textarea 
                id="scene-characters"
                value={characters}
                onChange={e => setCharacters(e.target.value)}
                placeholder="Ej. Una mujer programando, un hombre tomando café, dos personas discutiendo un plano..."
                style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', background: 'var(--surface-2)', border: '1px solid var(--surface-border)', color: 'var(--text-primary)', minHeight: '84px', fontFamily: 'inherit' }}
              />
            </div>

            <div>
              <label htmlFor="scene-style" style={{ display: 'block', marginBottom: '0.45rem', fontSize: '0.86rem', fontWeight: 600, color: 'var(--text-primary)' }}>Estilo Visual</label>
              <input 
                id="scene-style"
                type="text" 
                value={styleDesc}
                onChange={e => setStyleDesc(e.target.value)}
                style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', background: 'var(--surface-2)', border: '1px solid var(--surface-border)', color: 'var(--text-primary)' }}
              />
            </div>
          </div>

          <button onClick={handleGeneratePrompt} className={styles.btnPrimary} style={{ marginBottom: '1.5rem' }}>
            Generar Prompt
          </button>

          {generatedPrompt && (
            <div style={{ background: '#0f172a', padding: '1.5rem', borderRadius: '12px', border: '1px solid #1e293b' }}>
              <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.5rem', fontWeight: 700 }}>
                Prompt Resultante:
              </div>
              <p style={{ color: '#f8fafc', lineHeight: 1.5, marginBottom: '1rem', fontSize: '0.95rem' }}>
                {generatedPrompt}
              </p>
              <button 
                onClick={handleCopyPrompt}
                style={{ background: 'white', color: 'black', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', fontWeight: 600, cursor: 'pointer' }}
              >
                Copiar al Portapapeles
              </button>
            </div>
          )}
        </div>
      ) : (
        <div>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Iniciar con una Imagen</h3>
          <p style={{ color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Si ya tienes tu imagen (o la acabas de generar), pega la URL directa aquí para empezar a colocar los puntos interactivos. 
            También puedes usar rutas locales (Ej. `/interactive_office_scene.png`).
          </p>

          <form onSubmit={handleSubmitUrl} style={{ display: 'flex', gap: '1rem' }}>
            <input 
              type="text" 
              value={imageUrl}
              onChange={e => setImageUrl(e.target.value)}
              placeholder="https://ejemplo.com/mi-imagen.png"
              style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
              required
            />
            <button type="submit" className={styles.btnSecondary} style={{ background: '#3b82f6', color: 'white' }}>
              Cargar Imagen
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
